"""Describes your items the way the viewers' extension expects them.

The extension knows every item by its number in the game, so a message is only 12 numbers and
how far the item bar is from its usual place. See `unpack` in extension/common.js.
"""
import json
from pathlib import Path
from statistics import median

ITEMS_FILE = Path(__file__).resolve().parents[1] / "extension" / "items.js"
SLOTS = 12
COLUMNS = 6
# The usual place of the first slot and the distance between slots, on a screen of 1920 x 1080.
LEFT, TOP, STEP = 26, 946, 62
FURTHEST = {"dx": 14, "dy": 17}  # the extension ignores a message with more


def load_ids():
    """Item name -> number, from the same file that the viewers get."""
    text = ITEMS_FILE.read_text(encoding="utf-8")
    items = json.loads(text.split("=", 1)[1].strip().rstrip(";"))
    return {item["name"]: item["id"] for item in items}


def make_build(areas, ids):
    """`areas` is what live.py found: a name, a slot, and x and y as shares of the picture."""
    slots = [None] * SLOTS
    for area in sorted(areas, key=lambda area: -area.get("score", 1)):
        number = ids.get(area["name"])  # the Street Brawl legendaries have none
        if number not in slots:  # the extension refuses a build with the same item twice
            slots[area["slot"]] = number
    return {"ids": slots, **place_of(areas)}


def place_of(areas):
    """How far the whole bar is from its usual place, in pixels."""
    if not areas:
        return {"dx": 0, "dy": 0}
    away = {
        "dx": median(area["x"] * 1920 - LEFT - area["slot"] % COLUMNS * STEP for area in areas),
        "dy": median(area["y"] * 1080 - TOP - area["slot"] // COLUMNS * STEP for area in areas),
    }
    return {name: max(-FURTHEST[name], min(FURTHEST[name], round(value))) for name, value in away.items()}
