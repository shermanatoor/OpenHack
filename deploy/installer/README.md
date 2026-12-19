# Installer

The public installer is the repository's `install.sh`, served from GitHub:

```sh
curl -fsSL https://raw.githubusercontent.com/theclouddj/OpenHack/main/install.sh | sh
```

The same script is at
https://github.com/theclouddj/OpenHack/blob/main/install.sh. It downloads Linux
release archives from https://github.com/theclouddj/OpenHack/releases.

Verify the script before running it:

```sh
curl -fsSL https://raw.githubusercontent.com/theclouddj/OpenHack/main/install.sh -o /tmp/openhack-install.sh
cmp install.sh /tmp/openhack-install.sh
sh -n /tmp/openhack-install.sh
```
