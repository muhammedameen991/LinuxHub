import type { CompactCommand } from '../../types/command';

export const COMMANDS_PART_3: CompactCommand[] = [
  // =========================================================================
  // 31. Display Commands (17)
  // =========================================================================
  ['List Connected Monitors & Resolutions', 'xrandr --query', 'Display Commands', 'Show connected X11 displays, supported modes, and refresh rates.', 'Safe', 'All Linux', ['xrandr', 'monitor', 'resolution'], { beginnerFriendly: true, popular: true }],
  ['Set Monitor Resolution & Refresh Rate', 'xrandr --output HDMI-1 --mode 1920x1080 --rate 60', 'Display Commands', 'Change an X11 display output resolution and refresh rate.', 'Safe', 'All Linux', ['hdmi', 'resolution', 'hz']],
  ['Position Second Monitor to Right', 'xrandr --output HDMI-1 --auto --right-of eDP-1', 'Display Commands', 'Extend desktop onto a secondary monitor to the right of laptop screen.', 'Safe', 'All Linux', ['dual-monitor', 'extend', 'xrandr'], { popular: true }],
  ['Mirror Two Displays', 'xrandr --output HDMI-1 --same-as eDP-1', 'Display Commands', 'Clone the primary screen onto an external display or projector.', 'Safe', 'All Linux', ['mirror', 'projector', 'xrandr']],
  ['Adjust Software Screen Brightness', 'xrandr --output eDP-1 --brightness 0.8', 'Display Commands', 'Dim or brighten X11 display gamma software brightness (0.1 to 1.0).', 'Safe', 'All Linux', ['brightness', 'dim', 'xrandr']],
  ['Adjust Hardware Backlight (brightnessctl)', 'brightnessctl set 60%', 'Display Commands', 'Set laptop LCD hardware backlight percentage cleanly without root.', 'Safe', 'All Linux', ['backlight', 'laptop', 'brightness'], { beginnerFriendly: true }],
  ['Turn Off Display Immediately (DPMS)', 'xset dpms force off', 'Display Commands', 'Put connected X11 monitors into power-saving sleep until input.', 'Safe', 'All Linux', ['dpms', 'screen-off', 'power']],
  ['Disable Screen Blanking / Screensaver', 'xset s off -dpms', 'Display Commands', 'Keep X11 screen awake during presentations or long videos.', 'Safe', 'All Linux', ['awake', 'presentation', 'xset']],
  ['Apply Warm Night Color Temperature', 'redshift -O 4500', 'Display Commands', 'Set screen color temperature to 4500K to reduce blue light eye strain.', 'Safe', 'All Linux', ['night-light', 'redshift', 'eyes']],
  ['Reset Screen Color Temperature', 'redshift -x', 'Display Commands', 'Restore normal daytime display color calibration.', 'Safe', 'All Linux', ['redshift', 'reset', 'color']],
  ['Show Current Screen Resolution Only', 'xdpyinfo | grep dimensions', 'Display Commands', 'Print total X11 desktop pixel width and height.', 'Safe', 'All Linux', ['dimensions', 'pixels', 'x11']],
  ['Rotate Display 90 Degrees', 'xrandr --output HDMI-1 --rotate left', 'Display Commands', 'Rotate a vertical monitor into portrait orientation.', 'Safe', 'All Linux', ['rotate', 'portrait', 'xrandr']],
  ['Check Active Display Server (X11 vs Wayland)', 'loginctl show-session $(loginctl | awk "/$(whoami)/ {print $1}" | head -n 1) -p Type', 'Display Commands', 'Verify whether the current graphical login uses X11 or Wayland.', 'Safe', 'Systemd / Modern Linux', ['wayland', 'x11', 'session']],
  ['Check Screen DPI Scaling', 'xrdb -query | grep dpi', 'Display Commands', 'Inspect Xft.dpi scaling configured for X11 applications.', 'Safe', 'All Linux', ['dpi', 'hidpi', 'scaling']],
  ['Take Delayed Screenshot (scrot)', 'scrot -d 3 screenshot.png', 'Display Commands', 'Capture full screen to PNG after a 3-second countdown.', 'Safe', 'All Linux', ['screenshot', 'capture', 'scrot']],
  ['Inspect Wayland Monitors (wlr-randr)', 'wlr-randr', 'Display Commands', 'List outputs and modes on wlroots-based Wayland compositors.', 'Safe', 'All Linux', ['wayland', 'monitors', 'wlr']],
  ['Check Active Compositor / Window Manager', 'wmctrl -m', 'Display Commands', 'Identify the currently running X11 window manager (Marco, Muffin, etc.).', 'Safe', 'All Linux', ['wm', 'marco', 'x11']],

  // =========================================================================
  // 32. Linux Mint Commands (17)
  // =========================================================================
  ['Check Linux Mint Edition & Codename', 'cat /etc/linuxmint/info', 'Linux Mint Commands', 'Display Linux Mint release number, codename, and edition (Cinnamon/MATE/Xfce).', 'Safe', 'Linux Mint', ['mint', 'version', 'edition'], { beginnerFriendly: true, popular: true }],
  ['Launch Mint System Reports', 'mintreport', 'Linux Mint Commands', 'Open Linux Mint System Reports for crash logs and troubleshooting tips.', 'Safe', 'Linux Mint', ['mintreport', 'diagnostics', 'gui']],
  ['Open Mint Update Manager', 'mintupdate', 'Linux Mint Commands', 'Launch the graphical Linux Mint Update Manager.', 'Safe', 'Linux Mint', ['updates', 'mintupdate', 'gui'], { beginnerFriendly: true }],
  ['Run Mint Update Tool via CLI', 'sudo mintupdate-cli upgrade -y', 'Linux Mint Commands', 'Apply Linux Mint updates cleanly from the command line.', 'Caution', 'Linux Mint', ['upgrade', 'cli', 'mintupdate'], { popular: true }],
  ['List Available Mint Updates via CLI', 'mintupdate-cli list', 'Linux Mint Commands', 'Preview pending updates recognized by Linux Mint Update Manager.', 'Safe', 'Linux Mint', ['updates', 'list', 'mint']],
  ['Open Mint Driver Manager', 'driver-manager', 'Linux Mint Commands', 'Launch the Linux Mint Driver Manager to manage GPU and Wi-Fi drivers.', 'Safe', 'Linux Mint', ['drivers', 'nvidia', 'mint']],
  ['Launch Mint Software Sources', 'mintsources', 'Linux Mint Commands', 'Open Software Sources to switch fastest mirrors, PPAs, or maintenance tools.', 'Safe', 'Linux Mint', ['mirrors', 'ppa', 'sources']],
  ['Create Timeshift System Snapshot', 'sudo timeshift --create --comments "Before update"', 'Linux Mint Commands', 'Create a manual Timeshift restore point before major system changes.', 'Caution', 'Linux Mint', ['timeshift', 'snapshot', 'backup'], { popular: true }],
  ['List Existing Timeshift Snapshots', 'sudo timeshift --list', 'Linux Mint Commands', 'View saved Timeshift snapshot dates, tags, and descriptions.', 'Safe', 'Linux Mint', ['timeshift', 'list', 'restore']],
  ['Open Mint Welcome Screen', 'mintwelcome', 'Linux Mint Commands', 'Open the Linux Mint first-steps welcome and setup window.', 'Safe', 'Linux Mint', ['welcome', 'setup', 'mint'], { beginnerFriendly: true }],
  ['Open Mint Software Manager', 'mintinstall', 'Linux Mint Commands', 'Launch the graphical Linux Mint Software Manager.', 'Safe', 'Linux Mint', ['apps', 'store', 'mintinstall']],
  ['Launch Mint USB Image Writer', 'mintstick -m iso', 'Linux Mint Commands', 'Open the Mint USB Image Writer tool to flash bootable ISOs.', 'Safe', 'Linux Mint', ['usb', 'iso', 'mintstick']],
  ['Launch Mint USB Stick Formatter', 'mintstick -m format', 'Linux Mint Commands', 'Open the Mint USB Stick Formatter utility.', 'Safe', 'Linux Mint', ['usb', 'format', 'mintstick']],
  ['Check Mint System Upload Info', 'upload-system-info', 'Linux Mint Commands', 'Generate a hardware & log diagnostic summary for Mint support forums.', 'Safe', 'Linux Mint', ['support', 'inxi', 'diagnostics']],
  ['Open Mint Backup Tool', 'mintbackup', 'Linux Mint Commands', 'Launch Linux Mint Backup Tool to back up home files and software lists.', 'Safe', 'Linux Mint', ['backup', 'home', 'mintbackup']],
  ['Check Mint Cinnamon Version', 'cinnamon --version', 'Linux Mint Commands', 'Print the installed Cinnamon desktop version on Linux Mint.', 'Safe', 'Linux Mint', ['cinnamon', 'version', 'mint']],
  ['Open Mint Desktop Settings', 'mintdesktop', 'Linux Mint Commands', 'Configure window manager, compositor, and desktop icon options in Mint.', 'Safe', 'Linux Mint', ['desktop', 'settings', 'mint']],

  // =========================================================================
  // 33. MATE Desktop Commands (17)
  // =========================================================================
  ['Check MATE Desktop Version', 'mate-about --version', 'MATE Desktop Commands', 'Display the installed MATE Desktop Environment version.', 'Safe', 'MATE Desktop', ['mate', 'version', 'desktop'], { beginnerFriendly: true }],
  ['Open MATE Control Center', 'mate-control-center', 'MATE Desktop Commands', 'Launch the unified MATE system preferences window.', 'Safe', 'MATE Desktop', ['settings', 'control-center', 'mate'], { beginnerFriendly: true }],
  ['Open Caja File Manager Here', 'caja .', 'MATE Desktop Commands', 'Open the MATE Caja file manager in the current terminal directory.', 'Safe', 'MATE Desktop', ['caja', 'files', 'folder'], { beginnerFriendly: true, popular: true }],
  ['Restart MATE Panel', 'mate-panel --replace &', 'MATE Desktop Commands', 'Reload the top/bottom MATE panels if applets freeze or disappear.', 'Safe', 'MATE Desktop', ['panel', 'restart', 'fix'], { popular: true }],
  ['Reset MATE Panel to Default Layout', 'mate-panel --reset', 'MATE Desktop Commands', 'Restore default MATE panel applets, menus, and layout.', 'Caution', 'MATE Desktop', ['panel', 'reset', 'default']],
  ['Restart Marco Window Manager', 'marco --replace &', 'MATE Desktop Commands', 'Reload the MATE Marco window manager and compositor cleanly.', 'Safe', 'MATE Desktop', ['marco', 'wm', 'restart']],
  ['Toggle Marco Software Compositing', 'gsettings set org.mate.Marco.general compositing-manager true', 'MATE Desktop Commands', 'Enable or disable Marco compositing to fix screen tearing or boost FPS.', 'Safe', 'MATE Desktop', ['marco', 'compositor', 'performance']],
  ['Show/Hide MATE Desktop Icons', 'gsettings set org.mate.background show-desktop-icons true', 'MATE Desktop Commands', 'Control whether Caja draws Home/Trash icons on the MATE desktop.', 'Safe', 'MATE Desktop', ['desktop', 'icons', 'caja']],
  ['Take Interactive MATE Screenshot', 'mate-screenshot --interactive', 'MATE Desktop Commands', 'Open the MATE screenshot dialog for area, window, or full screen capture.', 'Safe', 'MATE Desktop', ['screenshot', 'mate', 'capture']],
  ['Open MATE System Monitor', 'mate-system-monitor', 'MATE Desktop Commands', 'Launch the graphical MATE CPU, memory, and disk monitor.', 'Safe', 'MATE Desktop', ['monitor', 'cpu', 'ram'], { beginnerFriendly: true }],
  ['Open Pluma Text Editor', 'pluma file.txt &', 'MATE Desktop Commands', 'Open a file in MATE lightweight Pluma GUI text editor.', 'Safe', 'MATE Desktop', ['pluma', 'editor', 'gui']],
  ['Open MATE Terminal with Profile', 'mate-terminal', 'MATE Desktop Commands', 'Launch a new MATE Terminal window.', 'Safe', 'MATE Desktop', ['terminal', 'mate', 'launch']],
  ['Lock MATE Screen Immediately', 'mate-screensaver-command -l', 'MATE Desktop Commands', 'Lock the current MATE Desktop user session right away.', 'Safe', 'MATE Desktop', ['lock', 'screensaver', 'security']],
  ['Inspect MATE Keyboard Shortcuts', 'gsettings list-recursively org.mate.Marco.global-keybindings', 'MATE Desktop Commands', 'List configured global keyboard shortcuts in MATE Marco.', 'Safe', 'MATE Desktop', ['shortcuts', 'keybindings', 'gsettings']],
  ['Change MATE Wallpaper via Terminal', 'gsettings set org.mate.background picture-filename "/path/to/image.jpg"', 'MATE Desktop Commands', 'Set the desktop background image from the command line.', 'Safe', 'MATE Desktop', ['wallpaper', 'background', 'mate']],
  ['Open MATE Power Statistics', 'mate-power-statistics', 'MATE Desktop Commands', 'Inspect laptop battery charge history and power consumption graphs.', 'Safe', 'MATE Desktop', ['battery', 'power', 'mate']],
  ['Check Active MATE Dconf Settings', 'dconf dump /org/mate/', 'MATE Desktop Commands', 'Export all customized MATE desktop settings for backup or inspection.', 'Safe', 'MATE Desktop', ['dconf', 'backup', 'mate']],

  // =========================================================================
  // 34. Ubuntu Commands (17)
  // =========================================================================
  ['Check Ubuntu Version & Codename', 'lsb_release -dcs', 'Ubuntu Commands', 'Print concise Ubuntu release description, number, and codename.', 'Safe', 'Ubuntu / Debian', ['ubuntu', 'version', 'codename'], { beginnerFriendly: true }],
  ['Add an Ubuntu PPA Repository', 'sudo add-apt-repository ppa:obsproject/obs-studio', 'Ubuntu Commands', 'Add a Personal Package Archive (PPA) and refresh APT index.', 'Caution', 'Ubuntu / Debian', ['ppa', 'repo', 'apt'], { riskWarning: 'Only add PPAs from maintainers you trust.' }],
  ['Remove an Ubuntu PPA', 'sudo add-apt-repository --remove ppa:obsproject/obs-studio', 'Ubuntu Commands', 'Remove a previously added PPA repository safely.', 'Caution', 'Ubuntu / Debian', ['ppa', 'remove', 'apt']],
  ['Upgrade to Next Ubuntu Release', 'sudo do-release-upgrade', 'Ubuntu Commands', 'Upgrade Ubuntu cleanly to the next LTS or interim release.', 'Advanced', 'Ubuntu / Debian', ['upgrade', 'lts', 'release'], { riskWarning: 'Back up critical data before performing a major OS release upgrade.' }],
  ['Check Pending Ubuntu Release Upgrade', 'do-release-upgrade -c', 'Ubuntu Commands', 'Check if a newer Ubuntu LTS or point release is available.', 'Safe', 'Ubuntu / Debian', ['check', 'release', 'upgrade']],
  ['Check Ubuntu Pro & ESM Status', 'pro status', 'Ubuntu Commands', 'View Ubuntu Pro, Extended Security Maintenance, and Livepatch status.', 'Safe', 'Ubuntu / Debian', ['ubuntu-pro', 'esm', 'security']],
  ['Check Canonical Livepatch Status', 'canonical-livepatch status', 'Ubuntu Commands', 'Verify kernel live-patching status without needing a reboot.', 'Safe', 'Ubuntu / Debian', ['livepatch', 'kernel', 'ubuntu']],
  ['Check Reboot Required Flag', 'ls /var/run/reboot-required', 'Ubuntu Commands', 'Check whether recent kernel or library updates require a system reboot.', 'Safe', 'Ubuntu / Debian', ['reboot', 'updates', 'check'], { popular: true }],
  ['View Packages Requiring Reboot', 'cat /var/run/reboot-required.pkgs', 'Ubuntu Commands', 'List which upgraded packages triggered the reboot-required notice.', 'Safe', 'Ubuntu / Debian', ['reboot', 'packages', 'updates']],
  ['Install Ubuntu Restricted Extras', 'sudo apt install ubuntu-restricted-extras', 'Ubuntu Commands', 'Install common media codecs and Microsoft fonts on Ubuntu.', 'Caution', 'Ubuntu / Debian', ['codecs', 'media', 'ubuntu']],
  ['List Ubuntu Meta-Packages & Tasks', 'tasksel --list-tasks', 'Ubuntu Commands', 'Show curated Ubuntu server/desktop package bundles.', 'Safe', 'Ubuntu / Debian', ['tasksel', 'bundles', 'ubuntu']],
  ['Check Whoopsie / Apport Crash Reports', 'ls -lh /var/crash/', 'Ubuntu Commands', 'List crash dump reports stored by Ubuntu Apport.', 'Safe', 'Ubuntu / Debian', ['crash', 'apport', 'logs']],
  ['Clear Old Crash Reports', 'sudo rm -f /var/crash/*', 'Ubuntu Commands', 'Remove old Apport crash files to stop recurring crash popups.', 'Caution', 'Ubuntu / Debian', ['crash', 'cleanup', 'apport']],
  ['Check Ubuntu Netplan Config', 'sudo netplan get', 'Ubuntu Commands', 'Display parsed YAML network configuration managed by Netplan.', 'Safe', 'Ubuntu / Debian', ['netplan', 'network', 'yaml']],
  ['Test Netplan Network Changes Safely', 'sudo netplan try', 'Ubuntu Commands', 'Apply Netplan edits with automatic 120s rollback if SSH drops.', 'Caution', 'Ubuntu / Debian', ['netplan', 'safe', 'network']],
  ['Apply Netplan Network Config', 'sudo netplan apply', 'Ubuntu Commands', 'Commit Netplan YAML network changes immediately.', 'Caution', 'Ubuntu / Debian', ['netplan', 'apply', 'network']],
  ['Show Ubuntu Security Notices Count', 'apt-check --human-readable', 'Ubuntu Commands', 'Run /usr/lib/update-notifier/apt-check to count pending security updates.', 'Safe', 'Ubuntu / Debian', ['security', 'updates', 'count']],

  // =========================================================================
  // 35. Debian Commands (16)
  // =========================================================================
  ['Check Exact Debian Point Release', 'cat /etc/debian_version', 'Debian Commands', 'Print the exact Debian version number (e.g. 12.x) or sid/testing.', 'Safe', 'Ubuntu / Debian', ['debian', 'version', 'release'], { beginnerFriendly: true }],
  ['Inspect APT Sources List', 'cat /etc/apt/sources.list', 'Debian Commands', 'View configured Debian repositories (main, contrib, non-free-firmware).', 'Safe', 'Ubuntu / Debian', ['sources', 'apt', 'repos']],
  ['Inspect DEB822 Sources Files', 'ls -l /etc/apt/sources.list.d/', 'Debian Commands', 'List modular repository configuration files in sources.list.d.', 'Safe', 'Ubuntu / Debian', ['deb822', 'repos', 'apt']],
  ['Choose Default CLI Editor/Tool', 'sudo update-alternatives --config editor', 'Debian Commands', 'Interactively select the default system editor (nano, vim, etc.).', 'Safe', 'Ubuntu / Debian', ['alternatives', 'editor', 'default'], { popular: true }],
  ['List All Alternatives for a Binary', 'update-alternatives --display python3', 'Debian Commands', 'Inspect symlink priority groups managed by Debian alternatives.', 'Safe', 'Ubuntu / Debian', ['alternatives', 'symlinks', 'debian']],
  ['Check Debian Security & Bug Fixes', 'apt-cache changelog bash | head -n 40', 'Debian Commands', 'Read Debian changelog notes for security patches and fixes in a package.', 'Safe', 'Ubuntu / Debian', ['changelog', 'security', 'debian']],
  ['Find Orphaned Debian Packages', 'deborphan', 'Debian Commands', 'Identify unused library packages left behind after uninstalling apps.', 'Safe', 'Ubuntu / Debian', ['orphan', 'cleanup', 'libs']],
  ['Check Locales & Reconfigure', 'sudo dpkg-reconfigure locales', 'Debian Commands', 'Generate or switch default UTF-8 system locales on Debian.', 'Caution', 'Ubuntu / Debian', ['locales', 'utf8', 'debian']],
  ['Download Package Source Code', 'apt source hello', 'Debian Commands', 'Fetch the Debian source tarball and patches for any package.', 'Safe', 'Ubuntu / Debian', ['source', 'apt', 'build']],
  ['Install Build Dependencies for Package', 'sudo apt build-dep hello', 'Debian Commands', 'Install all compiler and library dependencies needed to build a Debian package.', 'Caution', 'Ubuntu / Debian', ['build-dep', 'compile', 'debian']],
  ['Simulate Full Dist-Upgrade Safely', 'apt-get -s dist-upgrade', 'Debian Commands', 'Dry-run a Debian distribution upgrade without modifying packages.', 'Safe', 'Ubuntu / Debian', ['dist-upgrade', 'simulate', 'debian']],
  ['Verify Signed Debian Release Keyrings', 'ls -l /etc/apt/trusted.gpg.d/ /usr/share/keyrings/', 'Debian Commands', 'Inspect GPG repository signing keys trusted by APT.', 'Safe', 'Ubuntu / Debian', ['keyrings', 'gpg', 'apt']],
  ['List Manually Installed Packages Only', 'apt-mark showmanual', 'Debian Commands', 'Export a clean list of packages you explicitly installed (excluding auto deps).', 'Safe', 'Ubuntu / Debian', ['manual', 'backup', 'packages'], { popular: true }],
  ['Mark Package as Automatically Installed', 'sudo apt-mark auto libfoo', 'Debian Commands', 'Allow apt autoremove to clean up a package once nothing depends on it.', 'Caution', 'Ubuntu / Debian', ['autoremove', 'apt-mark']],
  ['Mark Package as Manually Installed', 'sudo apt-mark manual curl', 'Debian Commands', 'Prevent apt autoremove from uninstalling a package you want to keep.', 'Safe', 'Ubuntu / Debian', ['keep', 'manual', 'apt-mark']],
  ['Check Debian Backports Availability', 'apt-cache policy -t bookworm-backports linux-image-amd64', 'Debian Commands', 'Check newer kernel or package versions available from Debian backports.', 'Safe', 'Ubuntu / Debian', ['backports', 'kernel', 'debian']],

  // =========================================================================
  // 36. GRUB & Bootloader (16)
  // =========================================================================
  ['Inspect GRUB Configuration Defaults', 'cat /etc/default/grub', 'GRUB & Bootloader', 'View boot timeout, default OS entry, and kernel boot parameters.', 'Safe', 'All Linux', ['grub', 'boot', 'config'], { popular: true }],
  ['Regenerate GRUB Boot Menu', 'sudo update-grub', 'GRUB & Bootloader', 'Scan installed kernels and dual-boot OSes to rebuild /boot/grub/grub.cfg.', 'Caution', 'Ubuntu / Debian', ['update-grub', 'dual-boot', 'kernel'], { popular: true }],
  ['Generate GRUB Config (Universal)', 'sudo grub-mkconfig -o /boot/grub/grub.cfg', 'GRUB & Bootloader', 'Regenerate GRUB configuration across any Linux distribution.', 'Caution', 'All Linux', ['grub-mkconfig', 'boot', 'universal']],
  ['List UEFI Boot Order Entries', 'efibootmgr -v', 'GRUB & Bootloader', 'Display UEFI NVRAM boot entries, boot order, and EFI binary paths.', 'Safe', 'All Linux', ['uefi', 'efibootmgr', 'boot']],
  ['Set Next Boot Entry Once', 'sudo grub-reboot 2', 'GRUB & Bootloader', 'Boot a specific GRUB menu index on the next reboot only.', 'Caution', 'All Linux', ['grub-reboot', 'dual-boot', 'once']],
  ['Analyze System Boot Time', 'systemd-analyze', 'GRUB & Bootloader', 'Show exact firmware, loader, kernel, and userspace boot durations.', 'Safe', 'Systemd / Modern Linux', ['boot-time', 'speed', 'systemd'], { beginnerFriendly: true, popular: true }],
  ['Find Slowest Boot Services', 'systemd-analyze blame | head -n 20', 'GRUB & Bootloader', 'Rank systemd services by how long each took during boot.', 'Safe', 'Systemd / Modern Linux', ['blame', 'slow-boot', 'optimize'], { popular: true }],
  ['Show Critical Boot Chain', 'systemd-analyze critical-chain', 'GRUB & Bootloader', 'Trace the dependency chain that directly delayed reaching desktop/target.', 'Safe', 'Systemd / Modern Linux', ['critical-chain', 'boot', 'debug']],
  ['Export Boot Timeline SVG Chart', 'systemd-analyze plot > boot.svg', 'GRUB & Bootloader', 'Generate a visual SVG timeline of every service startup during boot.', 'Safe', 'Systemd / Modern Linux', ['svg', 'timeline', 'boot']],
  ['Check Kernel Boot Command Line', 'cat /proc/cmdline', 'GRUB & Bootloader', 'View exact parameters passed by GRUB to the running Linux kernel.', 'Safe', 'All Linux', ['cmdline', 'kernel', 'params']],
  ['List EFI System Partition Contents', 'ls -la /boot/efi/EFI/', 'GRUB & Bootloader', 'Inspect installed EFI bootloaders (ubuntu, debian, Microsoft, etc.).', 'Safe', 'All Linux', ['efi', 'esp', 'boot']],
  ['Rebuild Initramfs Images', 'sudo update-initramfs -u -k all', 'GRUB & Bootloader', 'Regenerate initial RAM disks after storage, LUKS, or driver changes.', 'Advanced', 'Ubuntu / Debian', ['initramfs', 'boot', 'drivers']],
  ['List Installed Boot Kernels in /boot', 'ls -lh /boot/vmlinuz*', 'GRUB & Bootloader', 'Check which Linux kernel images currently reside in /boot.', 'Safe', 'All Linux', ['vmlinuz', 'boot', 'kernels']],
  ['Check OS Prober Dual-Boot Detection', 'sudo os-prober', 'GRUB & Bootloader', 'Detect Windows or other Linux installations on attached drives.', 'Safe', 'All Linux', ['dual-boot', 'windows', 'os-prober']],
  ['Install GRUB to UEFI ESP', 'sudo grub-install --target=x86_64-efi --efi-directory=/boot/efi --bootloader-id=linux', 'GRUB & Bootloader', 'Reinstall the GRUB EFI bootloader into the EFI System Partition.', 'Advanced', 'All Linux', ['grub-install', 'repair', 'uefi'], { riskWarning: 'Incorrect flags can alter UEFI boot entries; verify /boot/efi mount first.' }],
  ['Inspect systemd-boot Status', 'bootctl status', 'GRUB & Bootloader', 'Display systemd-boot version, ESP path, and configured boot entries.', 'Safe', 'Systemd / Modern Linux', ['bootctl', 'systemd-boot', 'efi']],

  // =========================================================================
  // 37. Kernel Management (16)
  // =========================================================================
  ['Show Active Kernel Version', 'uname -r', 'Kernel Management', 'Print the currently running Linux kernel release string.', 'Safe', 'All Linux', ['kernel', 'version', 'uname'], { beginnerFriendly: true }],
  ['List Installed Kernel Packages', 'dpkg -l | grep linux-image', 'Kernel Management', 'Show all installed Linux kernel image packages on Debian/Ubuntu.', 'Safe', 'Ubuntu / Debian', ['linux-image', 'kernels', 'dpkg']],
  ['Load a Kernel Module', 'sudo modprobe br_netfilter', 'Kernel Management', 'Dynamically load a kernel module and its dependencies.', 'Caution', 'All Linux', ['modprobe', 'module', 'load']],
  ['Unload a Kernel Module', 'sudo modprobe -r pcspkr', 'Kernel Management', 'Safely unload an unused kernel module (e.g. disable PC speaker beep).', 'Caution', 'All Linux', ['modprobe', 'unload', 'remove']],
  ['Inspect All Kernel Parameters', 'sysctl -a | head -n 40', 'Kernel Management', 'Read runtime kernel sysctl knobs across net, vm, and kernel trees.', 'Safe', 'All Linux', ['sysctl', 'tuning', 'params']],
  ['Read Specific Kernel Parameter', 'sysctl fs.inotify.max_user_watches', 'Kernel Management', 'Check a single kernel sysctl limit such as inotify watch capacity.', 'Safe', 'All Linux', ['inotify', 'sysctl', 'read']],
  ['Reload /etc/sysctl.d Rules', 'sudo sysctl --system', 'Kernel Management', 'Apply all persistent kernel parameter files from /etc/sysctl.d/.', 'Caution', 'All Linux', ['sysctl', 'reload', 'config']],
  ['Check Kernel Taint Status', 'cat /proc/sys/kernel/tainted', 'Kernel Management', 'Check if kernel is untainted (0) or tainted by proprietary/out-of-tree modules.', 'Safe', 'All Linux', ['taint', 'nvidia', 'kernel']],
  ['Show Kernel Build Config Options', 'zgrep CONFIG_HZ /proc/config.gz || grep CONFIG_HZ /boot/config-$(uname -r)', 'Kernel Management', 'Inspect compile-time kernel configuration flags (e.g. timer frequency).', 'Safe', 'All Linux', ['config', 'build', 'kernel']],
  ['Inspect Kernel Slab Memory Cache', 'sudo slabtop -o', 'Kernel Management', 'Display kernel slab allocator cache usage once.', 'Safe', 'All Linux', ['slabtop', 'memory', 'kernel']],
  ['Check Kernel Panic / Oops Settings', 'sysctl kernel.panic kernel.sysrq', 'Kernel Management', 'Inspect kernel panic auto-reboot timeout and Magic SysRq key mask.', 'Safe', 'All Linux', ['panic', 'sysrq', 'kernel']],
  ['List Kernel Interrupt Counts', 'cat /proc/interrupts | head -n 25', 'Kernel Management', 'View hardware IRQ counts per CPU core for troubleshooting.', 'Safe', 'All Linux', ['irq', 'interrupts', 'hardware']],
  ['Show Available Kernel Modules on Disk', 'find /lib/modules/$(uname -r) -type f -name "*.ko*" | head -n 30', 'Kernel Management', 'Browse compiled .ko kernel modules shipped with the active kernel.', 'Safe', 'All Linux', ['ko', 'modules', 'drivers']],
  ['Check eBPF & JIT Kernel Support', 'sysctl net.core.bpf_jit_enable', 'Kernel Management', 'Verify whether eBPF JIT compilation is active in the kernel.', 'Safe', 'All Linux', ['ebpf', 'bpf', 'kernel']],
  ['Inspect Cgroups Version (v1 vs v2)', 'stat -fc %T /sys/fs/cgroup/', 'Kernel Management', 'Verify unified cgroup2fs vs legacy tmpfs cgroup v1 hierarchy.', 'Safe', 'All Linux', ['cgroups', 'containers', 'kernel']],
  ['Check Kernel Live-Patching Support', 'cat /sys/kernel/livepatch/*/enabled 2>/dev/null || echo "No active livepatches"', 'Kernel Management', 'Check if any kernel livepatches are currently applied.', 'Safe', 'All Linux', ['livepatch', 'kernel', 'security']],

  // =========================================================================
  // 38. Logs & Troubleshooting (17)
  // =========================================================================
  ['View Current Boot System Logs', 'journalctl -b', 'Logs & Troubleshooting', 'Read systemd journal logs collected since the current boot.', 'Safe', 'Systemd / Modern Linux', ['journalctl', 'boot', 'logs'], { beginnerFriendly: true, popular: true }],
  ['View Previous Boot Logs (Crash Debug)', 'journalctl -b -1', 'Logs & Troubleshooting', 'Inspect logs from the previous boot to diagnose freezes or unexpected reboots.', 'Safe', 'Systemd / Modern Linux', ['crash', 'previous-boot', 'journalctl'], { popular: true }],
  ['Follow Live System Logs', 'journalctl -f', 'Logs & Troubleshooting', 'Stream new system log entries in real time as events occur.', 'Safe', 'Systemd / Modern Linux', ['live', 'tail', 'journalctl'], { popular: true }],
  ['Show Only Errors & Critical Logs', 'journalctl -p err -b', 'Logs & Troubleshooting', 'Filter current boot logs strictly to error, critical, and alert entries.', 'Safe', 'Systemd / Modern Linux', ['errors', 'filter', 'journalctl'], { popular: true }],
  ['View Logs for a Specific Service', 'journalctl -u nginx.service -n 50 --no-pager', 'Logs & Troubleshooting', 'Inspect the last 50 log lines produced by a single systemd service.', 'Safe', 'Systemd / Modern Linux', ['service', 'logs', 'debug']],
  ['View Kernel Hardware Messages', 'dmesg -T --level=err,warn', 'Logs & Troubleshooting', 'Display human-timestamped kernel warnings and hardware errors.', 'Safe', 'All Linux', ['dmesg', 'kernel', 'errors'], { popular: true }],
  ['Check Journal Disk Space Usage', 'journalctl --disk-usage', 'Logs & Troubleshooting', 'See how much disk space systemd logs are currently occupying.', 'Safe', 'Systemd / Modern Linux', ['disk', 'journal', 'size']],
  ['View Logs Since Specific Time', 'journalctl --since "1 hour ago"', 'Logs & Troubleshooting', 'Filter systemd logs from the past hour (also accepts "today" or dates).', 'Safe', 'Systemd / Modern Linux', ['time', 'since', 'logs']],
  ['Monitor Authentication & Sudo Logs', 'sudo tail -f /var/log/auth.log', 'Logs & Troubleshooting', 'Watch SSH logins, sudo commands, and PAM authentication events live.', 'Safe', 'Ubuntu / Debian', ['auth', 'ssh', 'sudo']],
  ['Inspect APT Package History Log', 'tail -n 40 /var/log/apt/history.log', 'Logs & Troubleshooting', 'Check recently installed, upgraded, or removed APT packages.', 'Safe', 'Ubuntu / Debian', ['apt', 'history', 'packages']],
  ['Inspect Xorg Graphical Server Log', 'grep -E "\\(EE\\)|\\(WW\\)" /var/log/Xorg.0.log', 'Logs & Troubleshooting', 'Filter X11 display server logs for errors (EE) and warnings (WW).', 'Safe', 'All Linux', ['xorg', 'display', 'errors']],
  ['Read Classic System Syslog', 'tail -n 50 /var/log/syslog', 'Logs & Troubleshooting', 'Read the last 50 lines of traditional Debian/Ubuntu syslog.', 'Safe', 'Ubuntu / Debian', ['syslog', 'logs', 'tail']],
  ['Check Coredump Crash Reports', 'coredumpctl list', 'Logs & Troubleshooting', 'List recent application segmentation faults and core dumps.', 'Safe', 'Systemd / Modern Linux', ['coredump', 'crash', 'segfault']],
  ['Vacuum Old Journal Logs to 200MB', 'sudo journalctl --vacuum-size=200M', 'Logs & Troubleshooting', 'Shrink stored systemd logs safely down to 200 MB.', 'Safe', 'Systemd / Modern Linux', ['cleanup', 'vacuum', 'journal']],
  ['Verify Journal File Integrity', 'sudo journalctl --verify', 'Logs & Troubleshooting', 'Check systemd binary journal files for corruption.', 'Safe', 'Systemd / Modern Linux', ['verify', 'corruption', 'logs']],
  ['Trace System Calls of Failing Command', 'strace -f -e trace=file ls /nonexistent', 'Logs & Troubleshooting', 'Inspect exact file open calls and errors made by a command.', 'Safe', 'All Linux', ['strace', 'syscall', 'debug']],
  ['Check Kernel Ring Buffer Live', 'dmesg -wT', 'Logs & Troubleshooting', 'Stream kernel ring buffer events live with readable timestamps.', 'Safe', 'All Linux', ['dmesg', 'watch', 'live']],

  // =========================================================================
  // 39. Backup & Restore (16)
  // =========================================================================
  ['Sync Folder Incrementally with rsync', 'rsync -avh --progress ~/Documents/ /mnt/backup/Documents/', 'Backup & Restore', 'Copy only changed files while preserving permissions and timestamps.', 'Safe', 'All Linux', ['rsync', 'backup', 'sync'], { beginnerFriendly: true, popular: true }],
  ['Mirror Folder Deleting Removed Files', 'rsync -avh --delete ~/Documents/ /mnt/backup/Documents/', 'Backup & Restore', 'Make destination an exact mirror by deleting files absent from source.', 'Caution', 'All Linux', ['mirror', 'delete', 'rsync'], { riskWarning: '--delete permanently removes files in destination that do not exist in source; test with --dry-run first.' }],
  ['Dry-Run Rsync Backup Safely', 'rsync -avhn --delete ~/Documents/ /mnt/backup/Documents/', 'Backup & Restore', 'Preview every file rsync would copy or delete without writing anything.', 'Safe', 'All Linux', ['dry-run', 'preview', 'rsync'], { beginnerFriendly: true }],
  ['Create Timestamped Compressed Backup', 'tar -czf backup-$(date +%F).tar.gz ~/Projects', 'Backup & Restore', 'Archive and gzip-compress a folder with today’s ISO date in the filename.', 'Safe', 'All Linux', ['tar', 'backup', 'date'], { popular: true }],
  ['Restore Compressed Tar Backup', 'tar -xzf backup-2026-12-23.tar.gz -C /restore/path', 'Backup & Restore', 'Extract a .tar.gz backup archive into a target directory.', 'Caution', 'All Linux', ['restore', 'extract', 'tar']],
  ['Export Installed APT Package List', 'apt-mark showmanual > my-packages.txt', 'Backup & Restore', 'Save a list of explicitly installed APT packages for fresh installs.', 'Safe', 'Ubuntu / Debian', ['packages', 'export', 'apt']],
  ['Backup System Crontabs & /etc', 'sudo tar -czf etc-backup-$(date +%F).tar.gz /etc', 'Backup & Restore', 'Create a compressed backup of all system configuration files in /etc.', 'Safe', 'All Linux', ['etc', 'config', 'backup']],
  ['Create Btrfs Read-Only Snapshot', 'sudo btrfs subvolume snapshot -r /home /home/.snapshots/snap-$(date +%F)', 'Backup & Restore', 'Create an instant copy-on-write Btrfs snapshot of /home.', 'Safe', 'All Linux', ['btrfs', 'snapshot', 'cow']],
  ['Initialize Restic Encrypted Backup Repo', 'restic -r /mnt/backup/restic-repo init', 'Backup & Restore', 'Initialize a deduplicated, AES-encrypted backup repository with restic.', 'Safe', 'All Linux', ['restic', 'encrypted', 'backup']],
  ['Run Restic Incremental Snapshot', 'restic -r /mnt/backup/restic-repo backup ~/Documents', 'Backup & Restore', 'Back up a directory incrementally with deduplication and encryption.', 'Safe', 'All Linux', ['restic', 'snapshot', 'incremental']],
  ['List Restic Backup Snapshots', 'restic -r /mnt/backup/restic-repo snapshots', 'Backup & Restore', 'Show all stored restic backup snapshots with timestamps and tags.', 'Safe', 'All Linux', ['restic', 'list', 'snapshots']],
  ['Backup Partition Table Structure', 'sudo sfdisk -d /dev/sda > sda-partitions.dump', 'Backup & Restore', 'Save a disk partition layout to a tiny text file for disaster recovery.', 'Safe', 'All Linux', ['partition', 'sfdisk', 'recovery']],
  ['Dump PostgreSQL Database Safely', 'pg_dump -U postgres mydb > mydb.sql', 'Backup & Restore', 'Export a PostgreSQL database to a portable SQL file.', 'Safe', 'All Linux', ['postgres', 'database', 'dump']],
  ['Dump MySQL/MariaDB Database', 'mysqldump -u root -p mydb > mydb.sql', 'Backup & Restore', 'Export a MySQL or MariaDB database to SQL.', 'Safe', 'All Linux', ['mysql', 'mariadb', 'dump']],
  ['Create Compressed Disk Image', 'sudo dd if=/dev/sdb bs=4M status=progress | gzip -c > usb-backup.img.gz', 'Backup & Restore', 'Clone an entire USB drive or SD card into a compressed image file.', 'Caution', 'All Linux', ['clone', 'dd', 'image']],
  ['Restore Timeshift Snapshot via CLI', 'sudo timeshift --restore', 'Backup & Restore', 'Interactively restore a Linux system snapshot from terminal or live USB.', 'Advanced', 'Linux Mint', ['timeshift', 'restore', 'recovery'], { riskWarning: 'Overwrites system files with the chosen snapshot state and reboots.' }],

  // =========================================================================
  // 40. Compression & Archives (16)
  // =========================================================================
  ['Create Gzip Tar Archive (.tar.gz)', 'tar -czvf archive.tar.gz folder/', 'Compression & Archives', 'Bundle and compress a directory using gzip compression.', 'Safe', 'All Linux', ['tar', 'gzip', 'compress'], { beginnerFriendly: true, popular: true }],
  ['Extract .tar.gz Archive', 'tar -xzvf archive.tar.gz', 'Compression & Archives', 'Extract a gzip-compressed tar archive into the current directory.', 'Safe', 'All Linux', ['extract', 'untar', 'gzip'], { beginnerFriendly: true, popular: true }],
  ['Create High-Ratio XZ Tarball (.tar.xz)', 'tar -cJvf archive.tar.xz folder/', 'Compression & Archives', 'Compress a directory using LZMA2/xz for smaller file size.', 'Safe', 'All Linux', ['xz', 'tar', 'compress']],
  ['Create Fast Zstandard Tarball (.tar.zst)', 'tar --zstd -cvf archive.tar.zst folder/', 'Compression & Archives', 'Compress files rapidly with modern Zstandard compression.', 'Safe', 'All Linux', ['zstd', 'fast', 'tar']],
  ['List Contents of Tar Archive', 'tar -tvf archive.tar.gz', 'Compression & Archives', 'Preview files and permissions inside a tarball without extracting.', 'Safe', 'All Linux', ['list', 'preview', 'tar'], { beginnerFriendly: true }],
  ['Extract Tar Archive to Specific Folder', 'tar -xf archive.tar.gz -C /tmp/output', 'Compression & Archives', 'Unpack any tar archive (.gz, .xz, .bz2, .zst) into a target folder.', 'Safe', 'All Linux', ['extract', 'target', 'tar']],
  ['Create a ZIP Archive Recursively', 'zip -r archive.zip folder/', 'Compression & Archives', 'Compress a folder and all nested files into a standard .zip file.', 'Safe', 'All Linux', ['zip', 'compress', 'windows'], { beginnerFriendly: true, popular: true }],
  ['Extract a ZIP Archive', 'unzip archive.zip -d output_dir/', 'Compression & Archives', 'Unzip a .zip file cleanly into a dedicated output directory.', 'Safe', 'All Linux', ['unzip', 'extract', 'zip'], { beginnerFriendly: true, popular: true }],
  ['Preview Files Inside a ZIP', 'unzip -l archive.zip', 'Compression & Archives', 'List files and compressed sizes inside a .zip archive without extracting.', 'Safe', 'All Linux', ['zip', 'list', 'preview']],
  ['Create Password-Protected 7z Archive', '7z a -p -mhe=on secret.7z folder/', 'Compression & Archives', 'Create an encrypted 7-Zip archive with encrypted filenames.', 'Safe', 'All Linux', ['7z', 'encrypt', 'archive']],
  ['Extract a 7-Zip (.7z) Archive', '7z x archive.7z', 'Compression & Archives', 'Extract a .7z archive preserving full directory paths.', 'Safe', 'All Linux', ['7z', 'extract', 'archive']],
  ['Compress File with Zstandard', 'zstd -T0 large.log', 'Compression & Archives', 'Compress a large file across all CPU cores using zstd.', 'Safe', 'All Linux', ['zstd', 'multithread', 'compress']],
  ['View Compressed .gz Log Without Extracting', 'zcat app.log.gz | head -n 30', 'Compression & Archives', 'Read gzipped text or log files directly in terminal.', 'Safe', 'All Linux', ['zcat', 'gzip', 'logs']],
  ['Search Inside Compressed Gzip Files', 'zgrep "ERROR" /var/log/syslog.*.gz', 'Compression & Archives', 'Run grep directly across rotated .gz log files.', 'Safe', 'All Linux', ['zgrep', 'logs', 'search']],
  ['Compress Using Parallel Gzip (pigz)', 'tar -I pigz -cf fast.tar.gz big_folder/', 'Compression & Archives', 'Use multi-core pigz compression for dramatically faster tarballs.', 'Safe', 'All Linux', ['pigz', 'parallel', 'fast']],
  ['Test Archive Integrity', 'gzip -t archive.tar.gz', 'Compression & Archives', 'Verify a compressed gzip file is not corrupted.', 'Safe', 'All Linux', ['verify', 'integrity', 'gzip']],

  // =========================================================================
  // 41. Search & Find (18)
  // =========================================================================
  ['Find Files by Name (Case-Insensitive)', 'find . -iname "*.conf"', 'Search & Find', 'Recursively search for files matching a pattern ignoring case.', 'Safe', 'All Linux', ['find', 'name', 'files'], { beginnerFriendly: true, popular: true }],
  ['Find Files Larger Than 100MB', 'find / -type f -size +100M 2>/dev/null', 'Search & Find', 'Locate huge files consuming disk space across the filesystem.', 'Safe', 'All Linux', ['large-files', 'disk', 'find'], { popular: true }],
  ['Find Files Modified in Last 24 Hours', 'find . -type f -mtime -1', 'Search & Find', 'List files modified within the last day.', 'Safe', 'All Linux', ['recent', 'mtime', 'find']],
  ['Find Empty Files and Directories', 'find . -empty', 'Search & Find', 'Locate zero-byte files and empty folders.', 'Safe', 'All Linux', ['empty', 'cleanup', 'find']],
  ['Search Text Recursively with grep', 'grep -rn "TODO" src/', 'Search & Find', 'Search recursively for text inside files and print line numbers.', 'Safe', 'All Linux', ['grep', 'search', 'code'], { beginnerFriendly: true, popular: true }],
  ['Case-Insensitive Grep Search', 'grep -rni "error" /var/log/', 'Search & Find', 'Search text ignoring uppercase/lowercase differences with line numbers.', 'Safe', 'All Linux', ['grep', 'case-insensitive', 'logs'], { beginnerFriendly: true }],
  ['Search with Ripgrep (rg)', 'rg "useEffect" src/', 'Search & Find', 'Blazing-fast recursive code search respecting .gitignore automatically.', 'Safe', 'All Linux', ['ripgrep', 'rg', 'fast'], { popular: true }],
  ['Find Files Fast with fd', 'fd -e tsx App', 'Search & Find', 'Modern, fast alternative to find with intuitive syntax and color output.', 'Safe', 'All Linux', ['fd', 'files', 'fast']],
  ['Instant Indexed File Search (locate)', 'locate nginx.conf', 'Search & Find', 'Find file paths across the entire system instantly via mlocate/plocate index.', 'Safe', 'All Linux', ['locate', 'plocate', 'instant'], { beginnerFriendly: true }],
  ['Update Locate Database', 'sudo updatedb', 'Search & Find', 'Refresh the system filename index used by locate.', 'Safe', 'All Linux', ['updatedb', 'index', 'locate']],
  ['Find Files and Run Command on Each', 'find . -name "*.log" -exec gzip {} +', 'Search & Find', 'Pass matched files safely to another command using -exec.', 'Caution', 'All Linux', ['exec', 'batch', 'find']],
  ['Delete Temporary Files Older Than 7 Days', 'find /tmp/mycache -type f -mtime +7 -delete', 'Search & Find', 'Clean old files from a specific directory using find -delete.', 'Caution', 'All Linux', ['cleanup', 'delete', 'mtime'], { riskWarning: 'Test without -delete first to verify the exact file list!' }],
  ['List Only Files Containing Pattern', 'grep -rl "localhost" ./config', 'Search & Find', 'Print only filenames that match a search pattern without printing lines.', 'Safe', 'All Linux', ['filenames', 'grep', 'match']],
  ['Show Context Lines Around Match', 'grep -n -C 3 "Exception" app.log', 'Search & Find', 'Display 3 lines before and 3 lines after every matching line.', 'Safe', 'All Linux', ['context', 'debug', 'grep']],
  ['Search Multiple Patterns with Extended Regex', 'grep -E "WARN|ERROR|FATAL" app.log', 'Search & Find', 'Match any of several regex patterns in a single pass.', 'Safe', 'All Linux', ['regex', 'or', 'grep']],
  ['Invert Grep Match (Exclude Lines)', 'grep -v "^#" /etc/ssh/sshd_config | grep -v "^$"', 'Search & Find', 'Display active config lines while hiding comments and blank lines.', 'Safe', 'All Linux', ['exclude', 'config', 'clean'], { popular: true }],
  ['Find Symbolic Links Only', 'find /usr/local -type l -ls', 'Search & Find', 'List all symbolic links and where they point.', 'Safe', 'All Linux', ['symlinks', 'find', 'links']],
  ['Interactive Fuzzy File Finder (fzf)', 'fzf', 'Search & Find', 'Fuzzy-search filenames interactively in the terminal with instant preview.', 'Safe', 'All Linux', ['fzf', 'fuzzy', 'interactive'], { popular: true }],

  // =========================================================================
  // 42. Text Processing (18)
  // =========================================================================
  ['Replace Text Inline with sed', 'sed -i "s/old_url/new_url/g" config.txt', 'Text Processing', 'Find and replace all occurrences of text inside a file in-place.', 'Caution', 'All Linux', ['sed', 'replace', 'inline'], { popular: true }],
  ['Print Specific Columns with awk', 'awk "{print $1, $4}" access.log', 'Text Processing', 'Extract whitespace-delimited columns from text or log files.', 'Safe', 'All Linux', ['awk', 'columns', 'parse'], { popular: true }],
  ['Sum a Numeric Column with awk', 'awk "{sum += $1} END {print sum}" numbers.txt', 'Text Processing', 'Calculate the total sum of numbers in column 1.', 'Safe', 'All Linux', ['awk', 'sum', 'math']],
  ['Sort Lines & Remove Duplicates', 'sort -u items.txt', 'Text Processing', 'Alphabetically sort lines and keep only unique entries.', 'Safe', 'All Linux', ['sort', 'unique', 'clean'], { beginnerFriendly: true }],
  ['Count Frequency of Unique Lines', 'sort access.log | uniq -c | sort -nr | head -n 10', 'Text Processing', 'Count occurrences of identical lines and rank the top 10.', 'Safe', 'All Linux', ['uniq', 'frequency', 'count'], { popular: true }],
  ['Extract CSV Fields with cut', 'cut -d"," -f1,3 users.csv', 'Text Processing', 'Split lines by comma delimiter and print columns 1 and 3.', 'Safe', 'All Linux', ['cut', 'csv', 'columns'], { beginnerFriendly: true }],
  ['Pretty-Print & Query JSON with jq', 'cat data.json | jq ".users[].email"', 'Text Processing', 'Format JSON with colors and extract nested fields cleanly.', 'Safe', 'All Linux', ['jq', 'json', 'api'], { popular: true }],
  ['Convert Lowercase to Uppercase', 'tr "[:lower:]" "[:upper:]" < input.txt', 'Text Processing', 'Translate characters using tr stream filter.', 'Safe', 'All Linux', ['tr', 'uppercase', 'transform']],
  ['Remove Trailing Spaces & Windows CRLF', 'sed -i "s/\\r$//" script.sh', 'Text Processing', 'Convert Windows CRLF line endings to Unix LF cleanly.', 'Safe', 'All Linux', ['crlf', 'dos2unix', 'sed']],
  ['Number Every Line in File', 'nl -ba file.txt', 'Text Processing', 'Print file contents with line numbers on every line.', 'Safe', 'All Linux', ['line-numbers', 'nl', 'view']],
  ['Merge Files Side by Side', 'paste file1.txt file2.txt', 'Text Processing', 'Combine corresponding lines of two files into tab-separated columns.', 'Safe', 'All Linux', ['paste', 'columns', 'merge']],
  ['Join Two Sorted Files by Key', 'join -t"," users.csv roles.csv', 'Text Processing', 'Perform a SQL-style inner join on a common first column.', 'Safe', 'All Linux', ['join', 'csv', 'merge']],
  ['Print Lines Matching Range in sed', 'sed -n "10,25p" large.log', 'Text Processing', 'Extract only lines 10 through 25 from a large file.', 'Safe', 'All Linux', ['sed', 'slice', 'lines']],
  ['Wrap Long Lines to 80 Columns', 'fold -s -w 80 README.txt', 'Text Processing', 'Wrap long text lines cleanly at word boundaries.', 'Safe', 'All Linux', ['wrap', 'format', 'fold']],
  ['Format Text into Aligned Columns', 'column -t -s"," data.csv', 'Text Processing', 'Align delimited CSV or tabular output into crisp terminal columns.', 'Safe', 'All Linux', ['table', 'column', 'csv'], { popular: true }],
  ['Reverse Line Order of File', 'tac app.log | head -n 20', 'Text Processing', 'Print file lines in reverse order (bottom-up), opposite of cat.', 'Safe', 'All Linux', ['tac', 'reverse', 'logs']],
  ['Compare Sorted Files (comm)', 'comm -23 file1.txt file2.txt', 'Text Processing', 'Show lines unique to file1 that do not appear in file2.', 'Safe', 'All Linux', ['diff', 'comm', 'unique']],
  ['Process Input with xargs', 'cat urls.txt | xargs -n 1 -P 4 curl -sO', 'Text Processing', 'Convert stdin lines into parallel command arguments.', 'Safe', 'All Linux', ['xargs', 'parallel', 'pipe']],

  // =========================================================================
  // 43. Terminal Customization (16)
  // =========================================================================
  ['Create a Permanent Shell Alias', 'echo "alias ll=\'ls -lah\'" >> ~/.bashrc && source ~/.bashrc', 'Terminal Customization', 'Define a custom shortcut command in ~/.bashrc and reload it.', 'Safe', 'All Linux', ['alias', 'bashrc', 'shortcut'], { beginnerFriendly: true, popular: true }],
  ['Reload Bash Configuration', 'source ~/.bashrc', 'Terminal Customization', 'Apply edits made to ~/.bashrc in the current terminal without reopening.', 'Safe', 'All Linux', ['reload', 'bashrc', 'source'], { beginnerFriendly: true }],
  ['List All Active Aliases', 'alias', 'Terminal Customization', 'Print all command aliases defined in your current shell session.', 'Safe', 'All Linux', ['alias', 'list', 'shell'], { beginnerFriendly: true }],
  ['Start Persistent Tmux Session', 'tmux new -s work', 'Terminal Customization', 'Launch a named tmux terminal multiplexer session that survives disconnects.', 'Safe', 'All Linux', ['tmux', 'multiplexer', 'session'], { popular: true }],
  ['Attach to Existing Tmux Session', 'tmux attach -t work', 'Terminal Customization', 'Reconnect to a previously detached tmux workspace.', 'Safe', 'All Linux', ['tmux', 'attach', 'resume']],
  ['List Active Tmux Sessions', 'tmux ls', 'Terminal Customization', 'Show all running tmux sessions and attached status.', 'Safe', 'All Linux', ['tmux', 'list', 'sessions']],
  ['Increase Bash History Size', 'export HISTSIZE=10000 HISTFILESIZE=20000', 'Terminal Customization', 'Store more commands in memory and ~/.bash_history.', 'Safe', 'All Linux', ['history', 'bashrc', 'config']],
  ['Add Timestamps to Bash History', 'export HISTTIMEFORMAT="%F %T "', 'Terminal Customization', 'Record date and time alongside every entry in history output.', 'Safe', 'All Linux', ['history', 'timestamps', 'audit']],
  ['Test 256-Color Terminal Support', 'tput colors', 'Terminal Customization', 'Print how many colors your terminal emulator advertises (e.g. 256).', 'Safe', 'All Linux', ['colors', 'tput', 'term']],
  ['Check Current Terminal Type', 'echo $TERM', 'Terminal Customization', 'Display the active terminfo capability string (e.g. xterm-256color).', 'Safe', 'All Linux', ['term', 'terminfo', 'shell']],
  ['Reset Garbled Terminal Display', 'reset', 'Terminal Customization', 'Reinitialize terminal state after printing binary data accidentally.', 'Safe', 'All Linux', ['reset', 'fix', 'garbled'], { beginnerFriendly: true }],
  ['Enable Starship Cross-Shell Prompt', 'eval "$(starship init bash)"', 'Terminal Customization', 'Initialize a minimal, fast git-aware prompt in Bash.', 'Safe', 'All Linux', ['starship', 'prompt', 'bash']],
  ['Ignore Duplicate History Entries', 'export HISTCONTROL=ignoreboth:erasedups', 'Terminal Customization', 'Prevent repeated commands and leading-space commands from cluttering history.', 'Safe', 'All Linux', ['history', 'clean', 'bashrc']],
  ['Show Current Keybindings in Bash', 'bind -P | head -n 30', 'Terminal Customization', 'Inspect Readline keyboard shortcuts active in your shell.', 'Safe', 'All Linux', ['readline', 'shortcuts', 'bind']],
  ['Test Nerd Font / Unicode Glyph Rendering', 'printf "\\ue0b0 \\uf17c \\uf09b\\n"', 'Terminal Customization', 'Verify whether your terminal font supports Powerline and Linux glyphs.', 'Safe', 'All Linux', ['fonts', 'icons', 'unicode']],
  ['Remove an Active Alias Temporarily', 'unalias ll', 'Terminal Customization', 'Remove a shortcut alias in the current shell session.', 'Safe', 'All Linux', ['unalias', 'alias', 'shell']],

  // =========================================================================
  // 44. Bash Scripting (17)
  // =========================================================================
  ['Enable Strict Error Checking in Scripts', 'set -euo pipefail', 'Bash Scripting', 'Exit immediately on errors, unset variables, or failed pipeline commands.', 'Safe', 'All Linux', ['strict', 'pipefail', 'best-practice'], { popular: true }],
  ['Check Bash Script Syntax Without Running', 'bash -n script.sh', 'Bash Scripting', 'Parse a shell script for syntax errors without executing any lines.', 'Safe', 'All Linux', ['syntax', 'lint', 'dry-run'], { beginnerFriendly: true }],
  ['Trace Script Execution Step-by-Step', 'bash -x script.sh', 'Bash Scripting', 'Print every expanded command before execution for easy debugging.', 'Safe', 'All Linux', ['debug', 'trace', 'bash'], { popular: true }],
  ['Lint Shell Scripts with ShellCheck', 'shellcheck script.sh', 'Bash Scripting', 'Static analysis tool that catches quoting bugs, bashisms, and pitfalls.', 'Safe', 'All Linux', ['shellcheck', 'lint', 'quality'], { popular: true }],
  ['Loop Over Files Safely', 'for f in *.txt; do echo "Processing $f"; done', 'Bash Scripting', 'Iterate cleanly over matching files with proper variable quoting.', 'Safe', 'All Linux', ['loop', 'for', 'files'], { beginnerFriendly: true }],
  ['Read File Line by Line Safely', 'while IFS= read -r line; do echo "$line"; done < file.txt', 'Bash Scripting', 'Read lines preserving whitespace and backslashes without word splitting.', 'Safe', 'All Linux', ['while', 'read', 'lines']],
  ['Check If File Exists in Conditional', '[ -f "/etc/hosts" ] && echo "Exists"', 'Bash Scripting', 'Test whether a regular file exists before acting on it.', 'Safe', 'All Linux', ['if', 'test', 'file'], { beginnerFriendly: true }],
  ['Check If Directory Exists', '[ -d "$HOME/Projects" ] || mkdir -p "$HOME/Projects"', 'Bash Scripting', 'Create a folder only if it does not already exist.', 'Safe', 'All Linux', ['directory', 'test', 'mkdir']],
  ['Provide Default Value for Empty Variable', 'PORT=${PORT:-3000}', 'Bash Scripting', 'Fallback to 3000 if PORT is unset or empty.', 'Safe', 'All Linux', ['parameter', 'default', 'variable']],
  ['Clean Up Temp Files on Exit (trap)', 'trap "rm -f /tmp/my.lock" EXIT', 'Bash Scripting', 'Ensure cleanup runs reliably whether script succeeds, fails, or is Ctrl+C’d.', 'Safe', 'All Linux', ['trap', 'cleanup', 'signals']],
  ['Create Multi-Line File with Heredoc', 'cat << "EOF" > config.ini\nport=8080\nEOF', 'Bash Scripting', 'Write formatted multi-line blocks cleanly inside a script.', 'Safe', 'All Linux', ['heredoc', 'eof', 'cat']],
  ['Prompt User with Yes/No Confirmation', 'read -rp "Continue? [y/N]: " ans && [[ "$ans" =~ ^[Yy]$ ]]', 'Bash Scripting', 'Ask for explicit confirmation inside an interactive script.', 'Safe', 'All Linux', ['prompt', 'read', 'confirm']],
  ['Check Script Exit Status Code', 'echo $?', 'Bash Scripting', 'Print exit code of the last command (0 = success, non-zero = error).', 'Safe', 'All Linux', ['exit-code', 'status', 'debug'], { beginnerFriendly: true }],
  ['Verify Script Runs Inside Its Own Directory', 'SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"', 'Bash Scripting', 'Resolve the directory containing the currently executing script.', 'Safe', 'All Linux', ['dirname', 'bash_source', 'path']],
  ['Schedule Parallel Subshells & Wait', 'cmd1 & cmd2 & wait', 'Bash Scripting', 'Run independent tasks concurrently and wait for both to finish.', 'Safe', 'All Linux', ['parallel', 'wait', 'subshell']],
  ['Validate Required Command Availability', 'command -v jq >/dev/null || { echo "jq required"; exit 1; }', 'Bash Scripting', 'Check that a dependency exists in PATH before continuing.', 'Safe', 'All Linux', ['dependency', 'check', 'portable']],
  ['Parse Script Arguments with getopts', 'while getopts "vh" opt; do case $opt in v) verbose=1;; esac; done', 'Bash Scripting', 'Parse standard short CLI flags cleanly in Bash scripts.', 'Safe', 'All Linux', ['getopts', 'flags', 'cli']],

  // =========================================================================
  // 45. Git Commands (18)
  // =========================================================================
  ['Check Repository Working Tree Status', 'git status', 'Git Commands', 'See modified, staged, and untracked files plus current branch.', 'Safe', 'All Linux', ['git', 'status', 'changes'], { beginnerFriendly: true, popular: true }],
  ['Clone Remote Repository', 'git clone https://github.com/user/repo.git', 'Git Commands', 'Download a remote Git repository into a new local folder.', 'Safe', 'All Linux', ['clone', 'download', 'git'], { beginnerFriendly: true, popular: true }],
  ['Stage All Modified Files', 'git add .', 'Git Commands', 'Add all modified and new files in the current directory to staging.', 'Safe', 'All Linux', ['stage', 'add', 'git'], { beginnerFriendly: true, popular: true }],
  ['Commit Staged Changes', 'git commit -m "Add search filter"', 'Git Commands', 'Record staged snapshot permanently in repository history.', 'Safe', 'All Linux', ['commit', 'snapshot', 'git'], { beginnerFriendly: true, popular: true }],
  ['Show Compact One-Line Commit Log', 'git log --oneline --graph --decorate -n 20', 'Git Commands', 'Visualize recent commit history and branch pointers cleanly.', 'Safe', 'All Linux', ['log', 'history', 'graph'], { popular: true }],
  ['Create & Switch to New Branch', 'git switch -c feat/dark-mode', 'Git Commands', 'Create a new feature branch and switch to it immediately.', 'Safe', 'All Linux', ['branch', 'switch', 'create'], { beginnerFriendly: true }],
  ['Pull Latest Remote Changes', 'git pull --rebase', 'Git Commands', 'Fetch remote commits and replay local unpushed commits cleanly on top.', 'Caution', 'All Linux', ['pull', 'sync', 'rebase']],
  ['Push Branch to Remote Origin', 'git push -u origin main', 'Git Commands', 'Upload local commits and set upstream tracking branch.', 'Caution', 'All Linux', ['push', 'origin', 'upload'], { beginnerFriendly: true }],
  ['Inspect Unstaged Diffs', 'git diff', 'Git Commands', 'View line-by-line unstaged modifications before staging or committing.', 'Safe', 'All Linux', ['diff', 'review', 'changes'], { beginnerFriendly: true }],
  ['Temporarily Stash Working Changes', 'git stash push -m "wip"', 'Git Commands', 'Shelve uncommitted edits cleanly so you can switch branches.', 'Safe', 'All Linux', ['stash', 'wip', 'save']],
  ['Restore Most Recent Stash', 'git stash pop', 'Git Commands', 'Re-apply shelved changes and remove them from the stash stack.', 'Safe', 'All Linux', ['stash', 'pop', 'restore']],
  ['Discard Changes in Single File', 'git restore app.ts', 'Git Commands', 'Revert uncommitted changes in a specific file back to HEAD.', 'Caution', 'All Linux', ['restore', 'discard', 'revert'], { riskWarning: 'Uncommitted edits in that file are permanently lost.' }],
  ['Undo Last Commit Keeping Files Staged', 'git reset --soft HEAD~1', 'Git Commands', 'Undo the most recent commit while keeping all changes ready to recommit.', 'Caution', 'All Linux', ['undo', 'reset', 'soft']],
  ['Hard Reset Branch to Remote State', 'git reset --hard origin/main', 'Git Commands', 'Discard all local commits and uncommitted changes to match remote.', 'Advanced', 'All Linux', ['reset', 'hard', 'discard'], { riskWarning: 'DESTRUCTIVE: Permanently erases all local uncommitted edits and unpushed commits.' }],
  ['Amend Last Commit Message or Files', 'git commit --amend --no-edit', 'Git Commands', 'Fold newly staged edits into the previous unpushed commit.', 'Caution', 'All Linux', ['amend', 'fixup', 'commit']],
  ['Show Who Modified Each Line (Blame)', 'git blame -L 1,30 src/App.tsx', 'Git Commands', 'Inspect commit hash and author for specific lines in a file.', 'Safe', 'All Linux', ['blame', 'history', 'author']],
  ['Clean Untracked Files Dry-Run', 'git clean -fdn', 'Git Commands', 'Preview untracked files and folders that would be removed.', 'Safe', 'All Linux', ['clean', 'preview', 'untracked']],
  ['Configure Global Git Identity', 'git config --global user.name "Your Name" && git config --global user.email "you@example.com"', 'Git Commands', 'Set your author name and email for commits across all local repos.', 'Safe', 'All Linux', ['config', 'setup', 'identity'], { beginnerFriendly: true }],
];
