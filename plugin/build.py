"""Build the installer of the OBS plugin: dist/Build-Inspector-<version>-Setup.exe

    python3 plugin/build.py

This runs on Linux, and GitHub does it for you (.github/workflows/release.yml). It needs:
    sudo apt-get install gcc-mingw-w64-x86-64 nsis
"""
import compileall
import hashlib
import io
import json
import py_compile
import shutil
import struct
import subprocess
import sys
import urllib.request
import zipfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
WORK = ROOT / "build"
FILES = WORK / "files"  # exactly what gets installed
APP, PYTHON = FILES / "data" / "app", FILES / "data" / "python"
DIST = ROOT / "dist"
VERSION = (HERE / "version.txt").read_text().strip()

# Fixed versions, so every build is the same as the one that was tested.
PYTHON_VERSION = "3.13.17"
PYTHON_SHA256 = "9e35319bffedab8b36ad44d8f377cb4f1733bcec257a0b6d04d94f01486ddb38"
PACKAGES = ["numpy==2.5.3", "opencv-python-headless==5.0.0.93", "websocket-client==1.9.2"]
APP_FILES = [
    "live.py", "run_in_background.py", "find_items.py", "items.json", "server-address.txt", "LICENSES.txt",
    "item_finder", "icons", "dock", "extension/items.js",
]


def copy_app():
    for name in APP_FILES:
        source, target = ROOT / name, APP / name
        if not source.exists():
            sys.exit(f"{name} is missing. server/setup.py makes server-address.txt.")
        target.parent.mkdir(parents=True, exist_ok=True)
        if source.is_dir():
            shutil.copytree(source, target, ignore=shutil.ignore_patterns("__pycache__"))
        else:
            shutil.copy(source, target)


def add_python():
    """Python's own small version for Windows, with the packages next to it."""
    address = f"https://www.python.org/ftp/python/{PYTHON_VERSION}/python-{PYTHON_VERSION}-embed-amd64.zip"
    with urllib.request.urlopen(address, timeout=120) as reply:
        data = reply.read()
    if hashlib.sha256(data).hexdigest() != PYTHON_SHA256:
        sys.exit("The download of Python is not the file we expected.")
    zipfile.ZipFile(io.BytesIO(data)).extractall(PYTHON)
    short = "".join(PYTHON_VERSION.split(".")[:2])
    # The only folders that this Python looks in, so it never mixes with another Python on the PC.
    (PYTHON / f"python{short}._pth").write_text(f"python{short}.zip\n.\npackages\n../app\n")

    packages = PYTHON / "packages"
    subprocess.run([
        sys.executable, "-m", "pip", "install", "--quiet", "--no-deps", "--only-binary=:all:", "--no-compile",
        "--platform", "win_amd64", "--python-version", short[0] + "." + short[1:],
        "--target", str(packages), *PACKAGES,
    ], check=True)
    # Not needed: reading video files, and the tests of the packages.
    for unused in [*packages.glob("cv2/*ffmpeg*"), *packages.glob("**/tests"), *packages.glob("bin")]:
        shutil.rmtree(unused) if unused.is_dir() else unused.unlink()


def compile_python():
    """Python cannot save its compiled files in the installed folder, so add them now. Faster start."""
    if sys.version_info[:2] != tuple(int(part) for part in PYTHON_VERSION.split(".")[:2]):
        sys.exit(f"Run this with Python {PYTHON_VERSION.rsplit('.', 1)[0]}, the same as in the installer.")
    for folder in (APP, PYTHON / "packages"):
        compileall.compile_dir(
            folder, quiet=1, stripdir=str(FILES), invalidation_mode=py_compile.PycInvalidationMode.UNCHECKED_HASH)


def build_plugin():
    target = FILES / "bin" / "64bit" / "build-inspector.dll"
    target.parent.mkdir(parents=True)
    subprocess.run([
        "x86_64-w64-mingw32-gcc", "-shared", "-O2", "-s", "-Wall", "-Wextra", "-Werror", "-municode", "-static-libgcc",
        "-Wl,--dynamicbase,--nxcompat,--high-entropy-va", str(HERE / "plugin.c"), "-o", str(target), "-lshell32",
    ], check=True)
    about = {"id": "build-inspector", "name": "build-inspector", "display_name": "Build Inspector for Deadlock",
             "version": VERSION, "os_arch": "windows-x64",
             "description": "Shows your Deadlock items to your Twitch viewers."}
    (FILES / "data" / "manifest.json").write_text(json.dumps(about, indent=2))


def make_icon():
    """An .ico is a small header in front of a PNG."""
    png = (HERE / "icon.png").read_bytes()
    header = struct.pack("<3H4B2H2I", 0, 1, 1, 0, 0, 0, 0, 1, 32, len(png), 22)
    (WORK / "icon.ico").write_bytes(header + png)


def make_installer():
    DIST.mkdir(exist_ok=True)
    output = DIST / f"Build-Inspector-{VERSION}-Setup.exe"
    subprocess.run([
        "makensis", "-V2", f"-DVERSION={VERSION}", f"-DFILES={FILES}", f"-DOUTPUT={output}", str(HERE / "installer.nsi"),
    ], check=True)
    print(f"Made {output.relative_to(ROOT)} ({output.stat().st_size / 1e6:.0f} MB)")


def main():
    shutil.rmtree(WORK, ignore_errors=True)
    copy_app()
    add_python()
    compile_python()
    build_plugin()
    make_icon()
    make_installer()


if __name__ == "__main__":
    main()
