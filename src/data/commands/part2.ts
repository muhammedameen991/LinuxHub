import type { CompactCommand } from '../../types/command';

export const COMMANDS_PART_2: CompactCommand[] = [
  // =========================================================================
  // 16. VPN Commands (16)
  // =========================================================================
  ['Show WireGuard Tunnel Status', 'sudo wg show', 'VPN Commands', 'Display active WireGuard interfaces, peers, endpoints, and transfer stats.', 'Safe', 'All Linux', ['wireguard', 'vpn', 'status'], { popular: true }],
  ['Bring Up WireGuard Tunnel', 'sudo wg-quick up wg0', 'VPN Commands', 'Activate a WireGuard interface defined in /etc/wireguard/wg0.conf.', 'Caution', 'All Linux', ['wireguard', 'connect', 'sudo'], { popular: true }],
  ['Bring Down WireGuard Tunnel', 'sudo wg-quick down wg0', 'VPN Commands', 'Disconnect and tear down a WireGuard VPN interface.', 'Caution', 'All Linux', ['wireguard', 'disconnect', 'sudo']],
  ['Generate WireGuard Keypair', 'wg genkey | tee privatekey | wg pubkey > publickey', 'VPN Commands', 'Create a private and public key pair for WireGuard peers.', 'Safe', 'All Linux', ['keygen', 'wireguard', 'crypto']],
  ['Connect Saved NetworkManager VPN', 'nmcli connection up "MyVPN"', 'VPN Commands', 'Start a configured OpenVPN or WireGuard profile via NetworkManager.', 'Safe', 'All Linux', ['nmcli', 'connect', 'vpn']],
  ['Disconnect NetworkManager VPN', 'nmcli connection down "MyVPN"', 'VPN Commands', 'Stop an active NetworkManager VPN connection.', 'Safe', 'All Linux', ['nmcli', 'disconnect', 'vpn']],
  ['Import OpenVPN Profile into NetworkManager', 'nmcli connection import type openvpn file client.ovpn', 'VPN Commands', 'Import an .ovpn configuration file directly into desktop networking.', 'Safe', 'All Linux', ['openvpn', 'import', 'ovpn']],
  ['Run OpenVPN Client in Terminal', 'sudo openvpn --config client.ovpn', 'VPN Commands', 'Connect directly using an OpenVPN configuration file.', 'Caution', 'All Linux', ['openvpn', 'tunnel', 'sudo']],
  ['List Active VPN Connections', 'nmcli connection show --active | grep vpn', 'VPN Commands', 'Check which VPN tunnels are currently active.', 'Safe', 'All Linux', ['active', 'vpn', 'check']],
  ['Check Tailscale VPN Status', 'tailscale status', 'VPN Commands', 'Show Tailscale mesh nodes, IPs, and connection relay status.', 'Safe', 'All Linux', ['tailscale', 'mesh', 'vpn']],
  ['Connect Tailscale Node', 'sudo tailscale up', 'VPN Commands', 'Authenticate and join your Tailscale mesh network.', 'Caution', 'All Linux', ['tailscale', 'connect', 'sudo']],
  ['Disconnect Tailscale Node', 'sudo tailscale down', 'VPN Commands', 'Temporarily disconnect from the Tailscale network.', 'Caution', 'All Linux', ['tailscale', 'disconnect', 'sudo']],
  ['Test VPN IP Leak via Routing', 'ip route get 1.1.1.1', 'VPN Commands', 'Verify which interface (e.g. tun0 or wg0) routes internet traffic.', 'Safe', 'All Linux', ['route', 'leak-check', 'vpn']],
  ['Enable WireGuard at System Boot', 'sudo systemctl enable --now wg-quick@wg0', 'VPN Commands', 'Start a WireGuard tunnel automatically on boot.', 'Caution', 'Systemd / Modern Linux', ['systemd', 'autostart', 'wireguard']],
  ['Check ProtonVPN / OpenVPN Log', 'journalctl -u openvpn-client@client -n 50', 'VPN Commands', 'Inspect recent logs for a systemd-managed OpenVPN client.', 'Safe', 'Systemd / Modern Linux', ['logs', 'openvpn', 'debug']],
  ['Generate WireGuard Preshared Key', 'wg genpsk', 'VPN Commands', 'Create an additional symmetric preshared key for post-quantum hardening.', 'Safe', 'All Linux', ['psk', 'wireguard', 'security']],

  // =========================================================================
  // 17. IP Address Commands (16)
  // =========================================================================
  ['Show All IP Addresses', 'ip -brief addr', 'IP Address Commands', 'Display concise one-line summaries of interfaces and IP addresses.', 'Safe', 'All Linux', ['ip', 'brief', 'clean'], { beginnerFriendly: true, popular: true }],
  ['Show IPv4 Addresses Only', 'ip -4 addr', 'IP Address Commands', 'List only IPv4 interface addresses without IPv6 clutter.', 'Safe', 'All Linux', ['ipv4', 'addr', 'filter'], { beginnerFriendly: true }],
  ['Show IPv6 Addresses Only', 'ip -6 addr', 'IP Address Commands', 'List only IPv6 addresses assigned to local interfaces.', 'Safe', 'All Linux', ['ipv6', 'addr', 'filter']],
  ['Print Local Host IP Addresses', 'hostname -I', 'IP Address Commands', 'Print all non-loopback IP addresses assigned to this host.', 'Safe', 'All Linux', ['lan', 'local-ip', 'hostname'], { beginnerFriendly: true, popular: true }],
  ['Check Public IP Address (IPv4)', 'curl -4 ifconfig.me', 'IP Address Commands', 'Query your public-facing IPv4 address over HTTPS/HTTP.', 'Safe', 'All Linux', ['public-ip', 'wan', 'curl'], { beginnerFriendly: true, popular: true }],
  ['Check Public IP via Cloudflare', 'dig +short txt ch whoami.cloudflare @1.1.1.1', 'IP Address Commands', 'Discover your public IP cleanly via DNS without HTTP.', 'Safe', 'All Linux', ['public-ip', 'dns', 'cloudflare']],
  ['Assign Temporary Static IP', 'sudo ip addr add 192.168.1.50/24 dev eth0', 'IP Address Commands', 'Add a temporary IPv4 address to an interface until reboot.', 'Caution', 'All Linux', ['static-ip', 'assign', 'sudo']],
  ['Remove IP Address from Interface', 'sudo ip addr del 192.168.1.50/24 dev eth0', 'IP Address Commands', 'Remove a specific IPv4 address from a network interface.', 'Caution', 'All Linux', ['remove', 'ip', 'sudo']],
  ['Check Default Gateway IP', 'ip route show default', 'IP Address Commands', 'Display the default router IP address and exit interface.', 'Safe', 'All Linux', ['gateway', 'router', 'default'], { beginnerFriendly: true }],
  ['Calculate Subnet Range (ipcalc)', 'ipcalc 192.168.1.0/24', 'IP Address Commands', 'Display network, broadcast, netmask, and usable host range for CIDR.', 'Safe', 'All Linux', ['cidr', 'subnet', 'netmask']],
  ['Show Colorized IP Output', 'ip -c addr', 'IP Address Commands', 'Print ip addr output with syntax coloring for faster reading.', 'Safe', 'All Linux', ['color', 'ip', 'readable'], { beginnerFriendly: true }],
  ['Flush All IPs on an Interface', 'sudo ip addr flush dev eth0', 'IP Address Commands', 'Remove all configured IP addresses from an interface.', 'Advanced', 'All Linux', ['flush', 'reset', 'sudo'], { riskWarning: 'Drops all active network connections on the specified interface.' }],
  ['Add Default Gateway Route', 'sudo ip route add default via 192.168.1.1', 'IP Address Commands', 'Set the default gateway IP manually for outbound traffic.', 'Caution', 'All Linux', ['gateway', 'route', 'sudo']],
  ['Check Which IP Routes to Destination', 'ip route get 8.8.8.8', 'IP Address Commands', 'Show the exact source IP, gateway, and interface used for a target IP.', 'Safe', 'All Linux', ['routing', 'debug', 'source-ip']],
  ['Assign Static IP via NetworkManager', 'nmcli con mod "Wired connection 1" ipv4.addresses 192.168.1.50/24 ipv4.method manual', 'IP Address Commands', 'Configure a persistent static IPv4 address on a NetworkManager profile.', 'Caution', 'All Linux', ['static-ip', 'nmcli', 'persistent']],
  ['Switch Interface Back to DHCP', 'nmcli con mod "Wired connection 1" ipv4.method auto && nmcli con up "Wired connection 1"', 'IP Address Commands', 'Restore automatic DHCP IP assignment on a NetworkManager profile.', 'Caution', 'All Linux', ['dhcp', 'nmcli', 'auto']],

  // =========================================================================
  // 18. DNS Commands (16)
  // =========================================================================
  ['Lookup Domain IP Address', 'dig +short example.com', 'DNS Commands', 'Resolve the IP address of a domain concisely using dig.', 'Safe', 'All Linux', ['dns', 'lookup', 'dig'], { beginnerFriendly: true, popular: true }],
  ['Full DNS Query Details', 'dig example.com', 'DNS Commands', 'Inspect full DNS answer, authority, TTL, and query time.', 'Safe', 'All Linux', ['dns', 'ttl', 'dig']],
  ['Query Specific DNS Server', 'dig @1.1.1.1 example.com', 'DNS Commands', 'Test DNS resolution directly against a specific resolver such as 1.1.1.1.', 'Safe', 'All Linux', ['resolver', 'cloudflare', 'dig']],
  ['Query MX Mail Records', 'dig +short MX example.com', 'DNS Commands', 'List mail exchange servers configured for a domain.', 'Safe', 'All Linux', ['mx', 'email', 'dns']],
  ['Query TXT Records', 'dig +short TXT example.com', 'DNS Commands', 'Inspect SPF, DKIM, and verification TXT records for a domain.', 'Safe', 'All Linux', ['txt', 'spf', 'dns']],
  ['Reverse DNS Lookup', 'dig -x 8.8.8.8 +short', 'DNS Commands', 'Look up the PTR hostname associated with an IP address.', 'Safe', 'All Linux', ['ptr', 'reverse', 'dns']],
  ['Simple Hostname Lookup', 'host example.com', 'DNS Commands', 'Perform a quick forward or reverse DNS lookup.', 'Safe', 'All Linux', ['host', 'lookup', 'dns'], { beginnerFriendly: true }],
  ['Interactive or Quick nslookup', 'nslookup example.com', 'DNS Commands', 'Query DNS A/AAAA records using the classic nslookup tool.', 'Safe', 'All Linux', ['nslookup', 'dns', 'query'], { beginnerFriendly: true }],
  ['Check Active DNS Servers (systemd-resolved)', 'resolvectl status', 'DNS Commands', 'Show configured DNS servers, DNSSEC, and per-interface domains.', 'Safe', 'Systemd / Modern Linux', ['resolved', 'dns', 'status'], { popular: true }],
  ['Flush Local DNS Cache', 'sudo resolvectl flush-caches', 'DNS Commands', 'Clear cached DNS entries in systemd-resolved immediately.', 'Safe', 'Systemd / Modern Linux', ['flush', 'cache', 'dns'], { popular: true }],
  ['Test System NSS Resolution Order', 'getent hosts example.com', 'DNS Commands', 'Resolve a name using /etc/hosts and system DNS just like normal apps.', 'Safe', 'All Linux', ['getent', 'hosts', 'nss']],
  ['Trace Full DNS Delegation Path', 'dig +trace example.com', 'DNS Commands', 'Follow DNS resolution step-by-step from root servers to authoritative NS.', 'Safe', 'All Linux', ['trace', 'root', 'dns']],
  ['Inspect /etc/resolv.conf', 'cat /etc/resolv.conf', 'DNS Commands', 'View the active nameserver stub or static DNS configuration.', 'Safe', 'All Linux', ['resolv.conf', 'nameserver', 'dns']],
  ['Check DNS Cache Statistics', 'resolvectl statistics', 'DNS Commands', 'View cache hits, misses, and total DNS queries handled locally.', 'Safe', 'Systemd / Modern Linux', ['stats', 'cache', 'resolved']],
  ['Query Authoritative Nameservers', 'dig +short NS example.com', 'DNS Commands', 'Display the authoritative nameserver domains for a zone.', 'Safe', 'All Linux', ['ns', 'nameserver', 'dns']],
  ['Inspect WHOIS Domain Registration', 'whois example.com', 'DNS Commands', 'Display registrar, nameservers, and registration dates for a domain.', 'Safe', 'All Linux', ['whois', 'registrar', 'domain']],

  // =========================================================================
  // 19. Firewall (UFW) (16)
  // =========================================================================
  ['Check Firewall Status & Rules', 'sudo ufw status verbose', 'Firewall (UFW)', 'Display whether UFW is active, default policies, and open ports.', 'Safe', 'Ubuntu / Debian', ['ufw', 'status', 'firewall'], { beginnerFriendly: true, popular: true }],
  ['List UFW Rules with Numbers', 'sudo ufw status numbered', 'Firewall (UFW)', 'Show active firewall rules with index numbers for easy deletion.', 'Safe', 'Ubuntu / Debian', ['ufw', 'numbered', 'rules'], { popular: true }],
  ['Enable UFW Firewall', 'sudo ufw enable', 'Firewall (UFW)', 'Activate the UFW firewall and enable it to start on boot.', 'Caution', 'Ubuntu / Debian', ['enable', 'ufw', 'sudo'], { riskWarning: 'Allow SSH (sudo ufw allow ssh) before enabling on remote servers!' }],
  ['Disable UFW Firewall', 'sudo ufw disable', 'Firewall (UFW)', 'Temporarily turn off the UFW firewall.', 'Caution', 'Ubuntu / Debian', ['disable', 'ufw', 'sudo'], { riskWarning: 'Leaves all listening ports exposed to the network.' }],
  ['Allow SSH Connections', 'sudo ufw allow OpenSSH', 'Firewall (UFW)', 'Permit incoming SSH traffic on port 22.', 'Caution', 'Ubuntu / Debian', ['ssh', 'allow', 'ufw'], { beginnerFriendly: true }],
  ['Allow HTTP and HTTPS Traffic', 'sudo ufw allow "Nginx Full"', 'Firewall (UFW)', 'Open ports 80 and 443 using the Nginx application profile.', 'Caution', 'Ubuntu / Debian', ['http', 'https', 'web']],
  ['Allow Specific TCP Port', 'sudo ufw allow 8080/tcp', 'Firewall (UFW)', 'Open incoming TCP port 8080 through the firewall.', 'Caution', 'Ubuntu / Debian', ['port', 'tcp', 'allow']],
  ['Allow Port from Specific IP Only', 'sudo ufw allow from 192.168.1.10 to any port 22', 'Firewall (UFW)', 'Restrict SSH access strictly to a trusted IP address.', 'Caution', 'Ubuntu / Debian', ['ip', 'whitelist', 'ssh']],
  ['Rate-Limit SSH Brute Force', 'sudo ufw limit ssh', 'Firewall (UFW)', 'Deny repeated connection attempts exceeding 6 tries in 30 seconds.', 'Caution', 'Ubuntu / Debian', ['rate-limit', 'ssh', 'security'], { popular: true }],
  ['Deny Specific Port', 'sudo ufw deny 23/tcp', 'Firewall (UFW)', 'Explicitly block incoming traffic on port 23 (Telnet).', 'Caution', 'Ubuntu / Debian', ['deny', 'block', 'ufw']],
  ['Delete Rule by Number', 'sudo ufw delete 3', 'Firewall (UFW)', 'Remove rule #3 from the numbered UFW rule list.', 'Caution', 'Ubuntu / Debian', ['delete', 'rule', 'ufw']],
  ['Set Secure Default Policies', 'sudo ufw default deny incoming && sudo ufw default allow outgoing', 'Firewall (UFW)', 'Block unsolicited inbound traffic while allowing outbound connections.', 'Caution', 'Ubuntu / Debian', ['policy', 'default', 'hardening']],
  ['List Available App Profiles', 'sudo ufw app list', 'Firewall (UFW)', 'Display installed software profiles recognized by UFW.', 'Safe', 'Ubuntu / Debian', ['profiles', 'apps', 'ufw']],
  ['Enable UFW Logging', 'sudo ufw logging on', 'Firewall (UFW)', 'Log blocked and allowed packets to /var/log/ufw.log.', 'Safe', 'Ubuntu / Debian', ['logs', 'ufw', 'audit']],
  ['Reset All UFW Rules', 'sudo ufw reset', 'Firewall (UFW)', 'Disable UFW and delete all custom rules back to defaults.', 'Advanced', 'Ubuntu / Debian', ['reset', 'wipe', 'ufw'], { riskWarning: 'Removes all firewall rules and disables protection until re-enabled.' }],
  ['Reload UFW Configuration', 'sudo ufw reload', 'Firewall (UFW)', 'Apply edited UFW config files without dropping existing state.', 'Safe', 'Ubuntu / Debian', ['reload', 'ufw', 'apply']],

  // =========================================================================
  // 20. Security & Privacy (18)
  // =========================================================================
  ['Verify SHA256 File Checksum', 'sha256sum linuxmint.iso', 'Security & Privacy', 'Generate a cryptographic SHA-256 hash to verify download integrity.', 'Safe', 'All Linux', ['checksum', 'sha256', 'verify'], { beginnerFriendly: true, popular: true }],
  ['Check Checksums Against File', 'sha256sum -c SHA256SUMS', 'Security & Privacy', 'Automatically verify files against an official checksums list.', 'Safe', 'All Linux', ['verify', 'iso', 'integrity']],
  ['Encrypt a File with GPG Symmetric Key', 'gpg -c secret.txt', 'Security & Privacy', 'Encrypt a file with a passphrase using AES-256 (creates secret.txt.gpg).', 'Safe', 'All Linux', ['gpg', 'encrypt', 'privacy'], { popular: true }],
  ['Decrypt a GPG File', 'gpg -d secret.txt.gpg > secret.txt', 'Security & Privacy', 'Decrypt a GPG-encrypted file back to plaintext.', 'Safe', 'All Linux', ['gpg', 'decrypt', 'privacy']],
  ['Generate Strong Random Password', 'openssl rand -base64 24', 'Security & Privacy', 'Generate a cryptographically random 24-byte password string.', 'Safe', 'All Linux', ['password', 'random', 'openssl'], { beginnerFriendly: true }],
  ['Check Sudo Privileges for Current User', 'sudo -l', 'Security & Privacy', 'List which commands the current user is permitted to run with sudo.', 'Safe', 'All Linux', ['sudo', 'audit', 'permissions']],
  ['Clear Sudo Cached Timestamp', 'sudo -k', 'Security & Privacy', 'Immediately invalidate your cached sudo password timeout.', 'Safe', 'All Linux', ['sudo', 'lock', 'timeout']],
  ['Check Failed Login Attempts', 'sudo lastb -n 20', 'Security & Privacy', 'Review recent unsuccessful login attempts logged in btmp.', 'Safe', 'All Linux', ['audit', 'failed-logins', 'security']],
  ['Check Fail2ban SSH Jail Status', 'sudo fail2ban-client status sshd', 'Security & Privacy', 'Inspect currently banned IPs and failed attempt counts in Fail2ban.', 'Safe', 'All Linux', ['fail2ban', 'ssh', 'ban']],
  ['Check AppArmor Enforcement Status', 'sudo aa-status', 'Security & Privacy', 'List loaded AppArmor security profiles in enforce or complain mode.', 'Safe', 'Ubuntu / Debian', ['apparmor', 'mac', 'profiles']],
  ['Find SUID Root Binaries', 'find / -perm -4000 -type f 2>/dev/null', 'Security & Privacy', 'Audit binaries that execute with owner (often root) privileges.', 'Safe', 'All Linux', ['suid', 'audit', 'hardening']],
  ['Check OpenSSL Certificate Expiry', 'echo | openssl s_client -connect example.com:443 2>/dev/null | openssl x509 -noout -dates', 'Security & Privacy', 'Inspect TLS certificate validity dates for a remote HTTPS server.', 'Safe', 'All Linux', ['ssl', 'tls', 'certificate']],
  ['Clear Bash Command History Safely', 'history -c && history -w', 'Security & Privacy', 'Clear current session history and overwrite ~/.bash_history.', 'Caution', 'All Linux', ['history', 'privacy', 'clear']],
  ['Verify GPG Detached Signature', 'gpg --verify signature.asc file.tar.gz', 'Security & Privacy', 'Verify cryptographic author signature of downloaded software.', 'Safe', 'All Linux', ['gpg', 'signature', 'verify']],
  ['Check Running Systemd Sandboxing', 'systemd-analyze security', 'Security & Privacy', 'Score exposure and sandboxing hardening of all running systemd services.', 'Safe', 'Systemd / Modern Linux', ['systemd', 'hardening', 'audit']],
  ['Check Automatic Security Updates Config', 'cat /etc/apt/apt.conf.d/20auto-upgrades', 'Security & Privacy', 'Inspect unattended-upgrades schedule on Debian/Ubuntu.', 'Safe', 'Ubuntu / Debian', ['updates', 'unattended', 'security']],
  ['List Locked/Expired Password Accounts', 'sudo passwd -S -a', 'Security & Privacy', 'Audit lock status and password policy for every local account.', 'Safe', 'All Linux', ['audit', 'passwords', 'accounts']],
  ['Generate UUID v4 Identifier', 'uuidgen', 'Security & Privacy', 'Generate a fresh random UUID string.', 'Safe', 'All Linux', ['uuid', 'random', 'id']],

  // =========================================================================
  // 21. SSH Commands (18)
  // =========================================================================
  ['Connect to Remote Server via SSH', 'ssh user@192.168.1.20', 'SSH Commands', 'Open an encrypted remote terminal session to another Linux host.', 'Safe', 'All Linux', ['ssh', 'remote', 'connect'], { beginnerFriendly: true, popular: true, syntax: 'ssh <user>@<host>' }],
  ['Connect SSH on Custom Port', 'ssh -p 2222 user@server.example.com', 'SSH Commands', 'Connect to an SSH server listening on a non-default port.', 'Safe', 'All Linux', ['port', 'ssh', 'connect']],
  ['Generate Ed25519 SSH Keypair', 'ssh-keygen -t ed25519 -C "workstation"', 'SSH Commands', 'Create a modern, fast, secure Ed25519 SSH authentication key.', 'Safe', 'All Linux', ['keygen', 'ed25519', 'keys'], { popular: true }],
  ['Copy Public Key to Remote Server', 'ssh-copy-id user@192.168.1.20', 'SSH Commands', 'Install your public SSH key on a remote server for passwordless login.', 'Safe', 'All Linux', ['keys', 'passwordless', 'copy'], { popular: true }],
  ['Start SSH Agent in Shell', 'eval "$(ssh-agent -s)"', 'SSH Commands', 'Launch the SSH key agent in the current shell session.', 'Safe', 'All Linux', ['agent', 'keys', 'passphrase']],
  ['Add Key to SSH Agent', 'ssh-add ~/.ssh/id_ed25519', 'SSH Commands', 'Load your private key into memory so you enter the passphrase once.', 'Safe', 'All Linux', ['agent', 'add', 'key']],
  ['List Loaded Agent Keys', 'ssh-add -l', 'SSH Commands', 'Show fingerprints of keys currently held by ssh-agent.', 'Safe', 'All Linux', ['agent', 'list', 'fingerprint']],
  ['Create Local Port Forward Tunnel', 'ssh -L 8080:localhost:80 user@server', 'SSH Commands', 'Forward local port 8080 securely to port 80 on the remote server.', 'Safe', 'All Linux', ['tunnel', 'port-forward', 'local']],
  ['Create SOCKS5 Proxy Over SSH', 'ssh -D 1080 -N user@server', 'SSH Commands', 'Open a local SOCKS5 proxy tunnel encrypted through SSH.', 'Safe', 'All Linux', ['socks', 'proxy', 'tunnel']],
  ['Run Single Remote Command', 'ssh user@server "uptime && df -h"', 'SSH Commands', 'Execute a command remotely and return immediately without interactive shell.', 'Safe', 'All Linux', ['remote', 'execute', 'automation']],
  ['Debug SSH Connection Verbose', 'ssh -vvv user@server', 'SSH Commands', 'Print detailed authentication and handshake logs to troubleshoot SSH.', 'Safe', 'All Linux', ['debug', 'verbose', 'troubleshoot']],
  ['Test SSHD Configuration Syntax', 'sudo sshd -t', 'SSH Commands', 'Validate /etc/ssh/sshd_config before restarting the SSH daemon.', 'Safe', 'All Linux', ['sshd', 'config', 'validate']],
  ['Check SSH Host Key Fingerprint', 'ssh-keygen -lf ~/.ssh/id_ed25519.pub', 'SSH Commands', 'Display the SHA256 fingerprint of a public key.', 'Safe', 'All Linux', ['fingerprint', 'verify', 'key']],
  ['Remove Stale Known Host Entry', 'ssh-keygen -R 192.168.1.20', 'SSH Commands', 'Clean an outdated host key from ~/.ssh/known_hosts after server rebuild.', 'Caution', 'All Linux', ['known_hosts', 'remove', 'error']],
  ['Connect Using Specific Identity Key', 'ssh -i ~/.ssh/deploy_key user@server', 'SSH Commands', 'Authenticate explicitly with a chosen private key file.', 'Safe', 'All Linux', ['identity', 'key', 'ssh']],
  ['Keep SSH Alive Without Timeout', 'ssh -o ServerAliveInterval=60 user@server', 'SSH Commands', 'Send keepalive packets every 60 seconds to prevent idle disconnects.', 'Safe', 'All Linux', ['keepalive', 'timeout', 'ssh']],
  ['Jump Through Bastion Host', 'ssh -J bastion_user@bastion internal_user@10.0.0.5', 'SSH Commands', 'Tunnel cleanly through a jump host to reach an internal server.', 'Safe', 'All Linux', ['jump', 'bastion', 'proxy']],
  ['Edit Personal SSH Config', 'nano ~/.ssh/config', 'SSH Commands', 'Define host aliases, users, ports, and keys in ~/.ssh/config.', 'Safe', 'All Linux', ['config', 'aliases', 'ssh']],

  // =========================================================================
  // 22. Process Management (18)
  // =========================================================================
  ['Interactive Process Viewer (htop)', 'htop', 'Process Management', 'Monitor processes, CPU cores, and RAM interactively with search and kill.', 'Safe', 'All Linux', ['htop', 'monitor', 'processes'], { beginnerFriendly: true, popular: true }],
  ['Classic Process Monitor (top)', 'top', 'Process Management', 'Built-in real-time task manager available on nearly every Linux system.', 'Safe', 'All Linux', ['top', 'cpu', 'tasks'], { beginnerFriendly: true }],
  ['List All Running Processes', 'ps aux', 'Process Management', 'Print a snapshot of every running process with user, CPU, RAM, and PID.', 'Safe', 'All Linux', ['ps', 'snapshot', 'pid'], { beginnerFriendly: true, popular: true }],
  ['Search Process by Name', 'pgrep -af nginx', 'Process Management', 'Find PIDs and full command lines matching a process name.', 'Safe', 'All Linux', ['pgrep', 'find', 'pid'], { popular: true }],
  ['Show Process Tree', 'pstree -p', 'Process Management', 'Visualize parent-child process hierarchy with PIDs.', 'Safe', 'All Linux', ['pstree', 'hierarchy', 'children']],
  ['Gracefully Terminate Process', 'kill 1234', 'Process Management', 'Send SIGTERM (15) to ask PID 1234 to shut down cleanly.', 'Caution', 'All Linux', ['kill', 'sigterm', 'stop'], { syntax: 'kill <PID>', riskWarning: 'Terminates the specified process; save work before killing editors.' }],
  ['Force Kill Hung Process', 'kill -9 1234', 'Process Management', 'Send SIGKILL (9) to immediately terminate an unresponsive PID.', 'Advanced', 'All Linux', ['sigkill', 'force', 'kill'], { riskWarning: 'Process cannot save data or clean up temp files when killed with -9.' }],
  ['Kill Processes by Exact Name', 'pkill -f "python3 server.py"', 'Process Management', 'Send SIGTERM to processes matching a command pattern.', 'Caution', 'All Linux', ['pkill', 'name', 'stop']],
  ['Kill All Instances of Program', 'killall firefox', 'Process Management', 'Terminate every running process with the specified executable name.', 'Caution', 'All Linux', ['killall', 'stop', 'firefox']],
  ['Run Process at Lower CPU Priority', 'nice -n 10 ./heavy_task.sh', 'Process Management', 'Start a background job with lower scheduling priority (higher nice value).', 'Safe', 'All Linux', ['nice', 'priority', 'cpu']],
  ['Adjust Running Process Priority', 'sudo renice -n 5 -p 1234', 'Process Management', 'Change the scheduling priority of an already-running PID.', 'Caution', 'All Linux', ['renice', 'priority', 'pid']],
  ['Run Command Immune to Hangup', 'nohup ./server.sh > app.log 2>&1 &', 'Process Management', 'Run a process in the background that continues even after terminal closes.', 'Safe', 'All Linux', ['nohup', 'background', 'daemon']],
  ['List Background Shell Jobs', 'jobs -l', 'Process Management', 'Display background or suspended jobs started in the current terminal.', 'Safe', 'All Linux', ['jobs', 'background', 'fg']],
  ['Bring Background Job to Foreground', 'fg %1', 'Process Management', 'Resume background job #1 interactively in your terminal.', 'Safe', 'All Linux', ['fg', 'resume', 'jobs']],
  ['Resume Stopped Job in Background', 'bg %1', 'Process Management', 'Continue a Ctrl+Z paused job in the background.', 'Safe', 'All Linux', ['bg', 'resume', 'jobs']],
  ['List Files Opened by Process', 'lsof -p 1234', 'Process Management', 'Show open files, libraries, and network sockets held by PID 1234.', 'Safe', 'All Linux', ['lsof', 'open-files', 'debug']],
  ['Prevent System Sleep While Running', 'systemd-inhibit --why="Long build" make -j4', 'Process Management', 'Keep the machine awake until a long command completes.', 'Safe', 'Systemd / Modern Linux', ['inhibit', 'sleep', 'build']],
  ['Timeout a Hung Command', 'timeout 30s ./flaky_script.sh', 'Process Management', 'Automatically terminate a command if it runs longer than 30 seconds.', 'Safe', 'All Linux', ['timeout', 'limit', 'scripting']],

  // =========================================================================
  // 23. Services & Systemd (18)
  // =========================================================================
  ['Check Service Status', 'systemctl status ssh', 'Services & Systemd', 'Inspect whether a service is active, enabled, and view recent logs.', 'Safe', 'Systemd / Modern Linux', ['status', 'service', 'systemd'], { beginnerFriendly: true, popular: true }],
  ['Start a Service', 'sudo systemctl start nginx', 'Services & Systemd', 'Start a systemd service immediately.', 'Caution', 'Systemd / Modern Linux', ['start', 'service', 'sudo'], { popular: true }],
  ['Stop a Service', 'sudo systemctl stop nginx', 'Services & Systemd', 'Stop a running systemd service.', 'Caution', 'Systemd / Modern Linux', ['stop', 'service', 'sudo']],
  ['Restart a Service', 'sudo systemctl restart nginx', 'Services & Systemd', 'Stop and start a service to apply configuration changes.', 'Caution', 'Systemd / Modern Linux', ['restart', 'service', 'sudo'], { popular: true }],
  ['Reload Service Without Downtime', 'sudo systemctl reload nginx', 'Services & Systemd', 'Reload configuration files gracefully without dropping connections.', 'Safe', 'Systemd / Modern Linux', ['reload', 'graceful', 'nginx']],
  ['Enable Service on Boot', 'sudo systemctl enable nginx', 'Services & Systemd', 'Configure a service to start automatically when Linux boots.', 'Caution', 'Systemd / Modern Linux', ['enable', 'boot', 'autostart']],
  ['Enable and Start Immediately', 'sudo systemctl enable --now docker', 'Services & Systemd', 'Enable boot autostart and start the service in one command.', 'Caution', 'Systemd / Modern Linux', ['enable', 'start', 'docker']],
  ['Disable Service from Boot', 'sudo systemctl disable bluetooth', 'Services & Systemd', 'Prevent a service from starting automatically at boot.', 'Caution', 'Systemd / Modern Linux', ['disable', 'boot', 'autostart']],
  ['List All Running Services', 'systemctl list-units --type=service --state=running', 'Services & Systemd', 'Display every currently active systemd service.', 'Safe', 'Systemd / Modern Linux', ['list', 'running', 'services']],
  ['Check Failed Systemd Units', 'systemctl --failed', 'Services & Systemd', 'Quickly list any services or units that failed to start.', 'Safe', 'Systemd / Modern Linux', ['failed', 'troubleshoot', 'boot'], { popular: true }],
  ['Reload Unit Files After Editing', 'sudo systemctl daemon-reload', 'Services & Systemd', 'Tell systemd to re-read modified .service unit files.', 'Safe', 'Systemd / Modern Linux', ['daemon-reload', 'unit', 'edit']],
  ['View Service Unit File Contents', 'systemctl cat ssh.service', 'Services & Systemd', 'Print the unit definition and drop-in overrides for a service.', 'Safe', 'Systemd / Modern Linux', ['cat', 'unit', 'inspect']],
  ['Edit Service Safely via Drop-In', 'sudo systemctl edit nginx.service', 'Services & Systemd', 'Create an override snippet without editing vendor unit files.', 'Caution', 'Systemd / Modern Linux', ['edit', 'override', 'unit']],
  ['Mask a Service Completely', 'sudo systemctl mask sleep.target', 'Services & Systemd', 'Link a unit to /dev/null so neither boot nor scripts can start it.', 'Advanced', 'Systemd / Modern Linux', ['mask', 'block', 'unit'], { riskWarning: 'Prevents manual or dependency activation until unmasked.' }],
  ['List User-Level Systemd Services', 'systemctl --user list-units --type=service', 'Services & Systemd', 'Inspect background user services such as PipeWire or PulseAudio.', 'Safe', 'Systemd / Modern Linux', ['user', 'pipewire', 'services']],
  ['Show Service Dependency Tree', 'systemctl list-dependencies multi-user.target', 'Services & Systemd', 'Inspect which units a service or target requires.', 'Safe', 'Systemd / Modern Linux', ['dependencies', 'tree', 'systemd']],
  ['Check Overall System Health', 'systemctl is-system-running', 'Services & Systemd', 'Return overall systemd state (running, degraded, or maintenance).', 'Safe', 'Systemd / Modern Linux', ['health', 'degraded', 'status']],
  ['List Active Systemd Timers', 'systemctl list-timers --all', 'Services & Systemd', 'View scheduled systemd timers, last run time, and next trigger.', 'Safe', 'Systemd / Modern Linux', ['timers', 'schedule', 'systemd']],

  // =========================================================================
  // 24. Package Management (APT) (18)
  // =========================================================================
  ['Refresh Package Index', 'sudo apt update', 'Package Management (APT)', 'Download latest package lists from configured repositories.', 'Safe', 'Ubuntu / Debian', ['apt', 'update', 'refresh'], { beginnerFriendly: true, popular: true }],
  ['Upgrade Installed Packages', 'sudo apt upgrade', 'Package Management (APT)', 'Install newer versions of currently installed packages safely.', 'Caution', 'Ubuntu / Debian', ['apt', 'upgrade', 'updates'], { beginnerFriendly: true, popular: true }],
  ['Full Distribution Upgrade', 'sudo apt full-upgrade', 'Package Management (APT)', 'Upgrade packages and handle kernel or dependency additions/removals.', 'Caution', 'Ubuntu / Debian', ['full-upgrade', 'kernel', 'apt'], { riskWarning: 'Review any packages marked for removal before confirming.' }],
  ['Install a Package', 'sudo apt install htop', 'Package Management (APT)', 'Install one or more packages from APT repositories.', 'Caution', 'Ubuntu / Debian', ['install', 'apt', 'software'], { beginnerFriendly: true, popular: true, syntax: 'sudo apt install <package>' }],
  ['Remove Package Keeping Config', 'sudo apt remove htop', 'Package Management (APT)', 'Uninstall a package while keeping its configuration files in /etc.', 'Caution', 'Ubuntu / Debian', ['remove', 'uninstall', 'apt']],
  ['Purge Package and Config Files', 'sudo apt purge htop', 'Package Management (APT)', 'Completely uninstall a package and delete its system config files.', 'Caution', 'Ubuntu / Debian', ['purge', 'uninstall', 'clean']],
  ['Remove Unused Auto-Installed Deps', 'sudo apt autoremove', 'Package Management (APT)', 'Clean up orphaned dependencies no longer needed by any package.', 'Caution', 'Ubuntu / Debian', ['autoremove', 'cleanup', 'apt'], { popular: true }],
  ['Search Available Packages', 'apt search curl', 'Package Management (APT)', 'Search APT package names and descriptions by keyword.', 'Safe', 'Ubuntu / Debian', ['search', 'find', 'apt'], { beginnerFriendly: true }],
  ['Show Package Information', 'apt show vlc', 'Package Management (APT)', 'Display version, maintainer, dependencies, size, and description.', 'Safe', 'Ubuntu / Debian', ['info', 'details', 'apt'], { beginnerFriendly: true }],
  ['List Installed APT Packages', 'apt list --installed', 'Package Management (APT)', 'Print all packages currently installed on the system.', 'Safe', 'Ubuntu / Debian', ['installed', 'list', 'apt']],
  ['List Upgradable Packages', 'apt list --upgradable', 'Package Management (APT)', 'Preview packages with pending updates after running apt update.', 'Safe', 'Ubuntu / Debian', ['upgradable', 'updates', 'apt'], { beginnerFriendly: true }],
  ['Fix Broken Dependencies', 'sudo apt --fix-broken install', 'Package Management (APT)', 'Repair interrupted or mismatched package dependencies automatically.', 'Caution', 'Ubuntu / Debian', ['fix', 'repair', 'broken'], { popular: true }],
  ['Clear Cached .deb Packages', 'sudo apt clean', 'Package Management (APT)', 'Delete all downloaded .deb archives in /var/cache/apt/archives/.', 'Safe', 'Ubuntu / Debian', ['clean', 'cache', 'disk']],
  ['Check Package Candidate & Policy', 'apt-cache policy firefox', 'Package Management (APT)', 'Show installed version, candidate version, and repository origin.', 'Safe', 'Ubuntu / Debian', ['policy', 'repo', 'version']],
  ['Simulate Install Without Changes', 'apt install -s vlc', 'Package Management (APT)', 'Dry-run an installation to preview dependency changes without root.', 'Safe', 'Ubuntu / Debian', ['dry-run', 'simulate', 'safe']],
  ['Hold Package at Current Version', 'sudo apt-mark hold linux-image-generic', 'Package Management (APT)', 'Prevent apt upgrade from automatically updating a specific package.', 'Caution', 'Ubuntu / Debian', ['hold', 'pin', 'version']],
  ['Unhold a Pinned Package', 'sudo apt-mark unhold linux-image-generic', 'Package Management (APT)', 'Allow a held package to receive updates again.', 'Caution', 'Ubuntu / Debian', ['unhold', 'allow', 'apt']],
  ['Find Which Package Owns a File', 'dpkg -S /usr/bin/git', 'Package Management (APT)', 'Look up which installed package provided a specific file path.', 'Safe', 'Ubuntu / Debian', ['owner', 'file', 'search']],

  // =========================================================================
  // 25. DPKG Commands (16)
  // =========================================================================
  ['Install Local .deb Package', 'sudo dpkg -i package.deb', 'DPKG Commands', 'Install a local Debian .deb package file directly.', 'Caution', 'Ubuntu / Debian', ['deb', 'install', 'dpkg'], { popular: true }],
  ['List All Installed Packages (dpkg)', 'dpkg -l', 'DPKG Commands', 'Show installed package names, versions, architectures, and states.', 'Safe', 'Ubuntu / Debian', ['list', 'packages', 'dpkg']],
  ['Search Installed Packages', 'dpkg -l | grep -i python', 'DPKG Commands', 'Filter installed Debian packages by keyword.', 'Safe', 'Ubuntu / Debian', ['filter', 'search', 'dpkg']],
  ['List Files Installed by Package', 'dpkg -L curl', 'DPKG Commands', 'Show every file path installed on disk by a package.', 'Safe', 'Ubuntu / Debian', ['files', 'paths', 'dpkg']],
  ['Inspect .deb File Without Installing', 'dpkg -I package.deb', 'DPKG Commands', 'Read metadata, version, and dependencies inside a .deb archive.', 'Safe', 'Ubuntu / Debian', ['inspect', 'deb', 'metadata']],
  ['List Contents of a .deb Archive', 'dpkg -c package.deb', 'DPKG Commands', 'Preview all files contained inside a local .deb file.', 'Safe', 'Ubuntu / Debian', ['contents', 'deb', 'preview']],
  ['Configure Interrupted Packages', 'sudo dpkg --configure -a', 'DPKG Commands', 'Finish configuring packages left half-installed after an interrupted upgrade.', 'Caution', 'Ubuntu / Debian', ['repair', 'configure', 'dpkg'], { popular: true }],
  ['Remove Package with dpkg', 'sudo dpkg -r package_name', 'DPKG Commands', 'Remove an installed package while retaining configuration files.', 'Caution', 'Ubuntu / Debian', ['remove', 'dpkg', 'sudo']],
  ['Purge Package Completely with dpkg', 'sudo dpkg -P package_name', 'DPKG Commands', 'Uninstall a package and remove its config files.', 'Caution', 'Ubuntu / Debian', ['purge', 'dpkg', 'sudo']],
  ['Check Package Status Details', 'dpkg -s bash', 'DPKG Commands', 'Print detailed installation status and control fields for a package.', 'Safe', 'Ubuntu / Debian', ['status', 'info', 'dpkg']],
  ['Reconfigure Package Prompts', 'sudo dpkg-reconfigure tzdata', 'DPKG Commands', 'Re-run initial setup dialogs for an installed package such as tzdata.', 'Caution', 'Ubuntu / Debian', ['reconfigure', 'setup', 'debconf']],
  ['Find Leftover Removed-Not-Purged Configs', 'dpkg -l | awk "/^rc/ {print $2}"', 'DPKG Commands', 'List removed packages that still have configuration files left behind.', 'Safe', 'Ubuntu / Debian', ['cleanup', 'rc', 'configs']],
  ['Check System Native Architecture', 'dpkg --print-architecture', 'DPKG Commands', 'Display the primary Debian architecture (e.g. amd64 or arm64).', 'Safe', 'Ubuntu / Debian', ['arch', 'amd64', 'dpkg']],
  ['Check Enabled Foreign Architectures', 'dpkg --print-foreign-architectures', 'DPKG Commands', 'Show extra architectures enabled (such as i386 for Wine/Steam).', 'Safe', 'Ubuntu / Debian', ['i386', 'multiarch', 'dpkg']],
  ['Enable 32-bit i386 Multiarch', 'sudo dpkg --add-architecture i386', 'DPKG Commands', 'Allow installing 32-bit libraries required by Wine or legacy apps.', 'Caution', 'Ubuntu / Debian', ['i386', 'wine', 'steam']],
  ['Verify Installed Package Checksums', 'sudo dpkg -V curl', 'DPKG Commands', 'Compare installed package files against expected MD5 checksums.', 'Safe', 'Ubuntu / Debian', ['verify', 'integrity', 'audit']],

  // =========================================================================
  // 26. Snap Commands (16)
  // =========================================================================
  ['List Installed Snap Packages', 'snap list', 'Snap Commands', 'Display installed Snap apps, versions, revisions, and publishers.', 'Safe', 'Ubuntu / Debian', ['snap', 'list', 'apps'], { beginnerFriendly: true, popular: true }],
  ['Search Snap Store', 'snap find vlc', 'Snap Commands', 'Search the Snap Store for applications by keyword.', 'Safe', 'Ubuntu / Debian', ['search', 'store', 'snap'], { beginnerFriendly: true }],
  ['Install a Snap Package', 'sudo snap install code --classic', 'Snap Commands', 'Install an application from the Snap Store.', 'Caution', 'Ubuntu / Debian', ['install', 'snap', 'vscode'], { popular: true }],
  ['Update All Snap Packages', 'sudo snap refresh', 'Snap Commands', 'Download and apply updates for all installed Snaps.', 'Caution', 'Ubuntu / Debian', ['update', 'refresh', 'snap']],
  ['Remove a Snap Package', 'sudo snap remove vlc', 'Snap Commands', 'Uninstall a Snap package and clean up its revision.', 'Caution', 'Ubuntu / Debian', ['remove', 'uninstall', 'snap']],
  ['Show Detailed Snap Information', 'snap info firefox', 'Snap Commands', 'View channels, publisher verification, summary, and tracking branch.', 'Safe', 'Ubuntu / Debian', ['info', 'channels', 'snap']],
  ['List Snap Permission Interfaces', 'snap connections firefox', 'Snap Commands', 'Inspect which hardware, camera, and filesystem permissions a Snap has.', 'Safe', 'Ubuntu / Debian', ['permissions', 'sandbox', 'connections']],
  ['Grant Snap Permission Interface', 'sudo snap connect firefox:camera', 'Snap Commands', 'Allow a Snap application to access a specific system interface.', 'Caution', 'Ubuntu / Debian', ['connect', 'permissions', 'snap']],
  ['Revoke Snap Permission Interface', 'sudo snap disconnect firefox:camera', 'Snap Commands', 'Revoke a specific hardware or system permission from a Snap.', 'Caution', 'Ubuntu / Debian', ['disconnect', 'privacy', 'snap']],
  ['Revert Snap to Previous Revision', 'sudo snap revert firefox', 'Snap Commands', 'Roll back a Snap app to its previous working revision after a bad update.', 'Caution', 'Ubuntu / Debian', ['rollback', 'revert', 'snap']],
  ['Switch Snap Release Channel', 'sudo snap refresh firefox --channel=esr/stable', 'Snap Commands', 'Change a Snap package to track a different release channel.', 'Caution', 'Ubuntu / Debian', ['channel', 'esr', 'beta']],
  ['Check Snap Background Changes', 'snap changes', 'Snap Commands', 'View recent Snap installs, refreshes, and background tasks.', 'Safe', 'Ubuntu / Debian', ['tasks', 'history', 'snap']],
  ['List Disabled & Old Snap Revisions', 'snap list --all', 'Snap Commands', 'Show active and disabled older Snap revisions kept for rollback.', 'Safe', 'Ubuntu / Debian', ['revisions', 'cleanup', 'snap']],
  ['Set Max Retained Snap Revisions', 'sudo snap set system refresh.retain=2', 'Snap Commands', 'Limit Snap to keep only 2 revisions per app to save disk space.', 'Caution', 'Ubuntu / Debian', ['disk', 'retain', 'cleanup']],
  ['Restart Snap Background Services', 'sudo snap restart nextcloud', 'Snap Commands', 'Restart daemon services bundled inside a Snap package.', 'Caution', 'Ubuntu / Debian', ['services', 'restart', 'snap']],
  ['View Snap Daemon Logs', 'sudo snap logs nextcloud -n 30', 'Snap Commands', 'Read the last 30 log lines from a Snap service.', 'Safe', 'Ubuntu / Debian', ['logs', 'debug', 'snap']],

  // =========================================================================
  // 27. Flatpak Commands (16)
  // =========================================================================
  ['List Installed Flatpak Apps', 'flatpak list --app', 'Flatpak Commands', 'Show all installed desktop Flatpak applications and runtimes.', 'Safe', 'All Linux', ['flatpak', 'list', 'apps'], { beginnerFriendly: true, popular: true }],
  ['Search Flathub / Remotes', 'flatpak search gimp', 'Flatpak Commands', 'Search configured Flatpak remotes (such as Flathub) for apps.', 'Safe', 'All Linux', ['search', 'flathub', 'flatpak'], { beginnerFriendly: true }],
  ['Install Flatpak App from Flathub', 'flatpak install flathub org.gimp.GIMP', 'Flatpak Commands', 'Install a sandboxed Flatpak app using its reverse-DNS application ID.', 'Safe', 'All Linux', ['install', 'flathub', 'flatpak'], { popular: true }],
  ['Update All Flatpak Apps', 'flatpak update', 'Flatpak Commands', 'Update all installed Flatpak applications and shared runtimes.', 'Safe', 'All Linux', ['update', 'upgrade', 'flatpak'], { beginnerFriendly: true, popular: true }],
  ['Uninstall a Flatpak App', 'flatpak uninstall org.gimp.GIMP', 'Flatpak Commands', 'Remove an installed Flatpak application.', 'Caution', 'All Linux', ['uninstall', 'remove', 'flatpak']],
  ['Remove Unused Flatpak Runtimes', 'flatpak uninstall --unused', 'Flatpak Commands', 'Clean up old shared runtimes no longer needed by any Flatpak app.', 'Safe', 'All Linux', ['cleanup', 'disk', 'unused'], { popular: true }],
  ['Run a Flatpak App from Terminal', 'flatpak run org.gimp.GIMP', 'Flatpak Commands', 'Launch an installed Flatpak application and observe its stdout/errors.', 'Safe', 'All Linux', ['run', 'launch', 'debug']],
  ['Add Flathub Repository', 'flatpak remote-add --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo', 'Flatpak Commands', 'Configure the official Flathub remote repository.', 'Safe', 'All Linux', ['flathub', 'remote', 'setup']],
  ['List Configured Flatpak Remotes', 'flatpak remotes', 'Flatpak Commands', 'Show enabled Flatpak repositories and user/system scope.', 'Safe', 'All Linux', ['remotes', 'repos', 'flatpak']],
  ['Inspect Flatpak App Permissions', 'flatpak info --show-permissions org.gimp.GIMP', 'Flatpak Commands', 'Audit filesystem, network, and device permissions granted to an app.', 'Safe', 'All Linux', ['permissions', 'sandbox', 'audit']],
  ['Grant Folder Access to Flatpak App', 'flatpak override --user --filesystem=~/Projects org.gimp.GIMP', 'Flatpak Commands', 'Allow a sandboxed Flatpak app to access a specific local folder.', 'Caution', 'All Linux', ['override', 'sandbox', 'filesystem']],
  ['Reset Flatpak App Permissions', 'flatpak override --user --reset org.gimp.GIMP', 'Flatpak Commands', 'Restore a Flatpak app sandbox permissions back to defaults.', 'Safe', 'All Linux', ['reset', 'permissions', 'flatpak']],
  ['Repair Flatpak Installation', 'flatpak repair', 'Flatpak Commands', 'Verify and repair corrupted Flatpak objects or missing refs.', 'Caution', 'All Linux', ['repair', 'fix', 'flatpak']],
  ['View Flatpak Update History', 'flatpak history | head -n 20', 'Flatpak Commands', 'Display recent Flatpak installs, updates, and uninstalls.', 'Safe', 'All Linux', ['history', 'log', 'flatpak']],
  ['Kill Running Flatpak App', 'flatpak kill org.gimp.GIMP', 'Flatpak Commands', 'Force-stop a frozen sandboxed Flatpak application.', 'Caution', 'All Linux', ['kill', 'stop', 'flatpak']],
  ['Check Flatpak App Disk Size', 'flatpak list --columns=name,application,size', 'Flatpak Commands', 'Display installed Flatpak apps with their installed sizes.', 'Safe', 'All Linux', ['size', 'disk', 'flatpak']],

  // =========================================================================
  // 28. Driver Management (16)
  // =========================================================================
  ['List Loaded Kernel Drivers', 'lsmod', 'Driver Management', 'Show all currently loaded kernel modules/drivers and memory size.', 'Safe', 'All Linux', ['lsmod', 'modules', 'drivers'], { popular: true }],
  ['Show Details About a Driver', 'modinfo i915', 'Driver Management', 'Inspect author, license, firmware paths, and parameters of a module (e.g. Intel i915 GPU).', 'Safe', 'All Linux', ['modinfo', 'intel', 'driver']],
  ['Check Active Graphics Renderer', 'glxinfo | grep "OpenGL renderer"', 'Driver Management', 'Verify whether hardware GPU acceleration (Mesa/Intel/AMD/NVIDIA) is active.', 'Safe', 'All Linux', ['opengl', 'gpu', 'mesa'], { popular: true }],
  ['Auto-Detect Recommended Drivers (Ubuntu/Mint)', 'ubuntu-drivers devices', 'Driver Management', 'Scan hardware and list recommended proprietary and open-source drivers.', 'Safe', 'Ubuntu / Debian', ['drivers', 'nvidia', 'detect'], { popular: true }],
  ['Install Recommended Proprietary Drivers', 'sudo ubuntu-drivers autoinstall', 'Driver Management', 'Automatically install recommended hardware drivers for this machine.', 'Caution', 'Ubuntu / Debian', ['install', 'nvidia', 'drivers'], { riskWarning: 'Reboot required after installing GPU or network kernel drivers.' }],
  ['Check NVIDIA GPU Status', 'nvidia-smi', 'Driver Management', 'Display NVIDIA GPU driver version, VRAM usage, temperature, and processes.', 'Safe', 'All Linux', ['nvidia', 'gpu', 'vram']],
  ['Check Intel GPU Usage (intel_gpu_top)', 'sudo intel_gpu_top', 'Driver Management', 'Monitor real-time Intel integrated graphics engine load and frequency.', 'Safe', 'All Linux', ['intel', 'igpu', 'monitor']],
  ['Check Firmware Updates (fwupd)', 'fwupdmgr get-updates', 'Driver Management', 'Check Linux Vendor Firmware Service (LVFS) for BIOS/SSD/dock updates.', 'Safe', 'All Linux', ['firmware', 'bios', 'lvfs']],
  ['List Devices Supported by fwupd', 'fwupdmgr get-devices', 'Driver Management', 'Display hardware components that support Linux firmware updates.', 'Safe', 'All Linux', ['fwupd', 'devices', 'firmware']],
  ['Check DKMS Dynamic Kernel Modules', 'dkms status', 'Driver Management', 'List out-of-tree drivers (VirtualBox, NVIDIA, Wi-Fi) built for kernels.', 'Safe', 'All Linux', ['dkms', 'modules', 'kernel']],
  ['Rebuild DKMS Modules for Kernel', 'sudo dkms autoinstall', 'Driver Management', 'Compile and install DKMS driver modules for the running kernel.', 'Caution', 'All Linux', ['dkms', 'rebuild', 'sudo']],
  ['Check Missing Firmware Warnings', 'dmesg | grep -i firmware', 'Driver Management', 'Inspect kernel boot logs for missing hardware firmware blobs.', 'Safe', 'All Linux', ['firmware', 'dmesg', 'missing']],
  ['Check Vulkan GPU Support', 'vulkaninfo --summary', 'Driver Management', 'Verify Vulkan driver availability and GPU capabilities.', 'Safe', 'All Linux', ['vulkan', 'gpu', 'gaming']],
  ['Check Video Hardware Acceleration (VA-API)', 'vainfo', 'Driver Management', 'Verify Intel/AMD hardware video decode & encode profiles.', 'Safe', 'All Linux', ['vaapi', 'video', 'intel']],
  ['List Loaded Wi-Fi / Network Drivers', 'lspci -nnk | grep -iA3 net', 'Driver Management', 'Show network controller hardware IDs and loaded Linux drivers.', 'Safe', 'All Linux', ['wifi', 'ethernet', 'driver']],
  ['Check Wayland/X11 Input Driver Events', 'libinput list-devices | head -n 40', 'Driver Management', 'Inspect touchpad, mouse, and keyboard capabilities under libinput.', 'Safe', 'All Linux', ['touchpad', 'libinput', 'input']],

  // =========================================================================
  // 29. Audio Commands (16)
  // =========================================================================
  ['Inspect PipeWire/PulseAudio Sinks & Sources', 'pactl info', 'Audio Commands', 'Show active audio server (PipeWire or PulseAudio), default sink, and sample rate.', 'Safe', 'All Linux', ['audio', 'pipewire', 'pulseaudio'], { beginnerFriendly: true, popular: true }],
  ['List Audio Output Devices', 'pactl list short sinks', 'Audio Commands', 'List available speaker/headphone output sinks.', 'Safe', 'All Linux', ['speakers', 'sinks', 'audio']],
  ['List Audio Input Microphones', 'pactl list short sources', 'Audio Commands', 'List available microphone and monitor audio input sources.', 'Safe', 'All Linux', ['microphone', 'sources', 'audio']],
  ['Set Speaker Volume Percentage', 'pactl set-sink-volume @DEFAULT_SINK@ 75%', 'Audio Commands', 'Set default audio output volume to 75%.', 'Safe', 'All Linux', ['volume', 'speakers', 'pactl'], { beginnerFriendly: true }],
  ['Toggle Audio Mute', 'pactl set-sink-mute @DEFAULT_SINK@ toggle', 'Audio Commands', 'Mute or unmute the default audio output device.', 'Safe', 'All Linux', ['mute', 'toggle', 'audio'], { beginnerFriendly: true }],
  ['Toggle Microphone Mute', 'pactl set-source-mute @DEFAULT_SOURCE@ toggle', 'Audio Commands', 'Mute or unmute your default microphone.', 'Safe', 'All Linux', ['mic', 'mute', 'toggle']],
  ['Open Terminal ALSA Mixer', 'alsamixer', 'Audio Commands', 'Launch interactive terminal volume & hardware soundcard channel mixer.', 'Safe', 'All Linux', ['alsa', 'mixer', 'channels'], { beginnerFriendly: true, popular: true }],
  ['List Hardware Playback Soundcards', 'aplay -l', 'Audio Commands', 'Display detected ALSA sound cards and hardware subdevices.', 'Safe', 'All Linux', ['soundcard', 'alsa', 'aplay']],
  ['List Hardware Recording Microphones', 'arecord -l', 'Audio Commands', 'Display ALSA audio capture hardware devices.', 'Safe', 'All Linux', ['mic', 'alsa', 'arecord']],
  ['Test Left and Right Speakers', 'speaker-test -c 2 -t wav', 'Audio Commands', 'Play a spoken test tone alternating between left and right channels.', 'Safe', 'All Linux', ['test', 'speakers', 'stereo']],
  ['Inspect PipeWire Routing Graph', 'wpctl status', 'Audio Commands', 'Display PipeWire/WirePlumber audio & video devices, streams, and defaults.', 'Safe', 'All Linux', ['pipewire', 'wireplumber', 'wpctl'], { popular: true }],
  ['Set Default PipeWire Output Device', 'wpctl set-default 42', 'Audio Commands', 'Switch the default audio output to WirePlumber node ID 42.', 'Safe', 'All Linux', ['wireplumber', 'default', 'sink']],
  ['Restart PipeWire Audio Stack', 'systemctl --user restart pipewire pipewire-pulse wireplumber', 'Audio Commands', 'Restart user audio daemons to fix crackling or missing sound without rebooting.', 'Safe', 'Systemd / Modern Linux', ['restart', 'fix', 'pipewire']],
  ['Restart Legacy PulseAudio Daemon', 'pulseaudio -k && pulseaudio --start', 'Audio Commands', 'Restart PulseAudio on older distros (e.g. Mint 20 / MATE).', 'Safe', 'All Linux', ['pulseaudio', 'restart', 'fix']],
  ['Check Processes Currently Using Audio', 'fuser -v /dev/snd/*', 'Audio Commands', 'Identify which processes have ALSA sound devices locked open.', 'Safe', 'All Linux', ['busy', 'alsa', 'fuser']],
  ['Switch Default Sink via pactl', 'pactl set-default-sink <sink_name>', 'Audio Commands', 'Set a specific PulseAudio/PipeWire sink as the default output.', 'Safe', 'All Linux', ['default', 'output', 'pactl']],

  // =========================================================================
  // 30. Bluetooth Commands (16)
  // =========================================================================
  ['Open Interactive Bluetooth Shell', 'bluetoothctl', 'Bluetooth Commands', 'Start the interactive CLI tool for scanning, pairing, and connecting devices.', 'Safe', 'All Linux', ['bluetooth', 'cli', 'pair'], { beginnerFriendly: true, popular: true }],
  ['Show Bluetooth Controller Info', 'bluetoothctl show', 'Bluetooth Commands', 'Display local Bluetooth adapter address, power state, and discoverability.', 'Safe', 'All Linux', ['adapter', 'controller', 'bluetooth']],
  ['List Paired & Known Devices', 'bluetoothctl devices', 'Bluetooth Commands', 'Print MAC addresses and names of discovered or paired Bluetooth devices.', 'Safe', 'All Linux', ['devices', 'mac', 'list'], { popular: true }],
  ['Scan for Bluetooth Devices (10s)', 'bluetoothctl --timeout 10 scan on', 'Bluetooth Commands', 'Discover nearby Bluetooth speakers, headphones, or keyboards for 10 seconds.', 'Safe', 'All Linux', ['scan', 'discover', 'bluetooth']],
  ['Connect to Paired Bluetooth Device', 'bluetoothctl connect AA:BB:CC:DD:EE:FF', 'Bluetooth Commands', 'Connect immediately to a paired device by MAC address.', 'Safe', 'All Linux', ['connect', 'headphones', 'bluetooth'], { syntax: 'bluetoothctl connect <MAC>' }],
  ['Disconnect Bluetooth Device', 'bluetoothctl disconnect AA:BB:CC:DD:EE:FF', 'Bluetooth Commands', 'Disconnect an active Bluetooth peripheral.', 'Safe', 'All Linux', ['disconnect', 'bluetooth']],
  ['Pair with a New Bluetooth Device', 'bluetoothctl pair AA:BB:CC:DD:EE:FF', 'Bluetooth Commands', 'Initiate pairing with a discovered Bluetooth MAC address.', 'Safe', 'All Linux', ['pair', 'setup', 'bluetooth']],
  ['Trust Device for Auto-Reconnect', 'bluetoothctl trust AA:BB:CC:DD:EE:FF', 'Bluetooth Commands', 'Allow a paired device to reconnect automatically in the future.', 'Safe', 'All Linux', ['trust', 'auto', 'bluetooth']],
  ['Remove Paired Bluetooth Device', 'bluetoothctl remove AA:BB:CC:DD:EE:FF', 'Bluetooth Commands', 'Unpair and forget a Bluetooth device completely.', 'Caution', 'All Linux', ['forget', 'remove', 'bluetooth']],
  ['Power On Bluetooth Adapter', 'bluetoothctl power on', 'Bluetooth Commands', 'Turn on the local Bluetooth controller radio.', 'Safe', 'All Linux', ['power', 'on', 'bluetooth']],
  ['Power Off Bluetooth Adapter', 'bluetoothctl power off', 'Bluetooth Commands', 'Turn off the Bluetooth controller radio to save laptop battery.', 'Safe', 'All Linux', ['power', 'off', 'battery']],
  ['Check Bluetooth Service Status', 'systemctl status bluetooth', 'Bluetooth Commands', 'Inspect the BlueZ bluetoothd system service status and logs.', 'Safe', 'Systemd / Modern Linux', ['bluez', 'service', 'status']],
  ['Restart Bluetooth Daemon', 'sudo systemctl restart bluetooth', 'Bluetooth Commands', 'Restart BlueZ when Bluetooth fails to connect or freezes.', 'Caution', 'Systemd / Modern Linux', ['restart', 'fix', 'bluetooth']],
  ['Unblock Bluetooth in rfkill', 'sudo rfkill unblock bluetooth', 'Bluetooth Commands', 'Clear any software block disabling the Bluetooth adapter.', 'Safe', 'All Linux', ['rfkill', 'unblock', 'bluetooth']],
  ['List HCI Bluetooth Interfaces', 'hciconfig -a', 'Bluetooth Commands', 'Inspect low-level Bluetooth HCI adapter bus type and status.', 'Safe', 'All Linux', ['hci', 'adapter', 'debug']],
  ['Check Bluetooth Kernel Logs', 'dmesg | grep -i bluetooth', 'Bluetooth Commands', 'Inspect kernel messages for Bluetooth firmware or USB dongle errors.', 'Safe', 'All Linux', ['dmesg', 'firmware', 'debug']],
];
