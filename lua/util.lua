-- Logging, the clock and reading files.

local o = obslua
local M = {}

function M.log(message)
  o.script_log(o.LOG_INFO, message)
end

function M.warn(message)
  o.script_log(o.LOG_WARNING, message)
end

-- Milliseconds. Only useful for comparing with other values from now().
function M.now()
  return math.floor(o.os_gettime_ns() / 1000000)
end

-- Returns the text of a file, or nil when it does not exist.
function M.read_file(path)
  if not o.os_file_exists(path) then
    return nil
  end
  return o.os_quick_read_utf8_file(path)
end

function M.write_file(path, text)
  return o.os_quick_write_utf8_file_safe(path, text, #text, false, "tmp", nil)
end

return M
