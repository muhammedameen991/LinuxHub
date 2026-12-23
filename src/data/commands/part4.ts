import type { CompactCommand } from '../../types/command';

export const COMMANDS_PART_4: CompactCommand[] = [
  // =========================================================================
  // 46. GitHub Commands (16)
  // =========================================================================
  ['Authenticate GitHub CLI', 'gh auth login', 'GitHub Commands', 'Sign into GitHub securely via browser OAuth or token in terminal.', 'Safe', 'All Linux', ['gh', 'login', 'auth'], { beginnerFriendly: true, popular: true }],
  ['Check GitHub Auth Status', 'gh auth status', 'GitHub Commands', 'Display logged-in GitHub account, scopes, and protocol (HTTPS/SSH).', 'Safe', 'All Linux', ['auth', 'status', 'gh']],
  ['Clone Repository via GitHub CLI', 'gh repo clone owner/repository', 'GitHub Commands', 'Clone any GitHub repo concisely without typing the full URL.', 'Safe', 'All Linux', ['clone', 'repo', 'gh'], { beginnerFriendly: true }],
  ['Create New GitHub Repository', 'gh repo create my-app --public --source=. --push', 'GitHub Commands', 'Create a remote GitHub repo from the current directory and push code.', 'Caution', 'All Linux', ['create', 'repo', 'push'], { popular: true }],
  ['Create a Pull Request', 'gh pr create --fill', 'GitHub Commands', 'Open a GitHub pull request pre-filled from your branch commit messages.', 'Safe', 'All Linux', ['pr', 'pull-request', 'gh'], { popular: true }],
  ['List Open Pull Requests', 'gh pr list', 'GitHub Commands', 'Display open pull requests in the current repository.', 'Safe', 'All Linux', ['pr', 'list', 'review']],
  ['Check Out Pull Request Locally', 'gh pr checkout 42', 'GitHub Commands', 'Fetch and switch to PR #42 locally for testing.', 'Safe', 'All Linux', ['pr', 'checkout', 'test']],
  ['Check Pull Request CI Checks', 'gh pr checks', 'GitHub Commands', 'Monitor GitHub Actions status checks for the current branch PR.', 'Safe', 'All Linux', ['ci', 'checks', 'actions']],
  ['Merge Pull Request with Squash', 'gh pr merge 42 --squash --delete-branch', 'GitHub Commands', 'Squash-merge PR #42 and delete the remote feature branch.', 'Caution', 'All Linux', ['merge', 'squash', 'pr']],
  ['List Open GitHub Issues', 'gh issue list', 'GitHub Commands', 'View open issues, labels, and assignees for the current repo.', 'Safe', 'All Linux', ['issues', 'list', 'gh']],
  ['Create a New Issue from CLI', 'gh issue create --title "Bug report" --body "Steps to reproduce..."', 'GitHub Commands', 'File a new GitHub issue directly from the terminal.', 'Safe', 'All Linux', ['issue', 'create', 'bug']],
  ['Watch Latest GitHub Actions Run', 'gh run watch', 'GitHub Commands', 'Stream live CI/CD workflow progress in your terminal.', 'Safe', 'All Linux', ['actions', 'ci', 'watch'], { popular: true }],
  ['List Recent Workflow Runs', 'gh run list --limit 10', 'GitHub Commands', 'Show the 10 most recent GitHub Actions workflow runs and results.', 'Safe', 'All Linux', ['actions', 'runs', 'status']],
  ['View Failed Workflow Logs', 'gh run view --log-failed', 'GitHub Commands', 'Print only the failing step logs from a CI run.', 'Safe', 'All Linux', ['logs', 'failed', 'debug']],
  ['Open Current Repo in Browser', 'gh repo view --web', 'GitHub Commands', 'Open the current repository page in your default web browser.', 'Safe', 'All Linux', ['web', 'browser', 'repo']],
  ['Create a GitHub Release with Asset', 'gh release create v1.0.0 dist/app.tar.gz --generate-notes', 'GitHub Commands', 'Publish a tagged GitHub release with auto-generated changelog notes.', 'Caution', 'All Linux', ['release', 'tag', 'publish']],

  // =========================================================================
  // 47. Node.js & NPM (17)
  // =========================================================================
  ['Check Node.js & npm Versions', 'node -v && npm -v', 'Node.js & NPM', 'Print installed Node.js runtime and npm CLI versions.', 'Safe', 'All Linux', ['node', 'npm', 'version'], { beginnerFriendly: true, popular: true }],
  ['Initialize New package.json', 'npm init -y', 'Node.js & NPM', 'Create a default package.json manifest in the current project.', 'Safe', 'All Linux', ['init', 'package.json', 'npm'], { beginnerFriendly: true }],
  ['Install Project Dependencies', 'npm install', 'Node.js & NPM', 'Install all dependencies listed in package.json.', 'Safe', 'All Linux', ['install', 'deps', 'npm'], { beginnerFriendly: true, popular: true }],
  ['Clean Install from Lockfile (CI)', 'npm ci', 'Node.js & NPM', 'Perform a strict, reproducible install directly from package-lock.json.', 'Safe', 'All Linux', ['ci', 'lockfile', 'clean']],
  ['Install Package as Dev Dependency', 'npm install -D typescript vitest', 'Node.js & NPM', 'Add build or test packages under devDependencies.', 'Safe', 'All Linux', ['devDependencies', 'install', 'npm']],
  ['Run npm Script from package.json', 'npm run build', 'Node.js & NPM', 'Execute a named script such as dev, build, lint, or test.', 'Safe', 'All Linux', ['build', 'scripts', 'npm'], { beginnerFriendly: true, popular: true }],
  ['Run Package Binary Without Installing', 'npx create-vite@latest', 'Node.js & NPM', 'Download and execute a CLI tool on the fly using npx.', 'Safe', 'All Linux', ['npx', 'cli', 'execute']],
  ['Check Outdated Packages', 'npm outdated', 'Node.js & NPM', 'Compare installed package versions against current and latest releases.', 'Safe', 'All Linux', ['outdated', 'versions', 'npm']],
  ['Audit Dependencies for Vulnerabilities', 'npm audit', 'Node.js & NPM', 'Scan installed packages against known security advisories.', 'Safe', 'All Linux', ['security', 'audit', 'cve'], { popular: true }],
  ['List Globally Installed npm Tools', 'npm list -g --depth=0', 'Node.js & NPM', 'Show top-level npm CLI tools installed globally.', 'Safe', 'All Linux', ['global', 'list', 'npm']],
  ['Verify & Clean npm Cache', 'npm cache verify', 'Node.js & NPM', 'Verify integrity and garbage-collect unreferenced npm cache data.', 'Safe', 'All Linux', ['cache', 'clean', 'npm']],
  ['Switch Node Version with nvm', 'nvm use --lts', 'Node.js & NPM', 'Activate the latest Long Term Support Node.js release via nvm.', 'Safe', 'All Linux', ['nvm', 'lts', 'node']],
  ['Install Specific Node Version via nvm', 'nvm install 22', 'Node.js & NPM', 'Download and install Node.js v22 in user space without sudo.', 'Safe', 'All Linux', ['nvm', 'install', 'node']],
  ['Remove node_modules Cleanly', 'rm -rf node_modules', 'Node.js & NPM', 'Delete local project dependencies before a fresh reinstall.', 'Caution', 'All Linux', ['clean', 'node_modules', 'disk']],
  ['Inspect Package Metadata Before Install', 'npm view express version license', 'Node.js & NPM', 'Query latest version and license of an npm package without downloading.', 'Safe', 'All Linux', ['info', 'view', 'npm']],
  ['Run Node Script with Watch Mode', 'node --watch server.js', 'Node.js & NPM', 'Automatically restart a Node.js script when source files change.', 'Safe', 'All Linux', ['watch', 'dev', 'node']],
  ['Check Why a Package Is Installed', 'npm explain lodash', 'Node.js & NPM', 'Trace which parent dependencies pulled a specific package into tree.', 'Safe', 'All Linux', ['explain', 'tree', 'deps']],

  // =========================================================================
  // 48. Python & PIP (17)
  // =========================================================================
  ['Check Python 3 & Pip Versions', 'python3 --version && pip3 --version', 'Python & PIP', 'Display installed Python 3 interpreter and pip package manager versions.', 'Safe', 'All Linux', ['python', 'pip', 'version'], { beginnerFriendly: true, popular: true }],
  ['Create Isolated Virtual Environment', 'python3 -m venv .venv', 'Python & PIP', 'Create an isolated Python venv directory to avoid system conflicts.', 'Safe', 'All Linux', ['venv', 'environment', 'python'], { beginnerFriendly: true, popular: true }],
  ['Activate Virtual Environment', 'source .venv/bin/activate', 'Python & PIP', 'Enable the local .venv Python and pip in your current terminal.', 'Safe', 'All Linux', ['activate', 'venv', 'python'], { beginnerFriendly: true, popular: true }],
  ['Deactivate Virtual Environment', 'deactivate', 'Python & PIP', 'Exit the active Python virtual environment back to system shell.', 'Safe', 'All Linux', ['deactivate', 'venv', 'python'], { beginnerFriendly: true }],
  ['Install Packages Inside Active venv', 'pip install requests fastapi', 'Python & PIP', 'Install Python packages cleanly inside your active virtual environment.', 'Safe', 'All Linux', ['install', 'pip', 'packages']],
  ['Install From requirements.txt', 'pip install -r requirements.txt', 'Python & PIP', 'Install exact pinned dependencies listed in requirements.txt.', 'Safe', 'All Linux', ['requirements', 'pip', 'install'], { popular: true }],
  ['Freeze Installed Packages to File', 'pip freeze > requirements.txt', 'Python & PIP', 'Export current environment packages and versions into requirements.txt.', 'Safe', 'All Linux', ['freeze', 'export', 'pip']],
  ['List Installed Python Packages', 'pip list', 'Python & PIP', 'Show packages and versions installed in the current Python environment.', 'Safe', 'All Linux', ['list', 'packages', 'pip']],
  ['Check Outdated Python Packages', 'pip list --outdated', 'Python & PIP', 'Show installed packages that have newer versions on PyPI.', 'Safe', 'All Linux', ['outdated', 'updates', 'pip']],
  ['Upgrade Pip Inside Virtual Env', 'python3 -m pip install --upgrade pip', 'Python & PIP', 'Update pip itself inside the active virtual environment.', 'Safe', 'All Linux', ['upgrade', 'pip', 'python']],
  ['Install Standalone CLI Tool via pipx', 'pipx install black', 'Python & PIP', 'Install Python CLI apps in isolated environments accessible globally.', 'Safe', 'All Linux', ['pipx', 'cli', 'isolated']],
  ['Run Quick Local HTTP Server', 'python3 -m http.server 8000', 'Python & PIP', 'Serve files from the current directory over HTTP on port 8000.', 'Safe', 'All Linux', ['server', 'http', 'share'], { popular: true }],
  ['Format JSON Stdin with Python', 'echo \'{"a":1}\' | python3 -m json.tool', 'Python & PIP', 'Pretty-print JSON without needing jq installed.', 'Safe', 'All Linux', ['json', 'format', 'python']],
  ['Verify Dependency Conflicts', 'pip check', 'Python & PIP', 'Verify installed Python packages have compatible dependency versions.', 'Safe', 'All Linux', ['check', 'conflicts', 'pip']],
  ['Run Fast Python Test Suite (pytest)', 'pytest -v', 'Python & PIP', 'Discover and execute Python unit tests with verbose output.', 'Safe', 'All Linux', ['pytest', 'test', 'python']],
  ['Inspect Package Homepage & Deps', 'pip show numpy', 'Python & PIP', 'Display version, install path, and dependencies of an installed package.', 'Safe', 'All Linux', ['show', 'info', 'pip']],
  ['Run Python Module Directly', 'python3 -m timeit "sum(range(1000))"', 'Python & PIP', 'Benchmark small Python snippets quickly using built-in timeit.', 'Safe', 'All Linux', ['timeit', 'benchmark', 'python']],

  // =========================================================================
  // 49. Web Development (16)
  // =========================================================================
  ['Inspect HTTP Response Headers', 'curl -I https://example.com', 'Web Development', 'Fetch HTTP status code, caching headers, and server info without body.', 'Safe', 'All Linux', ['curl', 'headers', 'http'], { beginnerFriendly: true, popular: true }],
  ['Send JSON POST Request with curl', 'curl -X POST -H "Content-Type: application/json" -d \'{"name":"test"}\' http://localhost:3000/api/items', 'Web Development', 'Test a local or remote JSON REST API endpoint from terminal.', 'Safe', 'All Linux', ['api', 'post', 'json'], { popular: true }],
  ['Measure Request Timing Breakdown', 'curl -w "DNS: %{time_namelookup}s Connect: %{time_connect}s TTFB: %{time_starttransfer}s Total: %{time_total}s\\n" -o /dev/null -s https://example.com', 'Web Development', 'Measure DNS, TCP connect, TLS/TTFB, and total latency for an HTTP request.', 'Safe', 'All Linux', ['latency', 'ttfb', 'benchmark']],
  ['Check What Process Uses Port 3000', 'ss -lptn "sport = :3000"', 'Web Development', 'Identify which local server process is bound to port 3000.', 'Safe', 'All Linux', ['port', '3000', 'debug'], { popular: true }],
  ['Kill Process Listening on Port 3000', 'fuser -k 3000/tcp', 'Web Development', 'Stop a lingering dev server occupying TCP port 3000.', 'Caution', 'All Linux', ['fuser', 'port', 'kill']],
  ['Test Local Nginx Configuration', 'sudo nginx -t', 'Web Development', 'Validate Nginx virtual host config syntax before reloading.', 'Safe', 'All Linux', ['nginx', 'syntax', 'validate']],
  ['Follow HTTP Redirects Verbose', 'curl -ILv http://example.com', 'Web Development', 'Trace every 301/302 redirect hop and TLS handshake details.', 'Safe', 'All Linux', ['redirects', 'curl', 'debug']],
  ['Test WebSocket Endpoint (websocat)', 'websocat ws://localhost:3000/ws', 'Web Development', 'Connect interactively to a WebSocket server from the terminal.', 'Safe', 'All Linux', ['websocket', 'ws', 'test']],
  ['Watch API Endpoint Polling Every 2s', 'watch -n 2 "curl -s http://localhost:3000/health"', 'Web Development', 'Continuously poll a healthcheck endpoint during deployments.', 'Safe', 'All Linux', ['healthcheck', 'watch', 'api']],
  ['Encode String to Base64', 'printf "hello:secret" | base64', 'Web Development', 'Base64-encode credentials or payloads for HTTP headers.', 'Safe', 'All Linux', ['base64', 'encode', 'auth']],
  ['Decode Base64 String', 'echo "aGVsbG86c2VjcmV0" | base64 -d', 'Web Development', 'Decode a Base64-encoded token or payload.', 'Safe', 'All Linux', ['base64', 'decode', 'jwt']],
  ['Check CORS Response Headers', 'curl -I -X OPTIONS -H "Origin: http://localhost:3000" -H "Access-Control-Request-Method: POST" https://api.example.com', 'Web Development', 'Simulate a browser preflight CORS request and inspect allowed headers.', 'Safe', 'All Linux', ['cors', 'preflight', 'options']],
  ['Generate Self-Signed Dev TLS Cert', 'openssl req -x509 -newkey rsa:2048 -nodes -keyout dev.key -out dev.crt -days 365 -subj "/CN=localhost"', 'Web Development', 'Create a local localhost SSL certificate for HTTPS testing.', 'Safe', 'All Linux', ['tls', 'localhost', 'openssl']],
  ['Check gzip/brotli Compression Support', 'curl -H "Accept-Encoding: br,gzip" -I -s https://example.com | grep -i content-encoding', 'Web Development', 'Verify whether a web server serves Brotli or Gzip compressed assets.', 'Safe', 'All Linux', ['brotli', 'gzip', 'performance']],
  ['Benchmark Local Endpoint with ab', 'ab -n 200 -c 10 http://localhost:3000/', 'Web Development', 'Send 200 requests with 10 concurrent connections using ApacheBench.', 'Caution', 'All Linux', ['benchmark', 'load', 'http'], { riskWarning: 'Only load-test your own local or authorized servers.' }],
  ['Serve Static Site via Caddy File Server', 'caddy file-server --listen :8080 --browse', 'Web Development', 'Start a fast local static file server with directory browsing.', 'Safe', 'All Linux', ['caddy', 'static', 'server']],

  // =========================================================================
  // 50. Docker Commands (18)
  // =========================================================================
  ['List Running Containers', 'docker ps', 'Docker Commands', 'Display active Docker containers, uptime, ports, and names.', 'Safe', 'All Linux', ['docker', 'containers', 'ps'], { beginnerFriendly: true, popular: true }],
  ['List All Containers Including Stopped', 'docker ps -a', 'Docker Commands', 'Show both running and exited containers.', 'Safe', 'All Linux', ['containers', 'all', 'docker'], { beginnerFriendly: true }],
  ['List Local Docker Images', 'docker images', 'Docker Commands', 'Show downloaded/built Docker images, tags, and disk sizes.', 'Safe', 'All Linux', ['images', 'docker', 'size']],
  ['Build Image from Dockerfile', 'docker build -t my-app:latest .', 'Docker Commands', 'Build a container image using the Dockerfile in the current folder.', 'Safe', 'All Linux', ['build', 'dockerfile', 'image'], { popular: true }],
  ['Run Detached Container with Port Map', 'docker run -d --name web -p 8080:80 nginx:alpine', 'Docker Commands', 'Start an Nginx container in the background exposing port 8080.', 'Safe', 'All Linux', ['run', 'container', 'nginx'], { popular: true }],
  ['Open Interactive Shell in Container', 'docker exec -it web /bin/sh', 'Docker Commands', 'Attach an interactive terminal shell inside a running container.', 'Safe', 'All Linux', ['exec', 'shell', 'debug'], { popular: true }],
  ['Follow Container Logs Live', 'docker logs -f --tail 100 web', 'Docker Commands', 'Stream the latest 100 lines and live stdout/stderr of a container.', 'Safe', 'All Linux', ['logs', 'tail', 'docker'], { popular: true }],
  ['Stop & Remove Container', 'docker stop web && docker rm web', 'Docker Commands', 'Gracefully stop a running container and delete it.', 'Caution', 'All Linux', ['stop', 'remove', 'container']],
  ['Start Docker Compose Stack', 'docker compose up -d', 'Docker Commands', 'Build and start multi-container services defined in compose.yaml.', 'Safe', 'All Linux', ['compose', 'up', 'stack'], { popular: true }],
  ['Stop Docker Compose Stack', 'docker compose down', 'Docker Commands', 'Stop and remove containers and networks created by Compose.', 'Caution', 'All Linux', ['compose', 'down', 'stop']],
  ['Monitor Live Container CPU & RAM', 'docker stats', 'Docker Commands', 'Watch real-time CPU, memory, and network I/O for running containers.', 'Safe', 'All Linux', ['stats', 'monitor', 'cpu']],
  ['Inspect Docker Disk Usage', 'docker system df', 'Docker Commands', 'Show disk space consumed by images, containers, volumes, and build cache.', 'Safe', 'All Linux', ['disk', 'usage', 'df']],
  ['Prune Unused Containers & Dangling Images', 'docker system prune', 'Docker Commands', 'Reclaim disk space by removing stopped containers and dangling images.', 'Caution', 'All Linux', ['prune', 'cleanup', 'disk']],
  ['List Docker Volumes', 'docker volume ls', 'Docker Commands', 'Display persistent named volumes managed by Docker.', 'Safe', 'All Linux', ['volumes', 'storage', 'docker']],
  ['List Docker Networks', 'docker network ls', 'Docker Commands', 'Show bridge, host, and custom user-defined Docker networks.', 'Safe', 'All Linux', ['network', 'bridge', 'docker']],
  ['Inspect Container IP & Config JSON', 'docker inspect web', 'Docker Commands', 'Print detailed JSON configuration, mounts, env, and IP address.', 'Safe', 'All Linux', ['inspect', 'json', 'debug']],
  ['Pull Latest Image Version', 'docker pull postgres:16-alpine', 'Docker Commands', 'Download an image tag from Docker Hub without starting a container.', 'Safe', 'All Linux', ['pull', 'registry', 'image']],
  ['Copy File Out of Container', 'docker cp web:/etc/nginx/nginx.conf ./nginx.conf', 'Docker Commands', 'Copy files between a container and your local filesystem.', 'Safe', 'All Linux', ['copy', 'cp', 'container']],

  // =========================================================================
  // 51. Virtual Machines (16)
  // =========================================================================
  ['List All Libvirt/KVM Virtual Machines', 'virsh list --all', 'Virtual Machines', 'Display running and shut-off KVM virtual machines.', 'Safe', 'All Linux', ['kvm', 'virsh', 'vm'], { popular: true }],
  ['Start a KVM Virtual Machine', 'virsh start ubuntu-vm', 'Virtual Machines', 'Boot a defined libvirt virtual machine.', 'Safe', 'All Linux', ['start', 'virsh', 'kvm']],
  ['Gracefully Shut Down KVM VM', 'virsh shutdown ubuntu-vm', 'Virtual Machines', 'Send an ACPI power-off signal to shut down a guest OS cleanly.', 'Safe', 'All Linux', ['shutdown', 'acpi', 'virsh']],
  ['Force Power Off Hung VM', 'virsh destroy ubuntu-vm', 'Virtual Machines', 'Immediately pull virtual power on an unresponsive VM (does not delete disk).', 'Caution', 'All Linux', ['force-off', 'virsh', 'kvm']],
  ['Attach to VM Serial Console', 'virsh console ubuntu-vm', 'Virtual Machines', 'Connect directly to a headless VM serial console (Ctrl+] to exit).', 'Safe', 'All Linux', ['console', 'serial', 'virsh']],
  ['Create VM Snapshot', 'virsh snapshot-create-as ubuntu-vm --name "pre-upgrade"', 'Virtual Machines', 'Save a point-in-time snapshot of VM disk and state.', 'Safe', 'All Linux', ['snapshot', 'backup', 'virsh']],
  ['List VM Snapshots', 'virsh snapshot-list ubuntu-vm', 'Virtual Machines', 'View existing snapshots for a KVM virtual machine.', 'Safe', 'All Linux', ['snapshots', 'list', 'virsh']],
  ['Check KVM Kernel Acceleration', 'kvm-ok', 'Virtual Machines', 'Verify /dev/kvm exists and hardware virtualization is usable.', 'Safe', 'Ubuntu / Debian', ['kvm', 'hardware', 'check'], { beginnerFriendly: true }],
  ['Create QCOW2 Virtual Disk Image', 'qemu-img create -f qcow2 vm-disk.qcow2 30G', 'Virtual Machines', 'Create a dynamically growing 30GB QEMU/KVM virtual disk.', 'Safe', 'All Linux', ['qemu-img', 'qcow2', 'disk']],
  ['Inspect Virtual Disk Info', 'qemu-img info vm-disk.qcow2', 'Virtual Machines', 'Check virtual size, actual disk size, and backing file of a VM image.', 'Safe', 'All Linux', ['qemu-img', 'info', 'disk']],
  ['Resize QCOW2 Virtual Disk', 'qemu-img resize vm-disk.qcow2 +10G', 'Virtual Machines', 'Expand a virtual machine disk image by 10GB.', 'Caution', 'All Linux', ['resize', 'qcow2', 'qemu']],
  ['List VirtualBox VMs', 'VBoxManage list vms', 'Virtual Machines', 'Print names and UUIDs of all registered VirtualBox VMs.', 'Safe', 'All Linux', ['virtualbox', 'vboxmanage', 'list']],
  ['List Running VirtualBox VMs', 'VBoxManage list runningvms', 'Virtual Machines', 'Show VirtualBox VMs currently powered on.', 'Safe', 'All Linux', ['virtualbox', 'running', 'vms']],
  ['Start VirtualBox VM Headless', 'VBoxManage startvm "LinuxTest" --type headless', 'Virtual Machines', 'Boot a VirtualBox VM in the background without opening a GUI window.', 'Safe', 'All Linux', ['headless', 'virtualbox', 'start']],
  ['Show Libvirt Virtual Networks', 'virsh net-list --all', 'Virtual Machines', 'List virtual NAT/bridge networks managed by libvirt.', 'Safe', 'All Linux', ['network', 'nat', 'virsh']],
  ['Check Guest VM IP Leases', 'virsh net-dhcp-leases default', 'Virtual Machines', 'Display DHCP IP addresses assigned to running KVM virtual machines.', 'Safe', 'All Linux', ['dhcp', 'ip', 'virsh']],

  // =========================================================================
  // 52. Disk Cleanup (16)
  // =========================================================================
  ['Clean Unused APT Dependencies & Cache', 'sudo apt autoremove --purge && sudo apt autoclean', 'Disk Cleanup', 'Remove orphaned packages, purge their configs, and clear old .deb cache.', 'Caution', 'Ubuntu / Debian', ['apt', 'cleanup', 'autoremove'], { popular: true }],
  ['Find Largest Directories Under Home', 'du -h --max-depth=1 ~ | sort -hr', 'Disk Cleanup', 'Identify which folders inside your home directory consume the most space.', 'Safe', 'All Linux', ['home', 'du', 'space'], { beginnerFriendly: true, popular: true }],
  ['Vacuum Systemd Logs Older Than 7 Days', 'sudo journalctl --vacuum-time=7d', 'Disk Cleanup', 'Delete archived systemd journal logs older than one week.', 'Safe', 'Systemd / Modern Linux', ['journalctl', 'logs', 'cleanup'], { popular: true }],
  ['Clear User Thumbnail Cache', 'rm -rf ~/.cache/thumbnails/*', 'Disk Cleanup', 'Delete cached desktop file manager image thumbnails safely.', 'Safe', 'All Linux', ['thumbnails', 'cache', 'clean'], { beginnerFriendly: true }],
  ['Inspect User ~/.cache Folder Sizes', 'du -sh ~/.cache/* | sort -hr | head -n 15', 'Disk Cleanup', 'See which apps (browsers, pip, npm, yarn) store the largest caches.', 'Safe', 'All Linux', ['cache', 'audit', 'sizes']],
  ['Purge Residual Config Packages', 'sudo apt purge $(dpkg -l | awk "/^rc/ {print $2}")', 'Disk Cleanup', 'Clean up leftover /etc configuration files from already-removed packages.', 'Caution', 'Ubuntu / Debian', ['rc', 'purge', 'dpkg']],
  ['Empty User Trash from Terminal', 'rm -rf ~/.local/share/Trash/files/* ~/.local/share/Trash/info/*', 'Disk Cleanup', 'Permanently empty your desktop Trash directory.', 'Caution', 'All Linux', ['trash', 'empty', 'cleanup'], { riskWarning: 'Files in Trash will be permanently deleted.' }],
  ['Remove Unused Flatpak Runtimes', 'flatpak uninstall --unused -y', 'Disk Cleanup', 'Free gigabytes of old Flatpak runtime versions safely.', 'Safe', 'All Linux', ['flatpak', 'unused', 'cleanup']],
  ['Clean Disabled Snap Revisions Script', 'snap list --all | awk "/disabled/{print $1, $3}" | while read snapname revision; do sudo snap remove "$snapname" --revision="$revision"; done', 'Disk Cleanup', 'Remove disabled older Snap revisions occupying loop space.', 'Caution', 'Ubuntu / Debian', ['snap', 'revisions', 'cleanup']],
  ['Prune Unused Docker Build Cache', 'docker builder prune -f', 'Disk Cleanup', 'Clear dangling Docker BuildKit cache layers to reclaim disk space.', 'Caution', 'All Linux', ['docker', 'cache', 'prune']],
  ['Clear Python pip Download Cache', 'pip cache purge', 'Disk Cleanup', 'Delete cached Python wheel archives stored by pip.', 'Safe', 'All Linux', ['pip', 'cache', 'python']],
  ['Clean npm Cache', 'npm cache clean --force', 'Disk Cleanup', 'Clear downloaded npm tarball cache inside ~/.npm.', 'Safe', 'All Linux', ['npm', 'cache', 'node']],
  ['Find Old Large Log Files in /var/log', 'sudo find /var/log -type f -size +50M -ls', 'Disk Cleanup', 'Locate oversized system logs inside /var/log.', 'Safe', 'All Linux', ['logs', 'large', 'var']],
  ['Truncate Oversized Log Without Deleting', 'sudo truncate -s 0 /var/log/large.log', 'Disk Cleanup', 'Empty a log file to 0 bytes safely while keeping open file descriptors intact.', 'Caution', 'All Linux', ['truncate', 'log', 'zero']],
  ['Check Unused Old Kernel Images', 'dpkg -l "linux-image-[0-9]*" | grep ^ii', 'Disk Cleanup', 'List installed kernel packages to verify old kernels are cleaned up.', 'Safe', 'Ubuntu / Debian', ['kernels', 'boot', 'cleanup']],
  ['BleachBit CLI Preview (Dry Run)', 'bleachbit --preview --preset', 'Disk Cleanup', 'Preview junk files and caches detected by BleachBit without deleting.', 'Safe', 'All Linux', ['bleachbit', 'preview', 'clean']],

  // =========================================================================
  // 53. Power Management (16)
  // =========================================================================
  ['Shut Down Computer Immediately', 'sudo shutdown -h now', 'Power Management', 'Sync disks, stop services cleanly, and power off the machine.', 'Caution', 'All Linux', ['shutdown', 'poweroff', 'halt'], { beginnerFriendly: true, popular: true }],
  ['Schedule Shutdown in 30 Minutes', 'sudo shutdown -h +30', 'Power Management', 'Power off the system automatically after 30 minutes.', 'Caution', 'All Linux', ['timer', 'shutdown', 'schedule']],
  ['Cancel Pending Scheduled Shutdown', 'sudo shutdown -c', 'Power Management', 'Abort a scheduled shutdown or reboot before it triggers.', 'Safe', 'All Linux', ['cancel', 'shutdown', 'abort'], { beginnerFriendly: true }],
  ['Reboot Computer Cleanly', 'sudo systemctl reboot', 'Power Management', 'Gracefully restart the Linux system.', 'Caution', 'Systemd / Modern Linux', ['reboot', 'restart', 'systemd'], { beginnerFriendly: true, popular: true }],
  ['Suspend Laptop to RAM (Sleep)', 'systemctl suspend', 'Power Management', 'Put the system into low-power sleep state immediately.', 'Safe', 'Systemd / Modern Linux', ['sleep', 'suspend', 'ram'], { beginnerFriendly: true }],
  ['Hibernate System to Disk', 'systemctl hibernate', 'Power Management', 'Save RAM state to swap and power off completely (requires sized swap).', 'Caution', 'Systemd / Modern Linux', ['hibernate', 'swap', 'power']],
  ['Check Active Power Profile', 'powerprofilesctl get', 'Power Management', 'Show whether power-profiles-daemon is on power-saver, balanced, or performance.', 'Safe', 'All Linux', ['power-profile', 'battery', 'performance'], { popular: true }],
  ['Switch to Power Saver Profile', 'powerprofilesctl set power-saver', 'Power Management', 'Reduce CPU boost and screen power to maximize laptop battery life.', 'Safe', 'All Linux', ['battery', 'power-saver', 'laptop']],
  ['Switch to Performance Profile', 'powerprofilesctl set performance', 'Power Management', 'Maximize CPU performance when plugged into AC power.', 'Safe', 'All Linux', ['performance', 'ac', 'turbo']],
  ['Check TLP Battery & Power Settings', 'sudo tlp-stat -b', 'Power Management', 'Inspect detailed battery charge thresholds, voltage, and health via TLP.', 'Safe', 'All Linux', ['tlp', 'battery', 'thinkpad']],
  ['Monitor Real-Time Wattage Draw (powertop)', 'sudo powertop', 'Power Management', 'Measure laptop power draw in Watts and inspect wakeups per second.', 'Safe', 'All Linux', ['powertop', 'watts', 'battery'], { popular: true }],
  ['Reboot Directly Into UEFI/BIOS Setup', 'sudo systemctl reboot --firmware-setup', 'Power Management', 'Reboot straight into the motherboard UEFI/BIOS configuration screen.', 'Caution', 'Systemd / Modern Linux', ['bios', 'uefi', 'reboot'], { popular: true }],
  ['Check Wake-on-LAN & ACPI Wakeup Sources', 'cat /proc/acpi/wakeup', 'Power Management', 'See which USB, PCIe, or LID devices are allowed to wake a sleeping PC.', 'Safe', 'All Linux', ['wakeup', 'sleep', 'acpi']],
  ['Check Suspend Sleep Modes Supported', 'cat /sys/power/mem_sleep', 'Power Management', 'Verify whether s2idle (modern standby) or deep (S3) sleep is active.', 'Safe', 'All Linux', ['s3', 's2idle', 'sleep']],
  ['Check Power Button & Lid Close Policy', 'grep -E "HandlePowerKey|HandleLidSwitch" /etc/systemd/logind.conf', 'Power Management', 'Inspect what systemd-logind does when closing laptop lid or pressing power.', 'Safe', 'Systemd / Modern Linux', ['lid', 'logind', 'laptop']],
  ['Schedule Automatic Wakeup Alarm (rtcwake)', 'sudo rtcwake -m mem -s 3600', 'Power Management', 'Suspend to RAM now and automatically wake up via hardware RTC in 1 hour.', 'Caution', 'All Linux', ['rtcwake', 'alarm', 'suspend']],

  // =========================================================================
  // 54. System Monitoring (17)
  // =========================================================================
  ['Modern Resource Monitor (btop)', 'btop', 'System Monitoring', 'Launch a fast, crisp terminal monitor showing CPU, RAM, disk, and network.', 'Safe', 'All Linux', ['btop', 'monitor', 'cpu'], { beginnerFriendly: true, popular: true }],
  ['All-in-One System Monitor (glances)', 'glances', 'System Monitoring', 'Display CPU, memory, swap, disk I/O, network, and alerts in one view.', 'Safe', 'All Linux', ['glances', 'telemetry', 'monitor']],
  ['Monitor Disk I/O Per Process (iotop)', 'sudo iotop -o', 'System Monitoring', 'Show only processes actively reading or writing to storage right now.', 'Safe', 'All Linux', ['iotop', 'disk', 'io'], { popular: true }],
  ['All-in-One System Activity (dstat/dool)', 'dool -cdngy', 'System Monitoring', 'Stream 1-second columns for CPU, disk, network, paging, and interrupts.', 'Safe', 'All Linux', ['dstat', 'dool', 'live']],
  ['Inspect Historical System Stats (sar)', 'sar -u 1 5', 'System Monitoring', 'Sample CPU utilization or query historical sysstat logs.', 'Safe', 'All Linux', ['sar', 'sysstat', 'history']],
  ['Watch Command Output Every 2s', 'watch -n 2 "df -h && free -h"', 'System Monitoring', 'Repeatedly execute any command and highlight changes every 2 seconds.', 'Safe', 'All Linux', ['watch', 'refresh', 'monitor'], { beginnerFriendly: true }],
  ['Check Pressure Stall Information (PSI)', 'cat /proc/pressure/cpu /proc/pressure/memory /proc/pressure/io', 'System Monitoring', 'Read Linux kernel PSI metrics showing real resource contention delays.', 'Safe', 'All Linux', ['psi', 'pressure', 'bottleneck']],
  ['Monitor Open File Descriptors Count', 'cat /proc/sys/fs/file-nr', 'System Monitoring', 'Check allocated vs maximum system-wide open file handles.', 'Safe', 'All Linux', ['file-descriptors', 'limits', 'proc']],
  ['Inspect Context Switches & Interrupts', 'vmstat -w 1 5', 'System Monitoring', 'Monitor runnable processes, memory swap, I/O wait, and CPU switches in wide format.', 'Safe', 'All Linux', ['vmstat', 'context-switch', 'cpu']],
  ['Monitor Per-Process CPU/RAM Live (pidstat)', 'pidstat -urd 1 5', 'System Monitoring', 'Track CPU, memory, and disk activity of processes over 5 samples.', 'Safe', 'All Linux', ['pidstat', 'sysstat', 'process']],
  ['List All Open Network Sockets & Files', 'lsof -i', 'System Monitoring', 'Display every process currently holding an open network socket.', 'Safe', 'All Linux', ['lsof', 'sockets', 'network']],
  ['Check Thermal Throttling Events', 'dmesg | grep -i -E "thermal|throttl"', 'System Monitoring', 'Verify whether CPU overheating triggered frequency throttling.', 'Safe', 'All Linux', ['thermal', 'throttle', 'cpu']],
  ['Monitor GPU Frequency & Power (AMD)', 'watch -n 1 cat /sys/class/drm/card0/device/gpu_busy_percent', 'System Monitoring', 'Live-monitor AMD GPU busy percentage via sysfs.', 'Safe', 'All Linux', ['amd', 'gpu', 'sysfs']],
  ['Check Zombie Processes Count', 'ps aux | awk \'$8 ~ /Z/ {print}\'', 'System Monitoring', 'Detect any defunct zombie processes waiting on parent cleanup.', 'Safe', 'All Linux', ['zombie', 'ps', 'defunct']],
  ['Check System Entropy Pool Level', 'cat /proc/sys/kernel/random/entropy_avail', 'System Monitoring', 'Inspect available kernel cryptographic randomness bits.', 'Safe', 'All Linux', ['entropy', 'random', 'kernel']],
  ['Measure Exact Command Execution Time', 'time find /usr -name "*.so" >/dev/null', 'System Monitoring', 'Measure real wall-clock, user CPU, and kernel sys time of a command.', 'Safe', 'All Linux', ['time', 'benchmark', 'duration'], { beginnerFriendly: true }],
  ['Monitor Disk Queue Latency (ioping)', 'ioping -c 5 .', 'System Monitoring', 'Measure real-time disk seek and write latency like ping for storage.', 'Safe', 'All Linux', ['latency', 'ssd', 'ioping']],

  // =========================================================================
  // 55. Network Diagnostics (17)
  // =========================================================================
  ['Combine Ping & Traceroute (mtr)', 'mtr -rwc 10 1.1.1.1', 'Network Diagnostics', 'Diagnose packet loss and latency at every router hop simultaneously.', 'Safe', 'All Linux', ['mtr', 'packet-loss', 'latency'], { popular: true }],
  ['Trace Network Path (traceroute)', 'traceroute 1.1.1.1', 'Network Diagnostics', 'Show every intermediate router hop between your PC and destination.', 'Safe', 'All Linux', ['traceroute', 'hops', 'routing'], { beginnerFriendly: true }],
  ['Trace Path Without Root (tracepath)', 'tracepath example.com', 'Network Diagnostics', 'Trace network path and discover Path MTU without requiring sudo.', 'Safe', 'All Linux', ['tracepath', 'mtu', 'routing']],
  ['Test Open TCP Port with Netcat', 'nc -zv 192.168.1.1 443', 'Network Diagnostics', 'Verify quickly whether a remote TCP port is open and reachable.', 'Safe', 'All Linux', ['nc', 'netcat', 'port-check'], { popular: true }],
  ['Scan Open Ports on Localhost', 'nmap -sT localhost', 'Network Diagnostics', 'Audit which TCP ports are openly accepting connections on your own machine.', 'Safe', 'All Linux', ['nmap', 'audit', 'localhost']],
  ['Capture Packets on Interface (tcpdump)', 'sudo tcpdump -i any -n port 80 -c 20', 'Network Diagnostics', 'Capture 20 live HTTP packets for network protocol debugging.', 'Caution', 'All Linux', ['tcpdump', 'packets', 'debug']],
  ['Check Interface Packet Errors & Drops', 'ip -s link show', 'Network Diagnostics', 'Inspect RX/TX byte counters, dropped packets, and CRC errors.', 'Safe', 'All Linux', ['drops', 'errors', 'nic']],
  ['Test Internet Bandwidth from CLI', 'speedtest-cli', 'Network Diagnostics', 'Measure download, upload, and ping speed directly from terminal.', 'Safe', 'All Linux', ['speedtest', 'bandwidth', 'internet'], { beginnerFriendly: true }],
  ['Test LAN Throughput Between Two PCs', 'iperf3 -c 192.168.1.50', 'Network Diagnostics', 'Benchmark local Gigabit/Wi-Fi throughput to an iperf3 server.', 'Safe', 'All Linux', ['iperf3', 'lan', 'throughput']],
  ['Discover Devices on Local LAN', 'arp-scan --localnet', 'Network Diagnostics', 'List IP and MAC addresses of devices responding on your local subnet.', 'Safe', 'All Linux', ['arp', 'lan', 'devices']],
  ['Test TCP Connection in Pure Bash', 'timeout 3 bash -c "</dev/tcp/1.1.1.1/443" && echo "Reachable"', 'Network Diagnostics', 'Check TCP port reachability with zero extra tools installed.', 'Safe', 'All Linux', ['bash', 'tcp', 'port']],
  ['Monitor Active Network Connections Live', 'sudo ss -tipn', 'Network Diagnostics', 'Inspect TCP timers, congestion window, and RTT per connection.', 'Safe', 'All Linux', ['ss', 'rtt', 'tcp']],
  ['Check Path MTU & Fragmentation', 'ping -M do -s 1472 -c 3 1.1.1.1', 'Network Diagnostics', 'Verify standard 1500-byte Ethernet MTU works without packet fragmentation.', 'Safe', 'All Linux', ['mtu', 'vpn', 'fragmentation']],
  ['Inspect Firewall Netfilter Conntrack', 'sudo conntrack -L | head -n 20', 'Network Diagnostics', 'View active NAT and stateful firewall connection tracking entries.', 'Safe', 'All Linux', ['conntrack', 'nat', 'firewall']],
  ['Check DNS Over HTTPS / TLS Port 853', 'nc -zv 1.1.1.1 853', 'Network Diagnostics', 'Verify if outbound DNS-over-TLS port 853 is allowed on your network.', 'Safe', 'All Linux', ['dot', 'dns', 'port']],
  ['Capture DNS Traffic Only', 'sudo tcpdump -i any -n port 53 -c 15', 'Network Diagnostics', 'Watch real-time DNS queries and responses leaving your machine.', 'Safe', 'All Linux', ['dns', 'tcpdump', 'debug']],
  ['Check Wi-Fi/Ethernet Driver Ring Buffers', 'ethtool -g eth0', 'Network Diagnostics', 'Inspect RX/TX hardware ring buffer sizes on a network card.', 'Safe', 'All Linux', ['ethtool', 'buffer', 'nic']],

  // =========================================================================
  // 56. File Transfer (16)
  // =========================================================================
  ['Copy File to Remote Server via SCP', 'scp local.zip user@server:/home/user/', 'File Transfer', 'Securely transfer a local file to a remote Linux host over SSH.', 'Safe', 'All Linux', ['scp', 'upload', 'ssh'], { beginnerFriendly: true, popular: true }],
  ['Download File from Remote Server via SCP', 'scp user@server:/var/log/app.log ./', 'File Transfer', 'Securely copy a file from a remote server to your current folder.', 'Safe', 'All Linux', ['scp', 'download', 'ssh'], { beginnerFriendly: true }],
  ['Copy Entire Folder via SCP', 'scp -r ./dist user@server:/var/www/site/', 'File Transfer', 'Recursively upload a directory over SSH.', 'Safe', 'All Linux', ['scp', 'folder', 'recursive']],
  ['Transfer Resume-Capable Files with rsync', 'rsync -avzP -e ssh bigfile.iso user@server:/tmp/', 'File Transfer', 'Transfer large files over SSH with compression, progress, and resume.', 'Safe', 'All Linux', ['rsync', 'ssh', 'resume'], { popular: true }],
  ['Open Interactive SFTP Session', 'sftp user@server', 'File Transfer', 'Browse, upload (put), and download (get) remote files interactively over SSH.', 'Safe', 'All Linux', ['sftp', 'interactive', 'ssh'], { beginnerFriendly: true }],
  ['Download File with curl', 'curl -LO https://example.com/archive.tar.gz', 'File Transfer', 'Download a URL saving with its remote filename and following redirects.', 'Safe', 'All Linux', ['curl', 'download', 'url'], { beginnerFriendly: true, popular: true }],
  ['Download & Resume Interrupted File (wget)', 'wget -c https://example.com/linux.iso', 'File Transfer', 'Download a file and automatically resume if the connection drops.', 'Safe', 'All Linux', ['wget', 'resume', 'iso'], { beginnerFriendly: true, popular: true }],
  ['Mirror Static Website Assets (wget)', 'wget --mirror --convert-links --page-requisites https://docs.example.com', 'File Transfer', 'Create a local offline copy of a documentation website.', 'Caution', 'All Linux', ['wget', 'mirror', 'offline']],
  ['Send File Over Local LAN with croc', 'croc send backup.zip', 'File Transfer', 'Transfer files peer-to-peer with end-to-end encryption using a code phrase.', 'Safe', 'All Linux', ['croc', 'p2p', 'share']],
  ['Share Local Folder Temporarily Over HTTP', 'python3 -m http.server 8080 --bind 0.0.0.0', 'File Transfer', 'Allow devices on your LAN to download files from the current directory.', 'Caution', 'All Linux', ['http', 'lan', 'share'], { riskWarning: 'Anyone on the same local network can read files in the served directory.' }],
  ['Mount Remote Server Folder via SSHFS', 'sshfs user@server:/home/user/projects ~/mnt_remote', 'File Transfer', 'Mount a remote SSH directory locally so file managers can browse it.', 'Safe', 'All Linux', ['sshfs', 'mount', 'remote']],
  ['Unmount SSHFS Remote Folder', 'fusermount3 -u ~/mnt_remote', 'File Transfer', 'Safely unmount a mounted SSHFS directory.', 'Safe', 'All Linux', ['sshfs', 'unmount', 'fuse']],
  ['Download With Progress Bar in curl', 'curl -L -# -o file.zip https://example.com/file.zip', 'File Transfer', 'Download a file showing a clean terminal progress bar.', 'Safe', 'All Linux', ['curl', 'progress', 'download']],
  ['Download Using Multi-Connection aria2c', 'aria2c -x 8 -s 8 https://example.com/large.iso', 'File Transfer', 'Accelerate large ISO downloads using 8 parallel connections.', 'Safe', 'All Linux', ['aria2', 'parallel', 'fast']],
  ['Rsync Over Custom SSH Port', 'rsync -avz -e "ssh -p 2222" ./data/ user@server:/backup/', 'File Transfer', 'Sync files with rsync when the remote SSH server uses a custom port.', 'Safe', 'All Linux', ['rsync', 'port', 'ssh']],
  ['Upload File with curl Multipart Form', 'curl -F "file=@report.pdf" https://api.example.com/upload', 'File Transfer', 'POST a local file using multipart/form-data.', 'Safe', 'All Linux', ['upload', 'multipart', 'curl']],

  // =========================================================================
  // 57. Cron Jobs & Scheduling (16)
  // =========================================================================
  ['Edit Personal Crontab', 'crontab -e', 'Cron Jobs & Scheduling', 'Open your user cron schedule in the default editor.', 'Safe', 'All Linux', ['cron', 'schedule', 'edit'], { beginnerFriendly: true, popular: true }],
  ['List Scheduled User Cron Jobs', 'crontab -l', 'Cron Jobs & Scheduling', 'Print all active recurring cron jobs for the current user.', 'Safe', 'All Linux', ['cron', 'list', 'tasks'], { beginnerFriendly: true, popular: true }],
  ['Remove All User Cron Jobs', 'crontab -r', 'Cron Jobs & Scheduling', 'Delete the entire crontab for the current user.', 'Caution', 'All Linux', ['cron', 'delete', 'clear'], { riskWarning: 'Removes all scheduled jobs without confirmation; use crontab -i -r to prompt.' }],
  ['Run Script Daily at 2:30 AM (Cron Syntax)', '30 2 * * * /home/user/scripts/backup.sh >> /home/user/backup.log 2>&1', 'Cron Jobs & Scheduling', 'Example cron line executing a script every morning at 02:30.', 'Safe', 'All Linux', ['daily', 'syntax', 'cron']],
  ['Run Script Every System Reboot', '@reboot /home/user/scripts/startup.sh', 'Cron Jobs & Scheduling', 'Cron shorthand that executes a command once after each boot.', 'Safe', 'All Linux', ['reboot', 'startup', 'cron']],
  ['Run Script Every 15 Minutes', '*/15 * * * * /usr/local/bin/check.sh', 'Cron Jobs & Scheduling', 'Execute a command every 15 minutes around the clock.', 'Safe', 'All Linux', ['interval', '15min', 'cron']],
  ['Inspect System-Wide Cron Directories', 'ls -la /etc/cron.daily /etc/cron.hourly /etc/cron.weekly', 'Cron Jobs & Scheduling', 'View scheduled maintenance scripts run automatically by root.', 'Safe', 'All Linux', ['cron.daily', 'system', 'etc']],
  ['Schedule One-Time Job with at', 'echo "notify-send \'Break time!\'" | at now + 20 minutes', 'Cron Jobs & Scheduling', 'Schedule a single command to execute once in 20 minutes.', 'Safe', 'All Linux', ['at', 'once', 'timer']],
  ['List Pending at Jobs', 'atq', 'Cron Jobs & Scheduling', 'Display queued one-time jobs scheduled with the at command.', 'Safe', 'All Linux', ['atq', 'queue', 'jobs']],
  ['Delete Queued at Job', 'atrm 3', 'Cron Jobs & Scheduling', 'Cancel queued one-time job #3 from atq.', 'Safe', 'All Linux', ['atrm', 'cancel', 'at']],
  ['Check Cron Execution Logs', 'journalctl -u cron -n 40', 'Cron Jobs & Scheduling', 'Verify whether scheduled cron jobs ran and inspect any errors.', 'Safe', 'Ubuntu / Debian', ['logs', 'cron', 'debug'], { popular: true }],
  ['Run Transient Task via systemd-run', 'systemd-run --on-active=10m --user /path/to/script.sh', 'Cron Jobs & Scheduling', 'Schedule a one-off user task in 10 minutes using systemd timers.', 'Safe', 'Systemd / Modern Linux', ['systemd-run', 'timer', 'user']],
  ['Inspect Systemd Timer Calendar Schedule', 'systemd-analyze calendar "Mon..Fri *-*-* 09:00:00"', 'Cron Jobs & Scheduling', 'Test and verify when a systemd OnCalendar expression will next fire.', 'Safe', 'Systemd / Modern Linux', ['calendar', 'systemd', 'test']],
  ['Check Cron Service Status', 'systemctl status cron', 'Cron Jobs & Scheduling', 'Confirm the cron daemon is active and running.', 'Safe', 'Ubuntu / Debian', ['status', 'cron', 'daemon']],
  ['Run Periodic Command with Watch', 'watch -n 5 date', 'Cron Jobs & Scheduling', 'Execute a command repeatedly in the foreground every 5 seconds.', 'Safe', 'All Linux', ['watch', 'loop', 'periodic']],
  ['Inspect Anacron Timestamp Files', 'ls -la /var/spool/anacron/', 'Cron Jobs & Scheduling', 'Check last run dates for desktop daily/weekly catch-up cron jobs.', 'Safe', 'All Linux', ['anacron', 'laptop', 'schedule']],

  // =========================================================================
  // 58. Environment Variables (16)
  // =========================================================================
  ['Print All Environment Variables', 'env', 'Environment Variables', 'Display all exported environment variables in the current shell.', 'Safe', 'All Linux', ['env', 'variables', 'all'], { beginnerFriendly: true, popular: true }],
  ['Print Formatted PATH Directories', 'echo "$PATH" | tr ":" "\\n"', 'Environment Variables', 'List every directory in $PATH on its own readable line.', 'Safe', 'All Linux', ['path', 'readable', 'tr'], { popular: true }],
  ['Export Variable for Child Processes', 'export NODE_ENV=production', 'Environment Variables', 'Set an environment variable and pass it to programs launched from this shell.', 'Safe', 'All Linux', ['export', 'var', 'shell'], { beginnerFriendly: true }],
  ['Set Variable for Single Command Only', 'DEBUG=true npm start', 'Environment Variables', 'Pass an environment variable to one command without polluting the shell.', 'Safe', 'All Linux', ['inline', 'env', 'scoped'], { popular: true }],
  ['Append Folder to PATH Safely', 'export PATH="$HOME/.local/bin:$PATH"', 'Environment Variables', 'Prepend user local bin folder to PATH for custom scripts and pipx tools.', 'Safe', 'All Linux', ['path', 'bin', 'local']],
  ['Unset an Environment Variable', 'unset MY_TEMP_VAR', 'Environment Variables', 'Remove a variable from the current shell environment.', 'Safe', 'All Linux', ['unset', 'remove', 'var']],
  ['Load Variables from .env File', 'set -a && source .env && set +a', 'Environment Variables', 'Export all KEY=VALUE pairs defined in a .env file into the shell.', 'Safe', 'All Linux', ['dotenv', 'source', 'load']],
  ['Inspect Environment of Running Process', 'sudo cat /proc/$(pgrep -n nginx)/environ | tr "\\0" "\\n"', 'Environment Variables', 'View exact environment variables seen by a running daemon.', 'Caution', 'All Linux', ['proc', 'environ', 'debug']],
  ['Run Command in Clean Empty Environment', 'env -i PATH=/usr/bin:/bin bash --noprofile --norc', 'Environment Variables', 'Test scripts in a sanitized environment free of personal variables.', 'Safe', 'All Linux', ['clean', 'isolated', 'env']],
  ['Show XDG User Directories', 'env | grep XDG_', 'Environment Variables', 'Display standard desktop config, cache, data, and runtime paths.', 'Safe', 'All Linux', ['xdg', 'desktop', 'paths']],
  ['Check Default Text Editor Variable', 'echo "EDITOR=$EDITOR VISUAL=$VISUAL"', 'Environment Variables', 'Inspect which editor programs like git and crontab will launch.', 'Safe', 'All Linux', ['editor', 'visual', 'config'], { beginnerFriendly: true }],
  ['Show Current User Home & Shell Vars', 'printf "USER=%s\\nHOME=%s\\nSHELL=%s\\n" "$USER" "$HOME" "$SHELL"', 'Environment Variables', 'Print core identity and home path variables cleanly.', 'Safe', 'All Linux', ['user', 'home', 'shell']],
  ['Inspect System-Wide Environment File', 'cat /etc/environment', 'Environment Variables', 'View global environment variables loaded at login across all users.', 'Safe', 'All Linux', ['etc', 'global', 'env']],
  ['Inspect Systemd Manager Environment', 'systemctl --user show-environment', 'Environment Variables', 'List environment variables inherited by user-level systemd services.', 'Safe', 'Systemd / Modern Linux', ['systemd', 'user', 'env']],
  ['Print Sorted Environment Variables', 'printenv | sort', 'Environment Variables', 'List all environment variables sorted alphabetically.', 'Safe', 'All Linux', ['printenv', 'sort', 'list']],
  ['Check Language & Encoding Locale Var', 'echo "LANG=$LANG LC_ALL=$LC_ALL"', 'Environment Variables', 'Verify UTF-8 locale environment configuration.', 'Safe', 'All Linux', ['lang', 'utf8', 'locale']],

  // =========================================================================
  // 59. Programming Tools (16)
  // =========================================================================
  ['Compile C Program with Warnings', 'gcc -Wall -Wextra -O2 main.c -o main', 'Programming Tools', 'Compile C source with strict compiler warnings and O2 optimization.', 'Safe', 'All Linux', ['gcc', 'c', 'compile'], { beginnerFriendly: true, popular: true }],
  ['Compile C++20 Program', 'g++ -std=c++20 -Wall -O2 app.cpp -o app', 'Programming Tools', 'Compile modern C++20 code using GNU g++.', 'Safe', 'All Linux', ['g++', 'cpp', 'compile']],
  ['Run Parallel Make Build', 'make -j$(nproc)', 'Programming Tools', 'Compile a Makefile project across all available CPU cores.', 'Safe', 'All Linux', ['make', 'parallel', 'build'], { popular: true }],
  ['Configure & Build with CMake', 'cmake -B build && cmake --build build -j$(nproc)', 'Programming Tools', 'Generate out-of-source build files and compile a CMake project.', 'Safe', 'All Linux', ['cmake', 'build', 'cpp']],
  ['Debug Binary with GDB', 'gdb ./my_program', 'Programming Tools', 'Launch the GNU Debugger to inspect crashes, breakpoints, and backtraces.', 'Safe', 'All Linux', ['gdb', 'debug', 'segfault']],
  ['Check Memory Leaks with Valgrind', 'valgrind --leak-check=full ./my_program', 'Programming Tools', 'Detect memory leaks, invalid reads, and uninitialized values in C/C++.', 'Safe', 'All Linux', ['valgrind', 'leaks', 'memory']],
  ['List Shared Libraries Used by Binary', 'ldd /usr/bin/git', 'Programming Tools', 'Print all dynamic .so shared libraries required by an executable.', 'Safe', 'All Linux', ['ldd', 'libraries', 'so'], { popular: true }],
  ['Extract Readable Strings from Binary', 'strings /usr/bin/ls | head -n 40', 'Programming Tools', 'Print printable ASCII strings embedded inside a compiled binary.', 'Safe', 'All Linux', ['strings', 'binary', 'inspect']],
  ['Inspect ELF Binary Headers & Symbols', 'readelf -h /usr/bin/ls', 'Programming Tools', 'Display ELF architecture, entry point, and binary header metadata.', 'Safe', 'All Linux', ['readelf', 'elf', 'binary']],
  ['List Symbols Exported by Library', 'nm -D /lib/x86_64-linux-gnu/libc.so.6 | head -n 30', 'Programming Tools', 'Inspect dynamic symbols inside a shared object or compiled binary.', 'Safe', 'All Linux', ['nm', 'symbols', 'elf']],
  ['Build Rust Project in Release Mode', 'cargo build --release', 'Programming Tools', 'Compile an optimized Rust binary using Cargo.', 'Safe', 'All Linux', ['rust', 'cargo', 'build']],
  ['Run Go Tests Across All Packages', 'go test ./...', 'Programming Tools', 'Run Go unit tests across every subpackage in a module.', 'Safe', 'All Linux', ['go', 'golang', 'test']],
  ['Compare Hex Dump of Binary File', 'xxd -l 64 binary.dat', 'Programming Tools', 'View the first 64 bytes of any binary file in hex and ASCII.', 'Safe', 'All Linux', ['hex', 'xxd', 'binary']],
  ['Run Interactive SQLite Database Shell', 'sqlite3 app.db ".tables"', 'Programming Tools', 'Inspect tables or query a local SQLite database file.', 'Safe', 'All Linux', ['sqlite', 'database', 'sql']],
  ['Format C/C++ Code with clang-format', 'clang-format -i src/*.cpp', 'Programming Tools', 'Auto-format C/C++ source files according to .clang-format rules.', 'Safe', 'All Linux', ['format', 'clang', 'style']],
  ['Measure Code Lines with cloc', 'cloc . --exclude-dir=node_modules,dist', 'Programming Tools', 'Count files, blank lines, comments, and source lines by language.', 'Safe', 'All Linux', ['loc', 'cloc', 'stats']],

  // =========================================================================
  // 60. Advanced Linux Commands (18)
  // =========================================================================
  ['Run Command in Isolated Network Namespace', 'sudo unshare --net --fork bash', 'Advanced Linux Commands', 'Start a shell inside a fresh Linux network namespace with isolated interfaces.', 'Advanced', 'All Linux', ['namespaces', 'unshare', 'isolation']],
  ['Execute Inside Container Namespace (nsenter)', 'sudo nsenter -t $(pgrep -n nginx) -n ss -tulnp', 'Advanced Linux Commands', 'Enter a running process network namespace to run host diagnostic tools.', 'Advanced', 'All Linux', ['nsenter', 'namespaces', 'debug']],
  ['Limit CPU & RAM of Process (systemd-run)', 'systemd-run --scope -p MemoryMax=512M -p CPUQuota=50% ./heavy_job.sh', 'Advanced Linux Commands', 'Run any command inside a temporary cgroup v2 resource cap.', 'Caution', 'Systemd / Modern Linux', ['cgroups', 'limits', 'memory'], { popular: true }],
  ['Trace Library Calls (ltrace)', 'ltrace -f ./app', 'Advanced Linux Commands', 'Intercept and print dynamic library function calls made by a program.', 'Safe', 'All Linux', ['ltrace', 'libraries', 'debug']],
  ['Inspect Kernel eBPF Tools (execsnoop)', 'sudo execsnoop-bpfcc', 'Advanced Linux Commands', 'Trace every new process exec() across the entire system with low overhead.', 'Advanced', 'All Linux', ['ebpf', 'bcc', 'trace']],
  ['Inspect Linux Capabilities on Binary', 'getcap /usr/bin/ping', 'Advanced Linux Commands', 'Check fine-grained POSIX capabilities (e.g. cap_net_raw) granted to a binary.', 'Safe', 'All Linux', ['capabilities', 'security', 'getcap']],
  ['Grant Bind-Low-Port Capability Without Root', 'sudo setcap cap_net_bind_service=+ep /usr/local/bin/myserver', 'Advanced Linux Commands', 'Allow a non-root binary to bind ports < 1024 safely without full sudo.', 'Advanced', 'All Linux', ['setcap', 'ports', 'hardening']],
  ['View Kernel Page Cache & Slab Drop Option', 'cat /proc/sys/vm/drop_caches', 'Advanced Linux Commands', 'Inspect vm.drop_caches state (useful before writing benchmarks).', 'Safe', 'All Linux', ['cache', 'vm', 'benchmark']],
  ['List All Namespaces on System', 'sudo lsns', 'Advanced Linux Commands', 'Display active mount, pid, net, user, and cgroup namespaces.', 'Safe', 'All Linux', ['lsns', 'namespaces', 'containers']],
  ['Create Chroot Minimal Environment', 'sudo chroot /mnt/rescue /bin/bash', 'Advanced Linux Commands', 'Switch root directory into a mounted OS partition for recovery/GRUB repair.', 'Advanced', 'All Linux', ['chroot', 'rescue', 'recovery'], { riskWarning: 'Mount /dev, /proc, and /sys first before running bootloader repairs inside chroot.' }],
  ['Dump Kernel Symbols Table', 'sudo head -n 30 /proc/kallsyms', 'Advanced Linux Commands', 'Inspect exported kernel symbol addresses for low-level profiling.', 'Safe', 'All Linux', ['kallsyms', 'kernel', 'symbols']],
  ['Profile CPU Hotspots with perf', 'sudo perf top', 'Advanced Linux Commands', 'Live-sample kernel and userspace function hotspots across all CPUs.', 'Advanced', 'All Linux', ['perf', 'profiling', 'cpu']],
  ['Check SELinux / LSM Active Modules', 'cat /sys/kernel/security/lsm', 'Advanced Linux Commands', 'Display active Linux Security Modules (lockdown, capability, apparmor, yama).', 'Safe', 'All Linux', ['lsm', 'apparmor', 'security']],
  ['Set Process CPU Core Affinity (taskset)', 'taskset -c 0,1 ./worker', 'Advanced Linux Commands', 'Pin a process to run exclusively on CPU cores 0 and 1.', 'Safe', 'All Linux', ['taskset', 'affinity', 'cpu']],
  ['Set Process I/O Scheduling Class', 'ionice -c 3 ./backup.sh', 'Advanced Linux Commands', 'Run a heavy disk job in Idle I/O class so desktop responsiveness never lags.', 'Safe', 'All Linux', ['ionice', 'io', 'desktop'], { popular: true }],
  ['Check Maximum Open Files Limit (ulimit)', 'ulimit -n', 'Advanced Linux Commands', 'Display max open file descriptors allowed per process in current shell.', 'Safe', 'All Linux', ['ulimit', 'limits', 'files']],
  ['Create Sparse Test File Without Disk Write', 'truncate -s 10G sparse.img', 'Advanced Linux Commands', 'Instantly allocate a logical 10GB sparse file consuming 0 actual disk blocks.', 'Safe', 'All Linux', ['sparse', 'truncate', 'testing']],
  ['Bind-Mount Directory to Another Path', 'sudo mount --bind /data/media /srv/share', 'Advanced Linux Commands', 'Expose an existing directory simultaneously at a second filesystem path.', 'Caution', 'All Linux', ['bind-mount', 'mount', 'filesystem']],
];
