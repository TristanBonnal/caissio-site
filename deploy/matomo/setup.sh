#!/bin/sh
# Installs the statistics server of caissio.app (design D1 of add-audience-measurement) on the
# machine that already serves the site through deploy/setup.sh: system user matomo, its
# PHP-FPM pool, its MariaDB database (Unix socket login, no password; deploy/matomo/database.sql), the Apache host
# stats.caissio.app, the archiving and backup timers. The Matomo release itself is unpacked
# in /srv/matomo by hand (deploy/README.md). Idempotent: run it again after a change here or
# once the certificate exists. It never touches other sites, other pools or other databases.
#
# Usage, as root, from a checkout of the repository:
#   deploy/matomo/setup.sh [php-version]      (default 8.3)
set -eu

here=$(cd "$(dirname "$0")" && pwd)
php=${1:-8.3}
certificate=/etc/letsencrypt/live/stats.caissio.app/fullchain.pem
apache_changed=false
pool_changed=false
units_changed=false

say() { echo "matomo setup: $*"; }
fail() { echo "matomo setup: $*" >&2; exit 1; }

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

install_directory() {
    mode=$1 owner=$2 target=$3
    if [ -d "$target" ] && [ "$(stat -c '%a %U:%G' "$target")" = "$mode $owner" ]; then
        return 0
    fi
    install -d -m "$mode" -o "${owner%:*}" -g "${owner#*:}" "$target"
    say "prepared $target"
}

[ "$(id -u)" -eq 0 ] || fail "run as root"
[ -x "/usr/sbin/php-fpm$php" ] || fail "PHP $php FPM is not installed (php$php-fpm)"
missing=
for extension in pdo_mysql mbstring dom gd curl; do
    "php$php" -m | grep -qix "$extension" || missing="$missing $extension"
done
[ -z "$missing" ] || fail "PHP $php lacks:$missing (packages php$php-mysql, -mbstring, -xml, -gd, -curl)"
for tool in apache2ctl a2query a2ensite mysql mysqldump; do
    command -v "$tool" >/dev/null 2>&1 || fail "missing $tool"
done
for module in ssl headers alias dir proxy_fcgi setenvif; do
    a2query -q -m "$module" 2>/dev/null || fail "Apache module $module is not enabled; this script enables none"
done
[ -x /usr/local/bin/caissio-anonlog ] || fail "run deploy/setup.sh first (caissio-anonlog missing)"

if ! id matomo >/dev/null 2>&1; then
    adduser --system --group --home /srv/matomo --no-create-home --shell /usr/sbin/nologin matomo >/dev/null
    say "created user matomo"
fi
install_directory 755 matomo:matomo /srv/matomo
install_directory 750 root:adm /var/log/caissio/stats
install_directory 700 matomo:matomo /var/backups/matomo

work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT

# PHP-FPM pool.
if install_file 644 root:root "$here/php-fpm-pool.conf" "/etc/php/$php/fpm/pool.d/matomo.conf"; then
    pool_changed=true
fi

# Database: the matomo system user logs in through MariaDB's Unix socket, no password. When
# root cannot log in without a password, the administrator runs database.sql once by hand.
if mysql -e 'SELECT 1' >/dev/null 2>&1; then
    mysql < "$here/database.sql"
elif ! su -s /bin/sh matomo -c "mysql -e 'SELECT 1' matomo" >/dev/null 2>&1; then
    echo "matomo setup: MariaDB needs an administrator login here. Run once, for example with mysql -u root -p:" >&2
    cat "$here/database.sql" >&2
    fail "then run this script again"
fi

# Archiving and backup timers.
if install_file 755 root:root "$here/bin/matomo-backup" /usr/local/bin/matomo-backup; then
    units_changed=true
fi
for unit in matomo-archive.service matomo-archive.timer matomo-backup.service matomo-backup.timer; do
    sed "s/@PHP@/$php/g" "$here/systemd/$unit" > "$work/$unit"
    if install_file 644 root:root "$work/$unit" "/etc/systemd/system/$unit"; then
        units_changed=true
    fi
done

# Apache host: bootstrap (port 80) until the certificate exists, then the full one.
if [ -f "$certificate" ]; then
    install_file 644 root:root "$here/apache/stats.caissio.app.conf" /etc/apache2/sites-available/stats.caissio.app.conf && apache_changed=true
    if a2query -q -s stats.caissio.app-bootstrap 2>/dev/null; then a2dissite -q stats.caissio.app-bootstrap; apache_changed=true; fi
    if [ -f /etc/apache2/sites-available/stats.caissio.app-bootstrap.conf ]; then
        rm /etc/apache2/sites-available/stats.caissio.app-bootstrap.conf
        apache_changed=true
    fi
    if ! a2query -q -s stats.caissio.app 2>/dev/null; then a2ensite -q stats.caissio.app; apache_changed=true; fi
    phase=full
else
    install_file 644 root:root "$here/apache/stats.caissio.app-bootstrap.conf" /etc/apache2/sites-available/stats.caissio.app-bootstrap.conf && apache_changed=true
    if ! a2query -q -s stats.caissio.app-bootstrap 2>/dev/null; then a2ensite -q stats.caissio.app-bootstrap; apache_changed=true; fi
    phase=bootstrap
fi

# A pool file installed by an earlier run that stopped before the reload has no socket yet.
if [ "$pool_changed" = true ] || [ ! -S /run/php/matomo.sock ]; then
    pool_changed=true
    "php-fpm$php" -t >/dev/null 2>&1 || fail "PHP-FPM $php configuration rejected; nothing reloaded"
    if service "php$php-fpm" status >/dev/null 2>&1; then
        service "php$php-fpm" reload >/dev/null
    else
        service "php$php-fpm" start >/dev/null
    fi
    say "PHP-FPM $php reloaded"
fi

if [ "$units_changed" = true ] && [ -d /run/systemd/system ]; then
    systemctl daemon-reload
    systemctl enable --now matomo-archive.timer matomo-backup.timer >/dev/null 2>&1
    say "timers enabled"
fi

if [ "$apache_changed" = true ]; then
    if ! apache2ctl configtest >/dev/null 2>&1; then
        a2dissite -q stats.caissio.app 2>/dev/null || true
        a2dissite -q stats.caissio.app-bootstrap 2>/dev/null || true
        fail "stats.caissio.app configuration rejected by apache2ctl configtest; host disabled, nothing reloaded"
    fi
    apache2ctl graceful
    say "Apache reloaded ($phase phase)"
fi

if [ "$pool_changed$units_changed$apache_changed" = falsefalsefalse ]; then
    say "nothing to change ($phase phase)"
fi
if [ "$phase" = bootstrap ]; then
    say "next: add the CNAME stats.caissio.app, then run"
    say "  certbot certonly --apache -d stats.caissio.app --deploy-hook 'systemctl reload apache2'"
    say "and run this script again."
fi
