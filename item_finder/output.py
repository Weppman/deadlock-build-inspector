"""Saves what was found: a marked picture, a JSON file, and a page you can hover over."""
import base64
import html
import json

import cv2


def save_image(path, image):
    ok, data = cv2.imencode(path.suffix, image)
    if not ok:
        raise ValueError(f"Could not write {path}")
    path.write_bytes(data.tobytes())


def hover_areas(matches, frame):
    """Positions as shares of the picture (0 to 1), so they fit any video size."""
    height, width = frame.shape[:2]
    return [
        {
            "name": match.name,
            "x": round(match.x / width, 5),
            "y": round(match.y / height, 5),
            "width": round(match.width / width, 5),
            "height": round(match.height / height, 5),
            "score": round(float(match.score), 3),
        }
        for match in matches
    ]


def draw(frame, matches, area):
    picture = frame.copy()
    left, top, right, bottom = area
    cv2.rectangle(picture, (left, top), (right - 1, bottom - 1), (255, 200, 0), 1)
    for number, match in enumerate(matches, start=1):
        corner = (match.x + match.width, match.y + match.height)
        cv2.rectangle(picture, (match.x, match.y), corner, (80, 255, 80), 2)
        place = (match.x, match.y - 5)
        cv2.putText(picture, str(number), place, cv2.FONT_HERSHEY_SIMPLEX, 0.6, (0, 0, 0), 4)
        cv2.putText(picture, str(number), place, cv2.FONT_HERSHEY_SIMPLEX, 0.6, (80, 255, 80), 2)
    return picture


PAGE = """<!doctype html>
<html lang="en">
<meta charset="utf-8">
<title>Hover preview</title>
<style>
  body { margin: 0; background: #14171a; color: #eee; font: 15px/1.4 "Segoe UI", system-ui, sans-serif; }
  .video { position: relative; max-width: 100%%; margin: auto; }
  .video img { display: block; width: 100%%; }
  .item { position: absolute; padding: 0; border: 0; background: none; cursor: pointer; }
  .item:hover, .item:focus { outline: 2px solid #f0cf8a; }
  .card { display: none; position: absolute; z-index: 1; left: 0; bottom: calc(100%% + 8px);
          width: 270px; padding: 12px 14px; text-align: left; background: #101c20f5;
          border: 1px solid #c99753; border-radius: 4px; color: #efe9da; font: inherit;
          font-size: 13px; pointer-events: none; }
  .item:hover .card, .item:focus .card { display: block; }
  .card > * { display: block; }
  .name { font-size: 17px; font-weight: 600; color: #fff; }
  .Weapon .name { color: #f0b35a; } .Vitality .name { color: #9bd35c; } .Spirit .name { color: #cf9bf0; }
  .price { color: #a9b5b0; }
  .part { margin-top: 9px; padding-top: 8px; border-top: 1px solid #ffffff24; }
  .part > * { display: block; }
  .kind { display: flex; justify-content: space-between; color: #e5bf86; font-weight: 600; }
  .text { margin: 2px 0 4px; white-space: pre-line; }
  .stat { display: flex; justify-content: space-between; gap: 12px; }
  .stat b { color: #fff; white-space: nowrap; }
  .scaling { color: #cf9bf0; font-weight: 400; }
</style>
<div class="video">
  <img src="data:image/jpeg;base64,%s" alt="Screenshot">
%s</div>
</html>
"""


def card(name, item):
    """The contents of one hover card. `item` is its entry in items.json, or None."""
    text = html.escape
    if not item:
        return f'<span class="card"><span class="name">{text(name)}</span></span>'

    price = f"{item['souls']:,} souls" if item["souls"] else str(item["tier"])
    parts = [
        f'<span class="name">{text(name)}</span>'
        f'<span class="price">{text(item["category"])} &middot; {text(price)}</span>'
    ]
    if item.get("built_from"):
        parts.append(f'<span class="price">Built from {text(", ".join(item["built_from"]))}</span>')
    for section in item.get("sections", []):
        lines = ""
        if section["type"] != "Innate":
            cooldown = f"<span>{text(section['cooldown'])} cooldown</span>" if section["cooldown"] else ""
            lines += f'<span class="kind"><span>{text(section["type"])}</span>{cooldown}</span>'
        if section["text"]:
            lines += f'<span class="text">{text(section["text"])}</span>'
        for stat in section["stats"]:
            scaling = f' <span class="scaling">({text(stat["scaling"])})</span>' if "scaling" in stat else ""
            lines += (
                f'<span class="stat"><span>{text(stat["label"])}</span>'
                f"<b>{text(stat['value'])}{scaling}</b></span>"
            )
        parts.append(f'<span class="part">{lines}</span>')
    return f'<span class="card {text(item["category"])}">{"".join(parts)}</span>'


def preview_page(frame, areas, items):
    """What a viewer would get: invisible areas over the items that open a card."""
    buttons = ""
    for area in areas:
        place = (
            f"left:{area['x']:.3%};top:{area['y']:.3%};"
            f"width:{area['width']:.3%};height:{area['height']:.3%}"
        )
        contents = card(area["name"], items.get(area["name"]))
        buttons += f'  <button class="item" style="{place}">{contents}</button>\n'
    picture = cv2.imencode(".jpg", frame, [cv2.IMWRITE_JPEG_QUALITY, 88])[1]
    return PAGE % (base64.b64encode(picture.tobytes()).decode("ascii"), buttons)


def save_all(folder, name, frame, matches, area, items):
    areas = hover_areas(matches, frame)
    save_image(folder / f"{name}.png", draw(frame, matches, area))
    (folder / f"{name}.json").write_text(json.dumps(areas, indent=2), encoding="utf-8")
    page = folder / f"{name}.html"
    page.write_text(preview_page(frame, areas, items), encoding="utf-8")
    return page
