"""Runs live.py without a window. The OBS plugin or build-inspector.lua starts this; you never need to.

    run_in_background.py <process id of OBS> <stop file>

Messages go to a .log file next to the stop file, because there is no window to show them
in. The last line is what OBS shows, so every message must make sense on its own.
"""
import ctypes
import os
import sys
import traceback
from pathlib import Path


def process_check(process_id):
    """Returns a function that says whether that program is still running."""
    if sys.platform != "win32":

        def is_running():
            try:
                os.kill(process_id, 0)
                return True
            except OSError:
                return False

        return is_running

    synchronize, still_running = 0x00100000, 0x102
    kernel = ctypes.WinDLL("kernel32")
    kernel.OpenProcess.restype = ctypes.c_void_p
    kernel.WaitForSingleObject.argtypes = [ctypes.c_void_p, ctypes.c_ulong]
    handle = kernel.OpenProcess(synchronize, False, process_id)
    if not handle:
        return lambda: True  # cannot tell, so rely on the stop file
    return lambda: kernel.WaitForSingleObject(handle, 0) == still_running


def delete_old_logs(folder):
    for old in folder.glob("live-*.log"):
        try:
            old.unlink()
        except OSError:
            pass  # an older copy is still closing


def main():
    obs_is_running = process_check(int(sys.argv[1]))
    stop_file = Path(sys.argv[2])
    log = stop_file.with_suffix(".log")
    log.parent.mkdir(parents=True, exist_ok=True)
    delete_old_logs(log.parent)
    sys.stdout = sys.stderr = open(log, "w", encoding="utf-8", buffering=1)
    try:
        import live

        # The folder of the plugin is read-only, so the state goes next to the log's folder.
        live.main(state_folder=log.parent.parent, should_stop=lambda: stop_file.exists() or not obs_is_running())
    except ModuleNotFoundError as error:
        version = f"{sys.version_info.major}.{sys.version_info.minor}"
        print(
            f"Python {version} is missing the package for '{error.name}'. In PowerShell, in this "
            f"folder, run: py -{version} -m pip install -r requirements.txt"
        )
        sys.exit(1)
    except SystemExit:
        raise  # live.py already explained why
    except BaseException as error:
        traceback.print_exc()
        print(f"Stopped because of an error: {error!r}. The details are in {log.name}.")
        sys.exit(1)
    finally:
        stop_file.unlink(missing_ok=True)


if __name__ == "__main__":
    main()
