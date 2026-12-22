---
order: 1
---

# config

Stores your plugin's settings. They are kept between Steam restarts and shared with your plugin's frontend, see the [configuration example](../advanced/config).

## Exported Functions

- [get](#get)
- [set](#set)
- [delete](#delete)
- [get_all](#get-all)
- [on_change](#on-change)

### Usage

```lua
local millennium = require("millennium")
-- config is part of the millennium module
millennium.config.get("greeting")
```

## get

### Abstract

Read a setting.

### Parameters

| Parameter |  Type  | Description         |
| --------- | :----: | ------------------- |
| key       | string | Name of the setting |

### Returns

The stored value, or nil if the setting doesn't exist. If reading failed, nil and an error message (string).

### Usage

```lua
local greeting = millennium.config.get("greeting") or "Hello!"
```

## set

### Abstract

Save a setting.

### Parameters

| Parameter |  Type  | Description                                              |
| --------- | :----: | -------------------------------------------------------- |
| key       | string | Name of the setting, up to 512 bytes                     |
| value     |  any   | A string, number, boolean or table, up to 256 KB as JSON |

A plugin can have up to 256 settings.

### Returns

True if the setting was saved (boolean), or false and an error message (string).

### Usage

```lua
local success, err = millennium.config.set("greeting", "Hello from Lua!")
```

## delete

### Abstract

Remove a setting.

### Parameters

| Parameter |  Type  | Description         |
| --------- | :----: | ------------------- |
| key       | string | Name of the setting |

### Returns

True if successful (boolean), also when the setting didn't exist, or false and an error message (string).

### Usage

```lua
local success, err = millennium.config.delete("greeting")
```

## get_all

### Abstract

Read all of your plugin's settings at once.

### Returns

A table with every setting, or nil and an error message (string).

### Usage

```lua
for key, value in pairs(millennium.config.get_all() or {}) do
    print(key, value)
end
```

## on_change

### Abstract

Run a function when the frontend changes a setting. Changes made from Lua don't trigger it.

### Parameters

| Parameter |   Type   | Description                                                            |
| --------- | :------: | ---------------------------------------------------------------------- |
| key       |  string  | Optional, only listen to this setting                                  |
| callback  | function | Called with the key and the new value (nil if the setting was deleted) |

### Returns

A function that stops listening when called.

### Usage

```lua
-- every setting
millennium.config.on_change(function(key, value)
    print(key, value)
end)

-- one setting
local stop = millennium.config.on_change("greeting", function(key, value)
    print("greeting is now", value)
end)

stop()
```
