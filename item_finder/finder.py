"""Finds icons in a picture with template matching.

1. Each icon is slid over the search area. Every position gets a colour score from
   -1 to 1 (normalised cross-correlation), where 1 is a perfect match.
2. The best positions also get an edge score: do the lines inside the icon run in the
   same places and directions? Blurry background can match an icon's colours by luck,
   but not its edges.
3. The final score is the average of the two. Where several icons overlap, only the
   best one is kept.
4. Slots that are still unexplained are checked for items on cooldown (cooldown.py).
"""
from concurrent.futures import ThreadPoolExecutor
from dataclasses import dataclass

import cv2
import numpy as np

from .cooldown import CooldownIcon, edges_of
from .icons import make_template

MINIMUM_SIZE = 12  # smaller icons have too little detail to tell apart
SIZE_REACH = 0.12  # how far refine_size looks either side of the guess
SURE = 0.8  # matches below this say little about the size

# The item bar, measured at 1080p with items of 54 pixels, as shares of one item.
SLOT_STEP = 62 / 54  # from one item to the next, across and down
FIRST_SLOT = (26 / 54, 134 / 54)  # from the left side, and up from the bottom of the screen


@dataclass
class Match:
    name: str
    score: float
    x: int  # top left corner, in pixels of the whole picture
    y: int
    width: int
    height: int
    runner_up: str = ""  # the next best icon at this spot
    margin: float = 1.0  # how far ahead of the runner-up it is
    cooldown: float = None  # share of the cooldown that is over, or None when it is ready


def area_in_pixels(area, frame):
    """Turn (left, top, right, bottom) from 0..1 into whole pixels."""
    height, width = frame.shape[:2]
    left, top, right, bottom = area
    return round(left * width), round(top * height), round(right * width), round(bottom * height)


def score_map(picture, template):
    """The score of one template at every position."""
    scores = cv2.matchTemplate(picture, template.image, cv2.TM_CCOEFF_NORMED, mask=template.mask)
    # A completely flat part of the screen divides by almost zero. That is never a match.
    scores[~np.isfinite(scores) | (scores > 1.001)] = -1
    return scores


def peaks(scores, threshold, distance):
    """The best positions that reach the threshold, at least `distance` apart."""
    scores = scores.copy()
    found = []
    while True:
        _, score, _, (x, y) = cv2.minMaxLoc(scores)
        if score < threshold:
            return found
        found.append((float(score), x, y))
        scores[max(0, y - distance) : y + distance + 1, max(0, x - distance) : x + distance + 1] = -1


def gradients(image):
    """How brightness changes across and down, for each pixel."""
    grey = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY) if image.ndim == 3 else image
    grey = cv2.GaussianBlur(grey, (0, 0), 0.8)
    return cv2.Sobel(grey, cv2.CV_32F, 1, 0), cv2.Sobel(grey, cv2.CV_32F, 0, 1)


def edge_score(picture_gradients, template, spots):
    """The edge score of one template at each (x, y) in `spots`."""
    height, width = template.image.shape[:2]
    # One pixel smaller, because the outline of the visible part is not an edge in the icon.
    inside = cv2.erode(template.mask, np.ones((3, 3), np.uint8)) > 0
    wanted = np.concatenate([part[inside] for part in gradients(template.image)])
    length = np.linalg.norm(wanted)
    results = []
    for x, y in spots:
        seen = np.concatenate(
            [part[y : y + height, x : x + width][inside] for part in picture_gradients]
        )
        size = length * np.linalg.norm(seen)
        results.append(float(wanted @ seen / size) if size > 1e-6 else 0.0)
    return results


def overlaps(a, b):
    """True when two matches cannot both be real. Items sit side by side, never on top
    of each other, so only a small overlap is allowed for imprecise positions."""
    dx = abs((a.x + a.width / 2) - (b.x + b.width / 2))
    dy = abs((a.y + a.height / 2) - (b.y + b.height / 2))
    return dx < 0.8 * max(a.width, b.width) and dy < 0.8 * max(a.height, b.height)


def keep_best(candidates):
    """Keep the best match at each spot, and note which icon came second."""
    kept = []
    for candidate in sorted(candidates, key=lambda match: -match.score):
        winner = next((match for match in kept if overlaps(match, candidate)), None)
        if winner is None:
            kept.append(candidate)
        elif not winner.runner_up and candidate.name != winner.name:
            winner.runner_up = candidate.name
            winner.margin = winner.score - candidate.score
    return sorted(kept, key=lambda match: (round(match.y / max(1, match.height)), match.x))


def find_at_size(frame, icons, area, size, threshold):
    """Find all icons that are fully visible, when their size on screen is known."""
    left, top, right, bottom = area_in_pixels(area, frame)
    picture = frame[top:bottom, left:right].astype(np.float32)
    picture_gradients = gradients(picture)

    def search(icon):
        template = make_template(icon, size)
        height, width = template.image.shape[:2]
        if height > picture.shape[0] or width > picture.shape[1]:
            return []
        # Look a little below the threshold too, so the runner-up is known.
        found = peaks(score_map(picture, template), threshold - 0.25, max(3, size // 2))
        edges = edge_score(picture_gradients, template, [(x, y) for _, x, y in found])
        return [
            Match(icon.name, (colour + edge) / 2, left + x, top + y, width, height)
            for (colour, x, y), edge in zip(found, edges)
        ]

    with ThreadPoolExecutor() as pool:
        candidates = [match for found in pool.map(search, icons) for match in found]
    return [match for match in keep_best(candidates) if match.score >= threshold]


def empty_slots(matches, area, size, frame):
    """Corners of the slots in the search area where nothing was found yet."""
    step = size * SLOT_STEP
    if matches:
        # Items sit in a regular grid, so the ones that were found show where it is.
        x0 = np.median([match.x - round((match.x - matches[0].x) / step) * step for match in matches])
        y0 = np.median([match.y - round((match.y - matches[0].y) / step) * step for match in matches])
    else:
        x0, y0 = FIRST_SLOT[0] * size, frame.shape[0] - FIRST_SLOT[1] * size

    left, top, right, bottom = area_in_pixels(area, frame)
    across = np.arange(np.ceil((left - x0) / step), (right - size - x0) / step + 1e-6)
    down = np.arange(np.ceil((top - y0) / step), (bottom - size - y0) / step + 1e-6)
    slots = [Match("", 0, round(x0 + i * step), round(y0 + j * step), size, size) for j in down for i in across]
    return [(slot.x, slot.y) for slot in slots if not any(overlaps(slot, match) for match in matches)]


def find_on_cooldown(frame, icons, slots, size, threshold):
    """Find darkened items. Only active items have a cooldown that shows."""
    prepared = [CooldownIcon(make_template(icon, size)) for icon in icons if icon.is_round]
    height, width = frame.shape[:2]

    def compare(icon, x, y):
        if x < 0 or y < 0 or x + size > width or y + size > height:
            return 0.0, 0.0
        picture = frame[y : y + size, x : x + size].astype(np.float32)
        return icon.compare(picture, edges_of(picture))

    found = []
    for x, y in slots:
        ranked = sorted(prepared, key=lambda icon: -compare(icon, x, y)[0])[:2]
        # The slot position can be a pixel off, so try around it with the best two.
        nearby = [(x + dx, y + dy) for dx in (-1, 0, 1) for dy in (-1, 0, 1)]
        results = []
        for icon in ranked:
            results.append(max((*compare(icon, *spot), *spot) for spot in nearby) + (icon.name,))
        results.sort(reverse=True)
        if results and results[0][0] >= threshold:
            score, uncovered, best_x, best_y, name = results[0]
            second = results[1] if len(results) > 1 else (0.0, "")
            margin = score - second[0]
            found.append(
                Match(name, score, best_x, best_y, size, size, second[-1], margin, uncovered)
            )
    return found


def find_items(frame, icons, area, size, threshold):
    """Find every item in the search area, ready or on cooldown."""
    ready = find_at_size(frame, icons, area, size, threshold)
    slots = empty_slots(ready, area, size, frame)
    dark = find_on_cooldown(frame, icons, slots, size, threshold)
    return sorted(ready + dark, key=lambda match: (round(match.y / size), match.x))


def evidence(matches, size, baseline):
    """How strongly these matches support this icon size.

    Scoring 0.8 by luck is easy for a tiny icon and very hard for a big one, so each
    match counts in proportion to its number of pixels. The log comes from treating the
    mismatch as random noise: it grows quickly as a score gets close to 1.
    """
    total = 0.0
    for match in matches:
        if match.score > baseline:
            score = min(match.score, 0.999)
            total += size**2 * np.log((1 - baseline**2) / (1 - score**2))
    return total


def refine_size(frame, icons, area, guess, threshold):
    """Find the exact icon size in pixels, starting from a guess that is roughly right.

    Returns None when nothing matches. One pixel off already lowers the scores clearly,
    so this is worth doing once and saving.
    """
    reach = max(3, round(guess * SIZE_REACH))
    best_size, best_total = None, 0.0
    for size in range(max(MINIMUM_SIZE, guess - reach), guess + reach + 1):
        total = evidence(find_at_size(frame, icons, area, size, threshold), size, SURE)
        if total > best_total:
            best_size, best_total = size, total
    return best_size
