"""Recognises items that are on cooldown.

While an item is on cooldown the game darkens its picture, then uncovers it clockwise
from the top, like a clock hand. One icon is then part bright and part dark, which spoils
a comparison of the whole picture. So every position of the hand is tried, and the two
parts are compared separately.
"""
import cv2
import numpy as np

STEPS = 48  # positions of the hand to try
# How bright each part is compared with the normal icon. Measured on real screenshots.
DARK = (0.08, 0.5)
BRIGHT = (0.75, 1.25)
MINIMUM_PIXELS = 150  # a thinner slice of the icon says nothing


def hand_steps(size):
    """Which step of the hand uncovers each pixel: 0 just after 12 o'clock, then clockwise."""
    place = (np.arange(size) + 0.5) / size - 0.5
    x, y = np.meshgrid(place, place)
    turn = (np.arctan2(x, -y) / (2 * np.pi)) % 1
    return np.minimum((turn * STEPS).astype(int), STEPS - 1)


def running_totals(steps, values):
    """Totals of `values` over the first 0, 1, 2, ... steps. One row per step."""
    sums = np.stack([np.bincount(steps, column, STEPS) for column in values.T], axis=1)
    return np.vstack([np.zeros(sums.shape[1]), np.cumsum(sums, axis=0)])


class CooldownIcon:
    """One icon, prepared so that comparing it with a picture is quick."""

    def __init__(self, template):
        self.name = template.name
        inside = cv2.erode(template.mask, np.ones((3, 3), np.uint8)) > 0
        self.inside = inside
        self.steps = hand_steps(template.image.shape[0])[inside]
        self.colour = template.image[inside].astype(np.float64)
        self.edges = edges_of(template.image)[inside].astype(np.float64)

    def compare(self, picture, picture_edges):
        """Returns (score, share uncovered) for the best position of the hand."""
        seen = picture[self.inside].astype(np.float64)
        seen_edges = picture_edges[self.inside].astype(np.float64)
        count = np.ones((len(seen), 1))
        colours = running_totals(
            self.steps,
            np.hstack([count, self.colour, seen, self.colour**2, seen**2, self.colour * seen]),
        )
        edges = running_totals(
            self.steps,
            np.stack(
                [
                    (self.edges**2).sum(axis=1),
                    (seen_edges**2).sum(axis=1),
                    (self.edges * seen_edges).sum(axis=1),
                ],
                axis=1,
            ),
        )
        best = (0.0, 0.0)
        for step in range(STEPS):
            # The edge between bright and dark is not part of the icon, so skip it.
            bright = part_score(colours, edges, 1, step - 1, BRIGHT)
            dark = part_score(colours, edges, step + 1, STEPS - 1, DARK)
            if bright is None or dark is None:
                continue
            pixels = bright[1] + dark[1]
            if pixels >= MINIMUM_PIXELS:
                score = (bright[0] * bright[1] + dark[0] * dark[1]) / pixels
                best = max(best, (score, step / STEPS))
        return best


def part_score(colours, edges, first, last, brightness):
    """Compare steps first to last. Returns (score, pixels), or None when the brightness is
    wrong for this part. A part that is too small to judge counts as (0, 0)."""
    if last <= first:
        return 0.0, 0
    totals = colours[last] - colours[first]
    pixels = totals[0]
    if pixels < MINIMUM_PIXELS:
        return 0.0, 0
    icon, seen, icon_squared, seen_squared, product = totals[1:].reshape(5, 3)
    icon_spread = (icon_squared - icon**2 / pixels).sum()
    seen_spread = (seen_squared - seen**2 / pixels).sum()
    together = (product - icon * seen / pixels).sum()
    if icon_spread <= 0 or seen_spread <= 0:
        return None
    if not brightness[0] <= seen.sum() / max(icon.sum(), 1) <= brightness[1]:
        return None
    icon_edges, seen_edges, edge_product = edges[last] - edges[first]
    colour_score = together / np.sqrt(icon_spread * seen_spread)
    edge_score = edge_product / np.sqrt(max(icon_edges * seen_edges, 1e-6))
    return (colour_score + edge_score) / 2, pixels


def edges_of(image):
    grey = cv2.GaussianBlur(cv2.cvtColor(image, cv2.COLOR_BGR2GRAY), (0, 0), 0.8)
    return np.dstack([cv2.Sobel(grey, cv2.CV_32F, 1, 0), cv2.Sobel(grey, cv2.CV_32F, 0, 1)])
