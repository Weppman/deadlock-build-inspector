"""Update regular shop numbers in a developer checkout after a patch.

Defaults to dry run. Fails closed if IDs, names, item types or expected fields
do not match the current icon and detector sets. Never publishes to Twitch.
"""
import argparse
import json
import re
import sys
import urllib.request
from pathlib import Path
from item_stats import tooltip_stats

ROOT = Path(__file__).resolve().parents[1]
ITEMS = ROOT / "extension/items.js"
SOURCES = ["https://api.deadlock-api.com/v1/assets/items", "https://assets.deadlock-api.com/v2/items"]

def normal_shop(source):
    if isinstance(source, dict):
        source = source.get("items", source.get("data"))
    if not isinstance(source, list):
        raise ValueError("Expected a list of item definitions")
    parsed = [t for t in source if t.get("type")=="upgrade" and t.get("shopable")
              and t.get("item_tier") in (1,2,3,4)]
    if not parsed or not all("tooltip_sections" in x and "properties" in x for x in parsed):
        raise ValueError("Expected item properties and tooltip sections")
    return {t["id"]:t for t in parsed}

def get_data(file):
    if file:
        return normal_shop(json.loads(file.read_text(encoding="utf-8")))
    for url in SOURCES:
        try:
            request = urllib.request.Request(url, headers={"Accept":"application/json","User-Agent":"BuildInspector/0.1 catalog check"})
            with urllib.request.urlopen(request, timeout=25) as response:
                if not response.url.startswith("https://"):
                    raise ValueError("Expected HTTPS")
                raw = response.read(32000000)
            data = normal_shop(json.loads(raw))
            print(f"Read {len(data)} items from {url}")
            return data
        except Exception as e:
            print(f"Source unavailable or incompatible. {e}", file=sys.stderr)
    raise SystemExit("No importable source. Use --file with downloaded item definitions.")

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--file",type=Path,help="Use local Deadlock API JSON instead of downloading")
    parser.add_argument("--apply",action="store_true",help="Write validated changes to extension/items.js")
    args=parser.parse_args()
    items = json.loads(ITEMS.read_text(encoding="utf-8").split("=",1)[1].strip().rstrip(";"))
    api = get_data(args.file)
    old = {i["id"]:i["name"] for i in items}
    new = {key:t["name"] for key,t in api.items()}
    if old!=new:
        for key in sorted(set(old)|set(new)):
            if old.get(key)!=new.get(key):
                print(key, old.get(key,"-"), "->",new.get(key,"-"))
        raise SystemExit("Roster changed. Review icons, templates and descriptions before rebuilding.")
    by_class = {t["class_name"]:t["name"] for t in api.values()}
    changes=0
    for item in items:
        t = api[item["id"]]
        values = dict(cost=t["cost"], tier=t["item_tier"], category=t["item_slot_type"].title(),
                      active=t["is_active_item"], upgrade=" + ".join(by_class[k] for k in t.get("component_items") or []),
                      **tooltip_stats(t))
        if not isinstance(values["cost"],int) or not (0<values["cost"]<100000) or values["category"] not in ("Weapon","Spirit","Vitality"):
            raise ValueError("Unexpected cost or item category")
        for pairs in values["groups"].values():
            for number,label in pairs:
                if not (number and label) or len(label)>100 or len(number)>40 or re.search("[<>]",number+label):
                    raise ValueError("Suspicious or invalid attribute")
        values["stats"] = [list(pair) for pair in values["stats"]]
        diff={k:v for k,v in values.items() if v!=item[k]}
        if diff:
            print(item["name"], ", ".join(diff.keys()))
            changes+=1
            item.update(values)
    print(f"{changes} changed out of {len(items)}. Check the prose descriptions separately.")
    if changes and args.apply:
        body=json.dumps(items,indent=2,ensure_ascii=False,allow_nan=False).replace("<","\\u003c")
        temp=ITEMS.with_suffix(".tmp")
        temp.write_text("const items = "+body+";\n",encoding="utf-8")
        temp.replace(ITEMS)
        print("Updated locally. Rebuild the preview, rerun tests and build a new ZIP.")
    elif changes:
        print("Dry run. Use --apply to save reviewed changes.")
if __name__=="__main__":
    main()
