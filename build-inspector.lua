-- Build Inspector for Deadlock
-- Add this file in OBS under Tools > Scripts. It starts the item recogniser in the
-- background with OBS, stops it with OBS, and adds the sidebar to the Docks menu.
--
-- Recognising the items happens in Python (live.py). Lua runs on OBS's own thread, so
-- doing that work here would make the stream stutter.

local o = obslua
local util = require("lua.util")
local dock = require("lua.dock")
local recogniser = require("lua.recogniser")

function script_description()
  return "<b>Build Inspector for Deadlock</b><br>"
    .. "Recognises the items in your item bar while you play. "
    .. "Open the sidebar under <b>Docks &gt; Item Finder</b>.<br>"
    .. "The first time, also turn on <b>Tools &gt; WebSocket Server Settings &gt; "
    .. "Enable WebSocket server</b>.<br>"
    .. "README.md explains how to show your items to your Twitch viewers."
end

function script_defaults(settings)
  o.obs_data_set_default_bool(settings, "start_with_obs", true)
  o.obs_data_set_default_string(settings, "python", "py -3")
end

function script_update(settings)
  local python = o.obs_data_get_string(settings, "python")
  recogniser.python = python:match("%S") and python or "py -3"
end

function script_properties()
  local p = o.obs_properties_create()
  o.obs_properties_add_text(p, "status", recogniser.note(), o.OBS_TEXT_INFO)

  -- Returning true from a button tells OBS to redraw the panel.
  local function show_status(panel)
    local field = o.obs_properties_get(panel or p, "status")
    if field then
      o.obs_property_set_description(field, recogniser.note())
    end
    return true
  end
  o.obs_properties_add_button(p, "check", "Check status", show_status)
  o.obs_properties_add_button(p, "restart", "Start or restart", function(panel)
    recogniser.stop()
    recogniser.start()
    return show_status(panel)
  end)
  o.obs_properties_add_button(p, "stop", "Stop", function(panel)
    recogniser.stop()
    return show_status(panel)
  end)
  o.obs_properties_add_bool(p, "start_with_obs", "Start together with OBS")
  o.obs_properties_add_text(p, "python", "Python command", o.OBS_TEXT_DEFAULT)
  return p
end

function script_load(settings)
  if not pcall(dock.install) then
    util.warn("Could not add the sidebar to the Docks menu.")
  end
  script_update(settings)
  recogniser.load()
  if o.obs_data_get_bool(settings, "start_with_obs") then
    recogniser.start()
  end
end

function script_unload()
  recogniser.close()
end
