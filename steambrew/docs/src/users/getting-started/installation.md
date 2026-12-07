---
order: 1
description: Quick guide to installing Millennium.
---

# Installation

## Windows

To install Millennium on **Windows**, we use an installer module. This installer is [cryptographically signed](https://signpath.org/) and [open source](https://github.com/SteamClientHomebrew/Installer); we encourage the community to audit the source code!

[📥 MillenniumInstaller-Windows.exe](https://github.com/SteamClientHomebrew/Installer/releases/latest/download/MillenniumInstaller-Windows.exe)

## Linux

::: warning
We don't support Steam installed via [Flatpak](https://flatpak.org/) or [Snap](https://snapcraft.io/).
We also don't support any ARM based distributions as they require custom Steam installations.
:::

::: tip
Looking to package Millennium for your favorite distribution? It should be a relatively simple process, the filesystem hierarchy is easily change-able [here](https://github.com/SteamClientHomebrew/Millennium/blob/main/src/sys/env.cc). From there you can build Millennium to use any filesystem standard!
:::

::: details Arch Linux (AUR)

We officially offer support for Millennium on the [Arch User Repository (AUR)](https://aur.archlinux.org/packages/millennium).

#### Post Installation

After installing Millennium through the AUR, simply launch steam.

:::

::::: details NixOS

Millennium is packaged in [nixpkgs](https://search.nixos.org/packages?channel=unstable&query=millennium) for `x86_64-linux`. The `steamWithMillennium` package is Steam with Millennium loaded into it.

If you're using the NixOS Steam module, set it as the Steam package:

```nix
programs.steam = {
  enable = true;
  package = pkgs.steamWithMillennium;
};
```

If you're not using the Steam module, install it in place of Steam:

```nix
environment.systemPackages = [
  # Your other packages...
  pkgs.steamWithMillennium
];
```

The nixpkgs package is maintained by the nixpkgs community, not the Millennium team. Report packaging issues on [nixpkgs](https://github.com/NixOS/nixpkgs/issues) and updates arrive with your nixpkgs.

::: warning Using the old flake?
The `packages/nix` flake in the Millennium repository has been removed. Delete the `millennium` input from your `flake.nix`, remove `inputs.millennium.overlays.default` from `nixpkgs.overlays`, and switch to `pkgs.steamWithMillennium` as above.
:::

:::::

::: details Other Distributions

### Automatic

**Shell (pre-built binary)**

This installer is entirely open source and we encourage the community audit the [source code](https://github.com/SteamClientHomebrew/Millennium/blob/main/scripts/install.sh).

```bash
curl -fsSL "https://steambrew.app/install.sh" | bash
```

:::
