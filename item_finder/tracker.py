"""Turns single looks at the item bar into a steady list of items and changes.

One look can be wrong: an explosion covers a slot, or the shop is open. So a new item only
counts once it was seen twice in a row, and a missing one after three looks. Some icons also
change while you fight. When only such a slot is empty and the rest is the same, it stays longer.
"""
from collections import Counter, deque
from dataclasses import dataclass

LOOKS_TO_ADD = 2
LOOKS_TO_REMOVE = 3
LOOKS_TO_REMOVE_ONE = 12  # when the other items did not change
CHANGES_TO_KEEP = 30


@dataclass
class Slot:
    match: object = None  # the latest Match of the item we believe is here
    candidate: str = None  # what we might be changing to ("" means empty)
    count: int = 0


class Tracker:
    def __init__(self, items):
        self.items = items  # from items.json, by name
        self.slots = []
        self.owned = None  # names at the last time the item bar was visible
        self.changes = deque(maxlen=CHANGES_TO_KEEP)

    def update(self, results, now):
        """`results` has one Match or None per slot."""
        if len(self.slots) != len(results):
            self.slots = [Slot() for _ in results]
        mostly_same = self.is_mostly_same(results)
        seen = {match.name for match in results if match}
        for slot, match in zip(self.slots, results):
            moved = slot.match and slot.match.name in seen  # after a sale, the others move up
            self.update_slot(slot, match, LOOKS_TO_REMOVE_ONE if mostly_same and not moved else LOOKS_TO_REMOVE)
        names = self.names()
        # No items at all usually means the item bar is hidden, not that everything was sold.
        if names and self.is_settled():
            self.record(names, now)

    def is_mostly_same(self, results):
        """Whether at least half of the items we know are still seen in the same place."""
        known = [(slot.match.name, match) for slot, match in zip(self.slots, results) if slot.match]
        same = sum(match is not None and match.name == name for name, match in known)
        return bool(known) and same * 2 >= len(known)

    def update_slot(self, slot, match, patience=LOOKS_TO_REMOVE):
        seen = match.name if match else ""
        believed = slot.match.name if slot.match else ""
        if seen == believed:
            slot.candidate, slot.count = None, 0
            if match:
                slot.match = match  # same item, but the cooldown and score may be new
            return
        if seen != slot.candidate:
            slot.candidate, slot.count = seen, 0
        slot.count += 1
        if slot.count >= (LOOKS_TO_ADD if match else patience):
            slot.match, slot.candidate, slot.count = match, None, 0

    def is_settled(self):
        """False while some slot is still changing, for example when items move up."""
        return all(slot.candidate is None for slot in self.slots)

    def record(self, names, now):
        """Compare with the last settled items and write down what is different."""
        current = Counter(names)
        if self.owned is not None:
            gained, lost = list((current - self.owned).elements()), list((self.owned - current).elements())
            for name in gained:
                parts = [part for part in self.items.get(name, {}).get("built_from", []) if part in lost]
                for part in parts:
                    lost.remove(part)
                text = f"Upgraded {' and '.join(parts)} to {name}" if parts else f"Got {name}"
                self.changes.append({"time": now, "text": text})
            self.changes.extend({"time": now, "text": f"Lost {name}"} for name in lost)
        self.owned = current

    def names(self):
        return [slot.match.name for slot in self.slots if slot.match]
