-- Starts a Windows program without showing a window, and checks on it later.
-- Lua runs on OBS's own thread, so anything slow belongs in a separate program.
--
--   local process = require("lua.windows_process")
--   local helper = process.start('py -3 "C:\\path\\tool.py"', "C:\\path\\")
--   if not helper:is_running() then print(helper:exit_code()) end
--   helper:release()   -- always do this when you are done with it

local M = {}

local ok, ffi = pcall(require, "ffi")
local STILL_ACTIVE = 259
local CREATE_NO_WINDOW = 0x08000000
local BELOW_NORMAL_PRIORITY = 0x00004000 -- so the game always goes first

M.supported = ok and ffi.os == "Windows" and ffi.abi("64bit")

if M.supported and not pcall(ffi.typeof, "pc_process_info_v4") then
  ffi.cdef([[
    typedef struct { unsigned long cb; void *reserved, *desktop, *title;
      unsigned long x, y, xsz, ysz, xcount, ycount, flagsfill, flags;
      unsigned short show,cb2; void *res2,*hin,*hout,*herr;
    } pc_start_info_v4;
    typedef struct { void *process,*thread; unsigned long pid,tid; } pc_process_info_v4;
    int __stdcall MultiByteToWideChar(unsigned int,unsigned long,const char*,int,unsigned short*,int);
    unsigned long __stdcall GetCurrentProcessId(void);
    int __stdcall CreateProcessW(const unsigned short*,unsigned short*,void*,void*,int,unsigned long,void*,const unsigned short*,pc_start_info_v4*,pc_process_info_v4*);
    int __stdcall CloseHandle(void*);
    int __stdcall GetExitCodeProcess(void*,unsigned long*);
  ]])
end

-- Windows wants UTF-16 text.
local function wide(text)
  local length = ffi.C.MultiByteToWideChar(65001, 8, text, #text, nil, 0)
  if length == 0 then
    error("Invalid path", 0)
  end
  local result = ffi.new("unsigned short[?]", length + 1)
  ffi.C.MultiByteToWideChar(65001, 8, text, #text, result, length)
  return result
end

local Process = {}
Process.__index = Process

function M.quoted(text)
  return '"' .. text .. '"'
end

-- The id of OBS itself, so a helper can close when OBS does.
function M.current_id()
  return tonumber(ffi.C.GetCurrentProcessId())
end

-- `command` is what you would type in a command prompt. Windows looks for the program in
-- the usual places. Raises an error when it cannot start.
function M.start(command, folder)
  if not M.supported then
    error("This needs 64-bit Windows.", 0)
  end
  local result = ffi.new("pc_process_info_v4[1]")
  local info = ffi.new("pc_start_info_v4[1]")
  info[0].cb = ffi.sizeof(info[0])
  local flags = CREATE_NO_WINDOW + BELOW_NORMAL_PRIORITY
  local started =
    ffi.C.CreateProcessW(nil, wide(command), nil, nil, 0, flags, nil, wide(folder), info, result)
  if started == 0 then
    local program = command:match('^"[^"]+"') or command:match("^%S+") or command
    error("Windows could not find or start: " .. program, 0)
  end
  ffi.C.CloseHandle(result[0].thread)
  return setmetatable({ handle = result[0].process }, Process)
end

-- Only meaningful once is_running() is false. -1 means it could not be read.
function Process:exit_code()
  if not self.handle then
    return -1
  end
  local code = ffi.new("unsigned long[1]")
  if ffi.C.GetExitCodeProcess(self.handle, code) == 0 then
    return -1
  end
  return tonumber(code[0])
end

function Process:is_running()
  return self:exit_code() == STILL_ACTIVE
end

function Process:release()
  if self.handle then
    ffi.C.CloseHandle(self.handle)
    self.handle = nil
  end
end

return M
