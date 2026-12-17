"""Loads the item icons and makes them look the way they do in the item bar."""
from dataclasses import dataclass
from pathlib import Path

import cv2
import numpy as np

# The game covers the top right corner of every item with its tier (I to IV). Positions are
# shares of the icon, measured on a real screenshot. This also covers the corner's shadow.
TIER_CORNER = 0.42
# Edges blend with the background by about this much, so they are not compared.
RIM = 0.03


@dataclass
class Icon:
    name: str
    colour: np.ndarray  # height x width x 3, blue-green-red like the rest of OpenCV
    is_round: bool = False  # active items are cut into a circle


@dataclass
class Template:
    """An icon at one exact size, ready to compare with the screen."""

    name: str
    image: np.ndarray
    mask: np.ndarray  # 1 where the icon is visible in the item bar, 0 where it is not


def read_image(path):
    """Like cv2.imread, but also works when the path has accents or other alphabets."""
    data = np.fromfile(str(path), dtype=np.uint8)
    image = cv2.imdecode(data, cv2.IMREAD_COLOR) if data.size else None
    if image is None:
        raise ValueError(f"Could not read the image {path}")
    return image


def load_icons(folder, items):
    """`items` is what items.json says about each item, by name."""
    icons = []
    for path in sorted(Path(folder).glob("*.png")):
        sections = items.get(path.stem, {}).get("sections", [])
        is_round = any(section["type"] == "Active" for section in sections)
        icons.append(Icon(path.stem, read_image(path), is_round))
    return icons


def visible_part(size, is_round):
    """Which pixels of an item show its picture: a square or circle without the tier corner."""
    place = (np.arange(size) + 0.5) / size
    x, y = np.meshgrid(place, place)
    if is_round:
        shape = np.hypot(x - 0.5, y - 0.5) < 0.5 - RIM
    else:
        shape = (np.minimum(x, y) > RIM) & (np.maximum(x, y) < 1 - RIM)
    return shape & (x - y < TIER_CORNER)


def make_template(icon, size):
    """Resize an icon to `size` by `size` pixels and mark which part is visible."""
    how = cv2.INTER_AREA if size < icon.colour.shape[0] else cv2.INTER_CUBIC
    image = cv2.resize(icon.colour, (size, size), interpolation=how)
    mask = visible_part(size, icon.is_round)
    return Template(icon.name, image.astype(np.float32), mask.astype(np.float32))
