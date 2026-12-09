#!/bin/sh
# Installs caissio.app's part of the server on a Debian machine that already runs Apache with
# mod_ssl, mod_headers, mod_deflate and mod_alias (design of host-on-raspberry-pi).
# Idempotent: run it again after a change in deploy/ or once the certificate exists.
# It never touches sshd, the firewall, other sites or global Apache settings.
#
# Usage, as root, from a checkout of the repository:
#   deploy/setup.sh <deploy-public-key-file>
set -eu

here=$(cd "$(dirname "$0")" && pwd)
key_file=${1:-}
certificate=/etc/letsencrypt/live/caissio.app/fullchain.pem
changed=false

say() { echo "setup: $*"; }
fail() { echo "setup: $*" >&2; exit 1; }

# Copies a file only when its content or mode differs; records that something changed.
install_file() {
    mode=$1 owner=$2 source=$3 target=$4
    if [ -f "$target" ] && cmp -s "$source" "$target" \
        && [ "$(stat -c '%a %U:%G' "$target")" = "$mode $owner" ]; then
        return 0
    fi
    install -m "$mode" -o "${owner%:*}" -g "${owner#*:}" "$source" "$target"
    say "installed $target"
    changed=true
}

install_directory() {
    mode=$1 owner=$2 target=$3
    if [ -d "$target" ] && [ "$(stat -c '%a %U:%G' "$target")" = "$mode $owner" ]; then
        return 0
    fi
    install -d -m "$mode" -o "${owner%:*}" -g "${owner#*:}" "$target"
    say "prepared $target"
    changed=true
}

enable_site() {
    if ! a2query -q -s "$1" 2>/dev/null; then
        a2ensite -q "$1"
        changed=true
    fi
}

disable_site() {
    if a2query -q -s "$1" 2>/dev/null; then
        a2dissite -q "$1"
        changed=true
    fi
}

[ "$(id -u)" -eq 0 ] || fail "run as root"
if [ -z "$key_file" ] || [ ! -f "$key_file" ]; then fail "usage: deploy/setup.sh <deploy-public-key-file>"; fi
grep -Eq '^(ssh-ed25519|ssh-rsa|ecdsa-sha2-[a-z0-9-]+) [A-Za-z0-9+/=]+' "$key_file" \
    || fail "$key_file is not an SSH public key"
for tool in apache2ctl a2query a2ensite rrsync python3 sudo visudo; do
    command -v "$tool" >/dev/null 2>&1 || fail "missing $tool"
done
for module in ssl headers deflate alias dir rewrite; do
    a2query -q -m "$module" 2>/dev/null || fail "Apache module $module is not enabled; this script enables none"
done

# Deploy user: no password, a shell only to run the forced command.
if ! id deploy >/dev/null 2>&1; then
    adduser --system --group --home /home/deploy --shell /bin/sh deploy >/dev/null
    say "created user deploy"
    changed=true
fi

work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT

install_directory 700 deploy:deploy /home/deploy/.ssh
printf 'restrict,command="/usr/local/bin/caissio-deploy-gate" %s\n' "$(head -n 1 "$key_file")" > "$work/authorized_keys"
install_file 600 deploy:deploy "$work/authorized_keys" /home/deploy/.ssh/authorized_keys

install_directory 755 deploy:deploy /srv/caissio
install_directory 755 deploy:deploy /srv/caissio/releases
install_directory 750 root:adm /var/log/caissio

for script in caissio-anonlog caissio-activate caissio-deploy-gate; do
    install_file 755 root:root "$here/bin/$script" "/usr/local/bin/$script"
done

cat > "$work/sudoers" <<'EOF'
# caissio.app publication: check and reload Apache, nothing else.
deploy ALL=(root) NOPASSWD: /usr/sbin/apache2ctl configtest, /usr/sbin/apache2ctl graceful
EOF
visudo -cq -f "$work/sudoers" || fail "sudoers rule rejected by visudo"
install_file 440 root:root "$work/sudoers" /etc/sudoers.d/caissio-deploy

# Virtual host: bootstrap (port 80) until the certificate exists, then the full one.
if [ -f "$certificate" ]; then
    install_file 644 root:root "$here/apache/caissio.app.conf" /etc/apache2/sites-available/caissio.app.conf
    disable_site caissio.app-bootstrap
    if [ -f /etc/apache2/sites-available/caissio.app-bootstrap.conf ]; then
        rm /etc/apache2/sites-available/caissio.app-bootstrap.conf
        changed=true
    fi
    enable_site caissio.app
    phase=full
else
    install_file 644 root:root "$here/apache/caissio.app-bootstrap.conf" /etc/apache2/sites-available/caissio.app-bootstrap.conf
    enable_site caissio.app-bootstrap
    phase=bootstrap
fi

if [ "$changed" = false ]; then
    say "nothing to change ($phase phase)"
    exit 0
fi

if ! apache2ctl configtest >/dev/null 2>&1; then
    disable_site caissio.app
    disable_site caissio.app-bootstrap
    apache2ctl configtest >/dev/null 2>&1 || fail "Apache configuration was already broken before caissio.app; nothing reloaded"
    fail "caissio.app configuration rejected by apache2ctl configtest; site disabled, nothing reloaded"
fi
apache2ctl graceful
say "Apache reloaded ($phase phase)"

if [ "$phase" = bootstrap ]; then
    say "next: point caissio.app and www.caissio.app at this server, then run"
    say "  certbot certonly --apache -d caissio.app -d www.caissio.app --deploy-hook 'systemctl reload apache2'"
    say "and run this script again."
fi
