"""Reads the item bar quickly, for use while you play.

finder.py searches a whole area for items. Here the 12 slots are known, so each slot only
has to be compared with every icon once. The scores mean the same as in finder.py, but it
takes milliseconds.
"""
import cv2
import numpy as np

from .cooldown import CooldownIcon, edges_of
from .finder import FIRST_SLOT, SLOT_STEP, Match
from .icons import make_template

COLUMNS, ROWS = 6, 2
# Item positions are whole pixels on screen, so look one pixel around each slot too.
NUDGES = [(dx, dy) for dy in (-1, 0, 1) for dx in (-1, 0, 1)]
FULL_COOLDOWN_CHECK = 5  # looks between checking a dark slot against every active item


def unit_rows(rows):
    """Scale every row to length 1. Completely flat rows become zero."""
    length = np.linalg.norm(rows, axis=1, keepdims=True)
    return np.where(length > 1e-3, rows / np.maximum(length, 1e-3), 0).astype(np.float32)


class IconGroup:
    """All square or all round icons. They share a shape, so they are compared in one go."""

    def __init__(self, templates):
        self.names = [template.name for template in templates]
        mask = templates[0].mask
        self.colour_part = mask > 0
        self.edge_part = cv2.erode(mask, np.ones((3, 3), np.uint8)) > 0
        self.colours = self.colour_rows([template.image for template in templates])
        self.edges = self.edge_rows([edges_of(template.image) for template in templates])

    def colour_rows(self, images):
        pixels = np.stack([image[self.colour_part] for image in images])
        centred = pixels - pixels.mean(axis=1, keepdims=True)  # per colour channel
        return unit_rows(centred.reshape(len(images), -1))

    def edge_rows(self, edges):
        return unit_rows(np.stack([edge[self.edge_part].ravel() for edge in edges]))

    def scores(self, images, edges):
        """One row per icon, one column per image."""
        colour = self.colours @ self.colour_rows(images).T
        edge = self.edges @ self.edge_rows(edges).T
        return (colour + edge) / 2


class SlotReader:
    def __init__(self, icons, item_size, threshold):
        self.icons = icons
        self.item_size = item_size  # as a share of the screen height
        self.threshold = threshold
        self.height = None
        self.looks = 0
        self.seen = set()  # round items seen so far, the likely ones to be on cooldown

    def prepare(self, height):
        """Resize the icons. Only needed when the picture size changes."""
        self.height = height
        self.size = size = round(self.item_size * height)
        templates = [make_template(icon, size) for icon in self.icons]
        shapes = [icon.is_round for icon in self.icons]
        self.groups = [
            IconGroup([t for t, is_round in zip(templates, shapes) if is_round == shape])
            for shape in set(shapes)
        ]
        self.cooldown_icons = {
            t.name: CooldownIcon(t) for t, is_round in zip(templates, shapes) if is_round
        }
        x0, y0 = FIRST_SLOT[0] * size, height - FIRST_SLOT[1] * size
        step = SLOT_STEP * size
        self.slots = [
            (round(x0 + column * step), round(y0 + row * step))
            for row in range(ROWS)
            for column in range(COLUMNS)
        ]

    def read(self, frame):
        """Returns one entry per slot: a Match, or None when the slot is empty or unclear."""
        if frame.shape[0] != self.height:
            self.prepare(frame.shape[0])
        self.looks += 1

        size, pad = self.size, 4
        left, top = self.slots[0][0] - pad, self.slots[0][1] - pad
        right, bottom = self.slots[-1][0] + size + pad, self.slots[-1][1] + size + pad
        if left < 0 or top < 0 or right > frame.shape[1] or bottom > frame.shape[0]:
            return [None] * len(self.slots)
        bar = frame[top:bottom, left:right].astype(np.float32)
        bar_edges = edges_of(bar)

        def cut(x, y):
            place = slice(y - top, y - top + size), slice(x - left, x - left + size)
            return bar[place], bar_edges[place]

        results = [self.read_ready(cut, x, y) for x, y in self.slots]
        found = {match.name for match in results if match}
        self.seen |= found & set(self.cooldown_icons)
        for number, (x, y) in enumerate(self.slots):
            if results[number] is None:
                results[number] = self.read_cooldown(cut, x, y, found)
                if results[number]:
                    found.add(results[number].name)
                    self.seen.add(results[number].name)
        return results

    def read_ready(self, cut, x, y):
        """The best fully visible item in this slot."""
        cuts = [cut(x + dx, y + dy) for dx, dy in NUDGES]
        images, edges = zip(*cuts)
        best, second = (0.0, "", 0), (0.0, "")
        for group in self.groups:
            scores = group.scores(images, edges)
            for row in np.argsort(-scores.max(axis=1))[:2]:
                score, name = float(scores[row].max()), group.names[row]
                if score > best[0]:
                    best, second = (score, name, int(scores[row].argmax())), best[:2]
                elif score > second[0]:
                    second = (score, name)
        if best[0] < self.threshold:
            return None
        dx, dy = NUDGES[best[2]]
        margin = best[0] - second[0]
        return Match(best[1], best[0], x + dx, y + dy, self.size, self.size, second[1], margin)

    def read_cooldown(self, cut, x, y, found):
        """The best darkened item in this slot. Usually it is one that was there before."""
        names = self.seen - found
        if self.looks % FULL_COOLDOWN_CHECK == 1:
            names = set(self.cooldown_icons) - found
        ranked = sorted(
            ((*self.cooldown_icons[name].compare(*cut(x, y)), name) for name in names), reverse=True
        )
        best = None
        for _, _, name in ranked[:2]:
            icon = self.cooldown_icons[name]
            for dx, dy in NUDGES:
                score, over = icon.compare(*cut(x + dx, y + dy))
                if score >= self.threshold and (best is None or score > best.score):
                    best = Match(name, score, x + dx, y + dy, self.size, self.size, cooldown=over)
        return best
