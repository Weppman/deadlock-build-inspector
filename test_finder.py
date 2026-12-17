"""Checks the finder on real screenshots and on made-up screens.

    python test_finder.py

To add a real one, put match2.png in test_data/ with a match2.json that lists the right
items, row by row. Every screenshot that once went wrong is worth adding.
"""
import json
import time

import cv2
import numpy as np

import find_items
from item_finder import finder
from item_finder.cooldown import STEPS, hand_steps
from item_finder.icons import load_icons, read_image, visible_part

AREA = find_items.DEFAULTS["area"]
ITEM_SIZE = find_items.DEFAULTS["item_size"]
THRESHOLD = find_items.DEFAULTS["threshold"]
TIER_COLOURS = [(255, 140, 200), (30, 190, 125), (30, 150, 240)]


def report(title, found, expected, seconds):
    """`found` and `expected` are lists of names in reading order."""
    passed = found == expected
    print(f"{'ok  ' if passed else 'FAIL'} {title}: {len(found)} found, {seconds:.1f} s")
    if not passed:
        print(f"       missed: {[name for name in expected if name not in found]}")
        print(f"       wrong:  {[name for name in found if name not in expected]}")
    return passed


def check_screen(title, screen, icons, expected):
    started = time.perf_counter()
    size = round(ITEM_SIZE * screen.shape[0])
    matches = finder.find_items(screen, icons, AREA, size, THRESHOLD)
    return report(title, [match.name for match in matches], expected, time.perf_counter() - started)


def make_screen(icons, height, seed, cooldowns=False):
    """Random items drawn like the game does, on a busy background, saved as a JPEG."""
    random = np.random.default_rng(seed)
    width, size = height * 16 // 9, round(ITEM_SIZE * height)
    noise = random.integers(0, 255, (height // 40, width // 40, 3), np.uint8)
    screen = cv2.resize(noise, (width, height), interpolation=cv2.INTER_CUBIC)
    names = []
    for place, index in enumerate(random.choice(len(icons), 12, replace=False)):
        icon = icons[index]
        picture = cv2.resize(icon.colour, (size, size), interpolation=cv2.INTER_AREA)
        if cooldowns and icon.is_round:
            hidden = hand_steps(size) >= random.integers(0, STEPS)
            picture[hidden] = (picture[hidden] * 0.33).astype(np.uint8)
        corner = np.array([[size * 0.52, 0], [size, 0], [size, size * 0.48]], np.int32)
        cv2.fillPoly(picture, [corner], TIER_COLOURS[place % 3], cv2.LINE_AA)
        shape = np.zeros((size, size), bool)
        shape[:] = True
        if icon.is_round:
            shape = visible_part(size, True) | (np.add.outer(-np.arange(size), np.arange(size)) > size * 0.52)
        x = round(height * 0.024) + round((place % 6) * size * finder.SLOT_STEP)
        y = round(height * 0.876) + round((place // 6) * size * finder.SLOT_STEP)
        screen[y : y + size, x : x + size][shape] = picture[shape]
        names.append(icon.name)
    encoded = cv2.imencode(".jpg", screen, [cv2.IMWRITE_JPEG_QUALITY, 80])[1]
    return cv2.imdecode(encoded, cv2.IMREAD_COLOR), names


def main():
    icons = load_icons(find_items.ROOT / "icons", find_items.load_items())
    results = []
    for answers in sorted((find_items.ROOT / "test_data").glob("*.json")):
        screen = read_image(answers.with_suffix(".png"))
        expected = [name for row in json.loads(answers.read_text(encoding="utf-8")) for name in row]
        results.append(check_screen(f"real screenshot {answers.stem}", screen, icons, expected))
        # The same screen again without its items: nothing should be found.
        empty = screen.copy()
        left, top, right, bottom = finder.area_in_pixels(AREA, screen)
        empty[top:bottom, left:right] = screen[top - (bottom - top) : top, left:right]
        results.append(check_screen(f"{answers.stem} without items", empty, icons, []))
    for seed, height in enumerate((1080, 1440, 720, 1080, 1440, 2160)):
        screen, names = make_screen(icons, height, seed)
        results.append(check_screen(f"made-up screen, {height}p", screen, icons, names))
    for seed, height in enumerate((1080, 1440, 720, 1080, 1080, 1080), start=10):
        screen, names = make_screen(icons, height, seed, cooldowns=True)
        results.append(check_screen(f"made-up cooldowns, {height}p", screen, icons, names))
    raise SystemExit(0 if all(results) else 1)


if __name__ == "__main__":
    main()
