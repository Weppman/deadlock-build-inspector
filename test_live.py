"""Checks the live reader and the change tracker on the real screenshots.

    python test_live.py
"""
import json

import find_items
from item_finder.icons import load_icons, read_image
from item_finder.slots import SlotReader
from item_finder.tracker import Tracker

DATA = find_items.ROOT / "test_data"


def names(results):
    return [match.name if match else None for match in results]


def check(title, passed):
    print(f"{'ok  ' if passed else 'FAIL'} {title}")
    return passed


def check_screenshots(reader):
    results = []
    for answers in sorted(DATA.glob("*.json")):
        expected = [name for row in json.loads(answers.read_text(encoding="utf-8")) for name in row]
        found = names(reader.read(read_image(answers.with_suffix(".png"))))
        results.append(check(f"{answers.stem}: every slot is right", found == expected))
    return results


def play(tracker, looks):
    """Feed the tracker a list of looks and return the changes it reported."""
    already = len(tracker.changes)
    for look in looks:
        tracker.update(look, 0)
    return [change["text"] for change in list(tracker.changes)[already:]]


def check_tracker(reader, items):
    full = reader.read(read_image(DATA / "match1.png"))
    empty = [None] * len(full)
    without_decay = full[:2] + full[3:] + [None]
    flash = full[:4] + [None] + full[5:]

    tracker = Tracker(items)
    results = [
        check("first look at the items is not a change", play(tracker, [full] * 4) == []),
        check("a covered slot is ignored", play(tracker, [flash] * 2 + [full] * 3) == []),
        check("a hidden item bar is ignored", play(tracker, [empty] * 9 + [full] * 4) == []),
        check("one slot that comes and goes in a fight is ignored", play(tracker, ([flash] * 9 + [full] * 2) * 3) == []),
        check("selling is reported once", play(tracker, [without_decay] * 8) == ["Lost Decay"]),
        check("buying is reported once", play(tracker, [full] * 8) == ["Got Decay"]),
    ]
    # An upgrade replaces the item it is built from.
    upgrade = next(match for match in full if items[match.name]["built_from"])
    part = items[upgrade.name]["built_from"][0]
    before = list(full)
    before[full.index(upgrade)] = type(upgrade)(part, 1.0, 0, 0, 1, 1)
    tracker = Tracker(items)
    play(tracker, [before] * 4)
    expected = [f"Upgraded {part} to {upgrade.name}"]
    results.append(check("an upgrade is reported as one change", play(tracker, [full] * 8) == expected))
    return results


def main():
    items = find_items.load_items()
    config = find_items.DEFAULTS
    icons = load_icons(find_items.ROOT / "icons", items)
    reader = SlotReader(icons, config["item_size"], config["threshold"])
    results = check_screenshots(reader) + check_tracker(reader, items)
    raise SystemExit(0 if all(results) else 1)


if __name__ == "__main__":
    main()
