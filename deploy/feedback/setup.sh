#!/bin/sh
# Installs the feedback form's service (design of add-feedback-form) on the machine that already
# serves caissio.app through deploy/setup.sh: system user caissio-feedback, its environment
# file, the service and its hourly maintenance timer, and the deploy user's right to restart
# it. The code itself comes with each release (/srv/caissio/current/feedback). Idempotent: run
# it again after a change here or once SMTP_PASSWORD is set. It installs no package and enables
# no Apache module: Node.js 24 and mod_proxy_http come first (deploy/README.md).
#
# Usage, as root, from a checkout of the repository:
#   deploy/feedback/setup.sh
set -eu

here=$(cd "$(dirname "$0")" && pwd)
environment=/etc/caissio-feedback.env
units_changed=false
changed=false

say() { echo "feedback setup: $*"; }
fail() { echo "feedback setup: $*" >&2; exit 1; }

# Copies a file only when its content or mode differs; returns 1 when nothing changed.
install_file() {
    mode=$1 owner=$2 source=$3 target=$4
    if [ -f "$target" ] && cmp -s "$source" "$target" \
        && [ "$(stat -c '%a %U:%G' "$target")" = "$mode $owner" ]; then
        return 1
    fi
    install -m "$mode" -o "${owner%:*}" -g "${owner#*:}" "$source" "$target"
    say "installed $target"
}

[ "$(id -u)" -eq 0 ] || fail "run as root"
[ -x /usr/local/bin/caissio-activate ] || fail "run deploy/setup.sh first (caissio-activate missing)"
[ -x /usr/bin/node ] || fail "Node.js is not installed at /usr/bin/node (deploy/README.md, Feedback form)"
major=$(/usr/bin/node -p 'process.versions.node.split(".")[0]')
[ "$major" -ge 24 ] || fail "Node.js $major is too old; the service needs 24 or later"
for tool in apache2ctl a2query systemctl visudo openssl; do
    command -v "$tool" >/dev/null 2>&1 || fail "missing $tool"
done
for module in proxy proxy_http; do
    a2query -q -m "$module" 2>/dev/null || fail "Apache module $module is not enabled; this script enables none"
done

if ! id caissio-feedback >/dev/null 2>&1; then
    adduser --system --group --no-create-home --home /nonexistent --shell /usr/sbin/nologin caissio-feedback >/dev/null
    say "created user caissio-feedback"
    changed=true
fi

work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT

# Environment file: created once with a random secret; never overwritten.
if [ ! -f "$environment" ]; then
    secret=$(openssl rand -base64 48 | tr -d '\n')
    sed "s|@SECRET@|$secret|" "$here/caissio-feedback.env.example" > "$work/env"
    install -m 640 -o root -g caissio-feedback "$work/env" "$environment"
    say "created $environment with a random FEEDBACK_SECRET"
    changed=true
elif [ "$(stat -c '%a %U:%G' "$environment")" != "640 root:caissio-feedback" ]; then
    chmod 640 "$environment" && chown root:caissio-feedback "$environment"
    say "fixed the mode of $environment"
    changed=true
fi

for unit in caissio-feedback.service caissio-feedback-maintain.service caissio-feedback-maintain.timer; do
    if install_file 644 root:root "$here/systemd/$unit" "/etc/systemd/system/$unit"; then
        units_changed=true
    fi
done

# The deploy key's activation restarts the service with the release it switches to.
cat > "$work/sudoers" <<'EOF'
# caissio.app publication: restart the feedback service, nothing else.
deploy ALL=(root) NOPASSWD: /usr/bin/systemctl restart caissio-feedback.service
EOF
visudo -cq -f "$work/sudoers" || fail "sudoers rule rejected by visudo"
install_file 440 root:root "$work/sudoers" /etc/sudoers.d/caissio-feedback && changed=true

if [ "$units_changed" = true ]; then
    changed=true
    if [ -d /run/systemd/system ]; then systemctl daemon-reload; fi
fi

configured=false
grep -Eq '^SMTP_PASSWORD=.+' "$environment" && configured=true

if [ -d /run/systemd/system ]; then
    if [ "$configured" = true ]; then
        if ! systemctl is-enabled --quiet caissio-feedback.service caissio-feedback-maintain.timer 2>/dev/null; then
            systemctl enable --quiet caissio-feedback.service caissio-feedback-maintain.timer
            changed=true
        fi
        if [ "$changed" = true ]; then
            systemctl restart caissio-feedback.service
            systemctl start caissio-feedback-maintain.timer
            say "service (re)started"
        fi
    fi
fi

if [ "$changed" = false ]; then
    say "nothing to change"
fi
if [ "$configured" = false ]; then
    say "next: set SMTP_PASSWORD in $environment (the OVH mailbox contact@caissio.app),"
    say "then run this script again."
fi
