"""Pack the Twitch extension into a zip file to upload.

    py -3 make_extension.py

Run it after changing anything in extension/.
"""
import zipfile

import find_items

FOLDER = find_items.ROOT / "extension"
ZIP = find_items.ROOT / "build-inspector-extension.zip"
# The old item finder used these names. With both in the zip, its paths on Twitch keep working.
OTHER_NAMES = {"video_overlay.html": "viewer.html", "config.html": "dashboard.html"}


def main():
    files = {file.relative_to(FOLDER).as_posix(): file for file in sorted(FOLDER.rglob("*")) if file.is_file()}
    files.update({name: FOLDER / original for name, original in OTHER_NAMES.items()})
    with zipfile.ZipFile(ZIP, "w", zipfile.ZIP_DEFLATED) as archive:
        for name, file in files.items():
            archive.write(file, name)
    print(f"Packed {len(files)} files into {ZIP.name} ({ZIP.stat().st_size / 1e6:.1f} MB).")


if __name__ == "__main__":
    main()
