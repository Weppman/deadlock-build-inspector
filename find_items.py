"""Find Deadlock items in a screenshot.

    python find_items.py --setup screenshots/match1.png   show it where your items are
    python find_items.py screenshots/match1.png           search a saved screenshot
    python find_items.py                                  take a screenshot and search it

Results go into results/. Open the .html file to try the hover areas.
"""
import argparse
import json
import sys
import time
from pathlib import Path

import cv2
import numpy as np

from item_finder import finder, output
from item_finder.icons import load_icons, read_image

ROOT = Path(__file__).resolve().parent
CONFIG = ROOT / "config.json"
ITEMS = ROOT / "items.json"
DEFAULTS = {
    # Where to look: left, top, right, bottom as shares of the screen.
    "area": [0.0, 0.8, 0.3, 1.0],
    # Size of one item as a share of the screen height: 54 pixels at 1080p.
    "item_size": 0.05,
    # How good a match must be, from 0 to 1. Lower finds more but makes more mistakes.
    "threshold": 0.7,
}
CLOSE_CALL = 0.05


def load_config():
    if not CONFIG.is_file():
        return dict(DEFAULTS)
    return {**DEFAULTS, **json.loads(CONFIG.read_text(encoding="utf-8"))}


def save_config(config):
    CONFIG.write_text(json.dumps(config, indent=2) + "\n", encoding="utf-8")


def load_items():
    """What each item does, by name. Made by update_items.py."""
    return {item["name"]: item for item in json.loads(ITEMS.read_text(encoding="utf-8"))}


def take_screenshot(monitor):
    try:
        import mss
    except ImportError:
        sys.exit("Taking screenshots needs one more package: pip install mss")
    print("Switch to the game. Taking a screenshot in 5 seconds...")
    time.sleep(5)
    with mss.mss() as screen:
        if not 1 <= monitor < len(screen.monitors):
            sys.exit(f"There is no monitor {monitor}. You have {len(screen.monitors) - 1}.")
        frame = np.array(screen.grab(screen.monitors[monitor]))[:, :, :3].copy()
    path = ROOT / "screenshots" / time.strftime("screen-%Y%m%d-%H%M%S.png")
    path.parent.mkdir(exist_ok=True)
    output.save_image(path, frame)
    print(f"Saved {path.relative_to(ROOT)}")
    return path.stem, frame


def draw_box(title, picture):
    """Let the user drag a box. Returns x, y, width, height in pixels."""
    print(f"{title}, then press Enter. Press C to cancel.")
    cv2.namedWindow(title, cv2.WINDOW_NORMAL)
    box = cv2.selectROI(title, picture, showCrosshair=False)
    cv2.destroyAllWindows()
    if not box[2] or not box[3]:
        sys.exit("Cancelled. Nothing was changed.")
    return box


def set_up(frame, icons, config):
    """Ask where the item slots are and how big one item is, then fine-tune the size."""
    height, width = frame.shape[:2]
    x, y, box_width, box_height = draw_box("Drag a box around ALL your item slots", frame)
    area = [x / width, y / height, (x + box_width) / width, (y + box_height) / height]
    config["area"] = [round(side, 5) for side in area]

    # Enlarged, because one item is small on a full screenshot.
    slots = cv2.resize(frame[y : y + box_height, x : x + box_width], None, fx=3, fy=3)
    _, _, item_width, item_height = draw_box("Drag a box tightly around ONE item picture", slots)
    guess = round(max(item_width, item_height) / 3)

    print("Fine-tuning the size...")
    size = finder.refine_size(frame, icons, config["area"], guess, config["threshold"])
    if size is None:
        sys.exit(
            f"Nothing matched at about {guess} pixels, so nothing was saved. Check that the PNG of\n"
            "an item you can see is in icons/, and try drawing the second box again."
        )
    config["item_size"] = round(size / height, 6)
    save_config(config)
    print(f"Items are {size} pixels big. Saved to config.json.")


def main():
    parser = argparse.ArgumentParser(description="Find Deadlock items in a screenshot.")
    parser.add_argument("screenshot", nargs="?", type=Path)
    parser.add_argument("--screen", action="store_true", help="take a screenshot (the default)")
    parser.add_argument("--monitor", type=int, default=1, help="which monitor --screen uses")
    parser.add_argument("--setup", action="store_true", help="show the program where your items are")
    parser.add_argument("--icons", type=Path, default=ROOT / "icons")
    options = parser.parse_args()

    if options.screen or not options.screenshot:
        name, frame = take_screenshot(options.monitor)
    else:
        try:
            name, frame = options.screenshot.stem, read_image(options.screenshot)
        except (OSError, ValueError) as error:
            sys.exit(str(error))

    config = load_config()
    items = load_items()
    icons = load_icons(options.icons, items)
    if not icons:
        sys.exit(f"There are no PNG files in {options.icons}. Add the item icons first.")
    if options.setup:
        set_up(frame, icons, config)
    print(f"Looking for {len(icons)} items...")

    size = round(config["item_size"] * frame.shape[0])
    started = time.perf_counter()
    matches = finder.find_items(frame, icons, config["area"], size, config["threshold"])
    seconds = time.perf_counter() - started

    if not matches:
        print("No items found. Try --setup again, or a lower threshold in config.json.")
    for number, match in enumerate(matches, start=1):
        line = f"  {number:>2}. {match.name:<28} {match.score:.2f}"
        if match.cooldown is not None:
            line += f"   on cooldown, {match.cooldown:.0%} over"
        if match.margin < CLOSE_CALL:
            line += f"   close call with {match.runner_up}"
        print(line)

    folder = ROOT / "results"
    folder.mkdir(exist_ok=True)
    area = finder.area_in_pixels(config["area"], frame)
    page = output.save_all(folder, name, frame, matches, area, items)
    print(f"Took {seconds:.1f} s. Open {page.relative_to(ROOT)} to try the hover areas.")


if __name__ == "__main__":
    main()
