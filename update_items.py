"""Download what every item does and put it in items.json. Run it after a Deadlock patch.

    python update_items.py

The data comes from github.com/deadlock-wiki/deadlock-data, which the Deadlock Wiki
fills straight from the game files. Only the Python standard library is needed.
"""
import json
import re
import sys
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent
ITEMS = ROOT / "items.json"
SOURCE = "https://raw.githubusercontent.com/deadlock-wiki/deadlock-data/master/data/"
CATEGORIES = {"Weapon": "Weapon", "Armor": "Vitality", "Tech": "Spirit"}

# The game has no label for these, because it shows them in another way.
EXTRA_LABELS = {
    "BonusGoldPerMinute": ("Souls per Minute", ""),
    "BonusShotsDuration": ("Duration", "s"),
    "BulletResistBelowThreshold": ("Bullet Resist at Low Health", "%"),
    "DamageThresholdDuration": ("Damage Threshold Window", "s"),
    "FlyMoveSpeed": ("Flying Speed", "m/s"),
    "GuardianWardCombatBarrier": ("Barrier", ""),
    "HealOnSuccess": ("Heal on Success", ""),
    "HealOnVeil": ("Heal", ""),
    "HealthThreshold": ("Health Threshold", "%"),
    "ProcBaseAttackDamagePercent": ("Weapon Damage", "%"),
    "ProcBaseAttackDamagePercentAltFire": ("Weapon Damage (Alt Fire)", "%"),
    "ProcBulletVelocity": ("Bullet Velocity", ""),
    "RicochetTargets": ("Ricochet Targets", ""),
    "StackingBonusSprintSpeed": ("Sprint Speed per Stack", "m/s"),
    "StackingTechRangeMultiplier": ("Ability Range per Stack", "%"),
    "TechArmorGain": ("Spirit Resist Gained", "%"),
    "TechPowerGain": ("Spirit Power Gained", ""),
    "TechResistBelowThreshold": ("Spirit Resist at Low Health", "%"),
    "VexBarrierCombatBarrier": ("Barrier", ""),
}
SCALES = {"spirit": "Spirit Power", "melee": "melee damage", "power_increase": "boon"}


def download(path):
    print(f"Downloading {path}...")
    try:
        with urllib.request.urlopen(SOURCE + path, timeout=60) as reply:
            return json.loads(reply.read().decode("utf-8-sig"))
    except (urllib.error.URLError, TimeoutError, ValueError) as error:
        sys.exit(f"Could not get {path}: {error}. Nothing was changed.")


class Words:
    """The game's English text. Capital letters in the names are not consistent."""

    def __init__(self, text):
        self.text = {key.lower(): value for key, value in text.items()}

    def get(self, key, default=None):
        return self.text.get(key.lower(), default)


def number(value):
    """40.0 -> '40', 2.5 -> '2.5'"""
    return f"{value:g}" if isinstance(value, (int, float)) else str(value)


def split_unit(value):
    """Some values arrive with a unit: '2.75m' -> (2.75, 'm')"""
    if isinstance(value, str):
        match = re.fullmatch(r"(-?[\d.]+)\s*(\D*)", value)
        if match:
            return float(match[1]), match[2]
    return value, ""


def make_stat(entry, words):
    """One line of the card, for example {'label': 'Bonus Health', 'value': '+50'}."""
    key = entry["Key"]
    value, own_unit = split_unit(entry["Value"])
    if value is None or key.startswith("StatusEffect"):
        return None  # only an on/off switch, which the description already explains

    label = words.get(key + "_label")
    unit = words.get(key + "_postfix", "")
    prefix = words.get(key + "_prefix", "").strip()
    if label is None:
        if key in EXTRA_LABELS:
            label, unit = EXTRA_LABELS[key]
        else:
            label = re.sub(r"(?<=[a-z])(?=[A-Z])", " ", key)
    unit = unit or own_unit
    if unit == "m" and entry.get("Type") in ("move_speed", "movement_speed"):
        unit = "m/s"
    if unit[:1].isalpha() and len(unit) > 3:
        unit = " " + unit  # ' per stack' but '5s' and '3m/s'

    # '{s:sign}' means "show a plus or minus". A plain '-' marks slows and other
    # reductions, which the data stores as positive numbers.
    if prefix == "{s:sign}":
        prefix = "+"
    if not isinstance(value, (int, float)) or value <= 0:
        prefix = ""  # negative numbers already have their minus
    stat = {"label": label.strip(), "value": f"{prefix}{number(value)}{unit}"}
    scale = entry.get("Scale")
    if scale:
        stat["scaling"] = f"+{number(scale['Value'])} per {SCALES.get(scale['Type'], scale['Type'])}"
    return stat


def make_text(text, properties, words):
    """Turn the game's marked-up text into plain text."""

    def fill_property(match):
        value = properties.get(match[1])
        if isinstance(value, dict):
            value = value.get("Value")
        return number(split_unit(value)[0]) if value is not None else "?"

    text = re.sub(
        r"\{g:citadel_inline_attribute:'(\w+)'\}",
        lambda match: words.get("InlineAttribute_" + match[1], match[1]),
        text,
    )
    text = re.sub(r"\{g:citadel_binding:'(\w+)'\}", r"\1", text)
    text = re.sub(r"\{s:(\w+)\}", fill_property, text)
    # A few values are missing from the data. Leave out "within ?s" rather than show it.
    text = re.sub(r"\s+(?:within|for|after|up to)\s+\?\w*", "", text)
    text = re.sub(r"<br\s*/?>", "\n", text)
    text = re.sub(r"<[^>]+>", "", text)
    lines = [re.sub(r"\s+", " ", line).strip() for line in text.split("\n")]
    return "\n".join(line for line in lines if line)


def make_sections(card, properties, words):
    """The parts of the card: plain bonuses first, then passive and active effects."""
    sections = []
    for name in sorted(key for key in card if re.fullmatch(r"Info\d+", key)):
        info = card[name]
        text = words.get(info["DescKey"].lstrip("#")) if info["DescKey"] else None
        stats = []
        for entry in info["Main"] + info["Alt"]:
            stat = make_stat(entry, words)
            if stat and stat not in stats:  # the data repeats a few
                stats.append(stat)
        section = {
            "type": info["Type"] or card["Activation"].replace("Press", "Active"),
            "cooldown": number(info["Cooldown"]) + "s" if info["Cooldown"] else None,
            "text": make_text(text, properties, words) if text else None,
            "stats": stats,
        }
        if section["text"] or section["stats"]:
            sections.append(section)
    return sections


def main():
    items = json.loads(ITEMS.read_text(encoding="utf-8"))
    cards = download("json/item-cards.json")
    properties = download("json/item-data.json")
    words = Words(download("localizations/english.json"))

    in_game = {card["Name"]: key for key, card in cards.items() if not card["IsDisabled"]}
    missing, changed = [], []
    for item in items:
        key = in_game.get(item["name"])
        if key is None:
            missing.append(item["name"])
            continue
        card = cards[key]
        if item["set"] == "Shop":
            if item["souls"] != card["Cost"]:
                changed.append(f"{item['name']}: {item['souls']} -> {card['Cost']} souls")
            item["souls"], item["tier"] = card["Cost"], card["Tier"]
            item["category"] = CATEGORIES[card["Slot"]]
        item["built_from"] = [cards[part]["Name"] for part in card["Components"] or [] if part in cards]
        item["sections"] = make_sections(card, properties[key], words)

    ITEMS.write_bytes((json.dumps(items, indent=2, ensure_ascii=False) + "\n").encode("utf-8"))
    print(f"Updated {len(items) - len(missing)} items.")
    for line in changed:
        print(f"  New price: {line}")
    if missing:
        print("Not in the game any more, so left as they were: " + ", ".join(missing))
    known = {item["name"] for item in items}
    new = [card["Name"] for card in cards.values() if is_new(card, known)]
    if new:
        print("New items that need an icon and an entry in items.json: " + ", ".join(sorted(new)))


def is_new(card, known):
    """A real shop item that items.json does not have yet."""
    return bool(
        card["Name"]
        and card["Name"] not in known
        and not card["IsDisabled"]
        and card["Slot"] in CATEGORIES
        and card["Tier"] in (1, 2, 3, 4)
    )


if __name__ == "__main__":
    main()
