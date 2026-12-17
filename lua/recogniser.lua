-- Starts and stops live.py, the Python program that recognises the items.
--
-- It writes what it is doing to runtime/live-<id>.log. The last line is shown in OBS.
-- It stops when runtime/live-<id>.stop appears, or when OBS is gone.

local o = obslua
local util = require("lua.util")
local windows_process = require("lua.windows_process")
local M = {}

local TICK = 1000

M.python = "py -3" -- how to start Python, from the settings in OBS

local process = nil
local log_file, stop_file = nil, nil
local note = "Stopped."
local twitch_note = nil -- the same, but about the connection with Twitch

local function folder()
  return (script_path():gsub("/", "\\"))
end

local function set_note(text)
  if note ~= text then
    note = text
    util.log(text)
  end
end

-- Returns the last line of the log, and keeps the last line about Twitch apart.
local function last_log_line()
  local text = util.read_file(log_file) or ""
  local last = nil
  for line in text:gmatch("[^\r\n]+") do
    if line:find("^Twitch: ") then
      twitch_note = line
    else
      last = line
    end
  end
  return last
end

local function update()
  if not process then
    return
  end
  local line = last_log_line()
  if process:is_running() then
    set_note(line or "Starting...")
    return
  end
  local code = process:exit_code()
  process:release()
  process = nil
  if line then
    set_note(line)
  else
    set_note(
      "Python did not start (code " .. code .. "). Check the Python command in the settings."
    )
  end
end

local function tick()
  local ok, message = pcall(update)
  if not ok then
    set_note(tostring(message))
  end
end

function M.start()
  if process then
    return
  end
  o.os_mkdirs(script_path() .. "runtime")
  local ok, message = pcall(function()
    local id = string.format("%d-%.0f", windows_process.current_id(), util.now())
    log_file = script_path() .. "runtime/live-" .. id .. ".log"
    stop_file = script_path() .. "runtime/live-" .. id .. ".stop"
    local command = string.format(
      '%s "%srun_in_background.py" %d "%s"',
      M.python,
      folder(),
      windows_process.current_id(),
      (stop_file:gsub("/", "\\"))
    )
    process = windows_process.start(command, folder())
  end)
  set_note(ok and "Starting..." or "Cannot start. " .. tostring(message))
end

function M.stop()
  if not process then
    return
  end
  if process:is_running() then
    util.write_file(stop_file, "stop") -- the program deletes this when it closes
  end
  process:release()
  process = nil
  twitch_note = nil
  set_note("Stopped.")
end

function M.load()
  o.timer_add(tick, TICK)
end

function M.close()
  o.timer_remove(tick)
  M.stop()
end

function M.is_started()
  return process ~= nil
end

function M.note()
  update()
  return twitch_note and note .. "\n" .. twitch_note or note
end

return M
