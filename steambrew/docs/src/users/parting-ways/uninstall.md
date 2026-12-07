# Uninstalling

## Windows

To uninstall Millennium on Windows, run the same installer you originally used. If you've deleted it, you can redownload it below.

The uninstaller removes Millennium components modularly and cleans up all files it has placed on your system.

[📥 MillenniumInstaller-Windows.exe](https://github.com/SteamClientHomebrew/Installer/releases/latest/download/MillenniumInstaller-Windows.exe)

::: tip
If you receive any errors while trying to uninstall Millennium, [reinstall it](../getting-started/installation.md). This will clean your installation of Millennium.
You can then proceed with the removal process.
:::

## Linux

:::danger
This will remove all Millennium files, including your themes and plugins.
:::

::: details Arch Linux

Remove the `millennium` package with your AUR helper:

```sh
paru -Rns millennium
```

You'll need to delete your configuration and plugins manually:

```sh
rm -rf "${XDG_CONFIG_HOME:-$HOME/.config}/millennium" "${XDG_DATA_HOME:-$HOME/.local/share}/millennium"
```

And that's it!

:::

::: details NixOS

Remove `steamWithMillennium` from your configuration.

If you're using a NixOS Steam module, go back to the regular Steam package:

```nix
programs.steam = {
  enable = true;
  package = pkgs.steamWithMillennium; # [!code --]
};
```

If you're not using the Steam module, remove it from your list of packages:

```nix
environment.systemPackages = with pkgs; [
# Your other packages...
steamWithMillennium # [!code --]
];
```

If you installed Millennium through the old flake, also remove its input and overlay:

```nix
inputs.millennium.url = "github:SteamClientHomebrew/Millennium?dir=packages/nix"; # [!code --]
nixpkgs.overlays = [ inputs.millennium.overlays.default ]; # [!code --]
```

You may need to manually delete Themes, Config and Plugins. (replacing {steam}, {$HOME} with actual locations)

- `{steam}/millennium/themes` - User Themes
- `{$HOME}/.config/millennium` - Config
- `{$HOME}/.local/share/millennium` - Plugins

:::

::: details Other Distributions

```sh
sudo rm -rf \
/usr/lib/millennium \
/usr/share/millennium \
"${XDG_CONFIG_HOME:-$HOME/.config}/millennium" \
"${XDG_DATA_HOME:-$HOME/.local/share}/millennium"
```

:::
