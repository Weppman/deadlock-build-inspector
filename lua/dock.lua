-- Adds the sidebar to the OBS Docks menu.

local o = obslua
local util = require("lua.util")
local M = {}

-- The browser dock is a private OBS panel. It never becomes a scene item.
-- During startup OBS reads this collection after it finishes loading Lua.
local DOCK_ID = "7c1f0a52d6b94e3c8f2ab90d35e6471b"

-- Returns the file:// link of a file in this folder.
local function link_to(file)
  local path = (script_path() .. file):gsub("\\", "/"):gsub("([^%w%-%._~/:%!%(%)])", function(c)
    return string.format("%%%02X", string.byte(c))
  end)
  return "file:///" .. path
end

function M.install()
  local url = link_to("dock/dock.html")
  if not o.obs_frontend_get_user_config or not o.config_get_string or not o.config_set_string then
    util.warn("Add the Item Finder browser dock at " .. url)
    return
  end
  local cfg = o.obs_frontend_get_user_config()
  if not cfg then
    return
  end
  local current = o.config_get_string(cfg, "BasicWindow", "ExtraBrowserDocks") or ""
  if not current:find("%S") then
    current = "[]"
  end
  if not current:match("^%s*%[.*%]%s*$") then
    util.warn("Keeping the existing OBS dock list. Add Item Finder at " .. url)
    return
  end
  local json = o.obs_data_create_from_json('{"docks":' .. current .. "}")
  local docks = json and o.obs_data_get_array(json, "docks") or nil
  if json then
    o.obs_data_release(json)
  end
  if not docks then
    util.warn("OBS could not read the dock list. Keeping the existing docks.")
    return
  end
  local found, moved, conflict = false, false, false
  local entries = {}
  local count = o.obs_data_array_count(docks)
  for i = 0, count - 1 do
    local entry = o.obs_data_array_item(docks, i)
    if entry then
      local uuid = o.obs_data_get_string(entry, "uuid")
      local src = o.obs_data_get_string(entry, "url")
      local title = o.obs_data_get_string(entry, "title")
      if src == url then
        found = true
      end
      if uuid == DOCK_ID and src ~= url then
        -- Our own dock from an older copy of this project. Point it at this one.
        o.obs_data_set_string(entry, "url", url)
        moved = true
      elseif uuid ~= DOCK_ID and title:lower() == "item finder" then
        conflict = true
      end
      entries[#entries + 1] = (o.obs_data_get_json(entry):gsub("[\r\n]", ""))
      o.obs_data_release(entry)
    end
  end
  o.obs_data_array_release(docks)
  if moved then
    local list = "[" .. table.concat(entries, ",") .. "]"
    o.config_set_string(cfg, "BasicWindow", "ExtraBrowserDocks", list)
    util.log("Moved the Item Finder dock to this copy of the project. Restart OBS once.")
    return
  end
  if found then
    util.log("Item Finder is in the Docks menu.")
    return
  end
  if conflict then
    util.warn(
      "There is already an Item Finder dock, so it was kept. If it is an old one, delete it under "
        .. "Docks > Custom Browser Docks and reload this script. The sidebar is at "
        .. url
    )
    return
  end
  local record = o.obs_data_create()
  o.obs_data_set_string(record, "title", "Item Finder")
  o.obs_data_set_string(record, "url", url)
  o.obs_data_set_string(record, "uuid", DOCK_ID)
  local item = o.obs_data_get_json(record)
  o.obs_data_release(record)
  if not item or item == "" then
    return
  end
  item = item:gsub("[\r\n]", "")
  local next_list = current:gsub("%]%s*$", "") .. (count > 0 and "," or "") .. item .. "]"
  o.config_set_string(cfg, "BasicWindow", "ExtraBrowserDocks", next_list)
  util.log("Added Item Finder to Docks. If OBS was already open, restart once.")
end

return M
