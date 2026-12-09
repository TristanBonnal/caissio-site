#!/bin/bash
# End-to-end test of deploy/ inside a Debian 11 container (deploy/tests/run.sh).
# Reproduces the production Pi: Apache with ssl, headers, rewrite and deflate, certbot's
# shared TLS options, another site using Define, sshd; then installs caissio.app with
# deploy/setup.sh and publishes the current build through the deploy key.
set -uo pipefail
cd /work

failures=0
ok() { echo "ok - $1"; }
not_ok() { echo "not ok - $1"; failures=$((failures + 1)); }
check() { local description=$1; shift; if "$@" >/dev/null 2>&1; then ok "$description"; else not_ok "$description"; fi; }

site="--resolve caissio.app:443:127.0.0.1 --resolve www.caissio.app:443:127.0.0.1 --resolve caissio.app:80:127.0.0.1 --resolve www.caissio.app:80:127.0.0.1 -k -s"
# shellcheck disable=SC2086
status() { curl $site -o /dev/null -w '%{http_code}' "$@"; }
# shellcheck disable=SC2086
location() { curl $site -o /dev/null -w '%{redirect_url}' "$@"; }
# shellcheck disable=SC2086
headers() { curl $site -D - -o /dev/null "$@" | tr -d '\r'; }
# shellcheck disable=SC2086
body() { curl $site "$@"; }
header_is() { headers "${@:3}" | grep -qi "^$1: $2\$"; }

echo "# unit tests and static checks"
check "anonlog tests pass under $(python3 --version)" python3 -m unittest discover -s deploy/tests
check "shellcheck passes" shellcheck -s sh deploy/setup.sh deploy/bin/caissio-activate deploy/bin/caissio-deploy-gate deploy/tests/run.sh \
    deploy/matomo/setup.sh deploy/matomo/bin/matomo-backup deploy/feedback/setup.sh
check "no LAN or public address, user name or key in deploy/" \
    bash -c "! grep -rEn '192\.168\.|10\.[0-9]+\.[0-9]+\.[0-9]+|89\.90\.|tristan|BEGIN [A-Z ]*PRIVATE KEY' deploy --exclude=server-test.sh"

echo "# a server shaped like the Pi"
# http2 with Debian's http2.conf, as on the Pi: HTTP/2 for every site.
a2enmod -q ssl headers rewrite deflate http2 proxy_fcgi >/dev/null
mkdir -p /etc/letsencrypt
cp deploy/tests/fixtures/options-ssl-apache.conf /etc/letsencrypt/options-ssl-apache.conf
cat > /etc/apache2/sites-available/other.conf <<'EOF'
Define DOMAIN other.test
Define PROJECT_ROOT /var/www/html
<VirtualHost *:80>
  ServerName ${DOMAIN}
  DocumentRoot ${PROJECT_ROOT}
</VirtualHost>
<VirtualHost *:443>
  ServerName ${DOMAIN}
  DocumentRoot ${PROJECT_ROOT}
  SSLCertificateFile /etc/ssl/certs/ssl-cert-snakeoil.pem
  SSLCertificateKeyFile /etc/ssl/private/ssl-cert-snakeoil.key
  Include /etc/letsencrypt/options-ssl-apache.conf
</VirtualHost>
EOF
a2ensite -q other >/dev/null
a2dissite -q 000-default >/dev/null
apache2ctl start
other_ok() { [ "$(curl -sk -o /dev/null -w '%{http_code}' --resolve other.test:443:127.0.0.1 https://other.test/)" = 200 ]; }
check "the other site answers before setup" other_ok
mkdir -p /run/sshd && /usr/sbin/sshd
ssh-keygen -q -t ed25519 -N '' -f /root/deploy_key

echo "# setup, bootstrap phase"
check "setup refuses a missing key file" bash -c "! deploy/setup.sh /nonexistent"
a2dismod -q rewrite >/dev/null
check "setup refuses a server without mod_rewrite" bash -c "deploy/setup.sh /root/deploy_key.pub 2>&1 | grep -q 'module rewrite is not enabled'; [ \${PIPESTATUS[0]} -ne 0 ]"
a2enmod -q rewrite >/dev/null
check "setup runs without a certificate" deploy/setup.sh /root/deploy_key.pub
check "bootstrap host enabled" a2query -q -s caissio.app-bootstrap
check "full host not enabled yet" bash -c "! a2query -q -s caissio.app"
check "port 80 redirects during bootstrap" [ "$(location http://caissio.app/en/blog/)" = "https://caissio.app/en/blog/" ]
check "the other site still answers" other_ok

echo "# setup, full phase"
mkdir -p /etc/letsencrypt/live/caissio.app
openssl req -x509 -newkey rsa:2048 -nodes -days 2 -subj /CN=caissio.app \
    -addext "subjectAltName=DNS:caissio.app,DNS:www.caissio.app" \
    -keyout /etc/letsencrypt/live/caissio.app/privkey.pem -out /etc/letsencrypt/live/caissio.app/fullchain.pem 2>/dev/null
check "setup runs with the certificate" deploy/setup.sh /root/deploy_key.pub
check "full host enabled" a2query -q -s caissio.app
check "bootstrap host removed" bash -c "! a2query -q -s caissio.app-bootstrap && [ ! -e /etc/apache2/sites-available/caissio.app-bootstrap.conf ]"
check "configtest passes with no release yet" apache2ctl configtest
check "a second run changes nothing" bash -c "deploy/setup.sh /root/deploy_key.pub | grep -q 'nothing to change'"
check "the other site still answers" other_ok
check "sudo rule is the only one for deploy" bash -c "sudo -l -U deploy | grep -q 'apache2ctl configtest, /usr/sbin/apache2ctl graceful'"

echo "# publication through the deploy key"
# rsync appends the host to its -e command, so it gets the ssh command without it.
export ssh_command="ssh -i /root/deploy_key -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null -o LogLevel=ERROR"
export ssh_deploy="$ssh_command deploy@127.0.0.1"
mkdir -p /tmp/release && cp -a .output/public /tmp/release/public && cp .output/apache-csp.conf /tmp/release/
cp -a .output/feedback /tmp/release/feedback
upload() { rsync -a --delete -e "$ssh_command" "${2:-/tmp/release}/" "deploy@127.0.0.1:$1/"; }
export -f upload
check "upload release aaaaaaa" upload aaaaaaa
check "activate aaaaaaa" $ssh_deploy activate aaaaaaa
check "home page answers 200" [ "$(status https://caissio.app/)" = 200 ]
check "home page answers over HTTP/2" [ "$(curl $site --http2 -o /dev/null -w '%{http_version}' https://caissio.app/)" = 2 ]
check "HTTP/1.1 clients still served" [ "$(curl $site --http1.1 -o /dev/null -w '%{http_version} %{http_code}' https://caissio.app/)" = "1.1 200" ]

echo "# hosting spec on the live release"
check "http://caissio.app/en/blog/ → 301 https://caissio.app/en/blog/" [ "$(location http://caissio.app/en/blog/)" = "https://caissio.app/en/blog/" ]
check "http://www.caissio.app/x → 301 https://caissio.app/x" [ "$(location http://www.caissio.app/x)" = "https://caissio.app/x" ]
check "https://www.caissio.app/legal/ → 301 https://caissio.app/legal/" bash -c "[ \"\$(curl $site -o /dev/null -w '%{http_code} %{redirect_url}' https://www.caissio.app/legal/)\" = '301 https://caissio.app/legal/' ]"
check "/privacy.html → 301 /privacy/" bash -c "[ \"\$(curl $site -o /dev/null -w '%{http_code} %{redirect_url}' https://caissio.app/privacy.html)\" = '301 https://caissio.app/privacy/' ]"
check "/en → 301 /en/" [ "$(location https://caissio.app/en)" = "https://caissio.app/en/" ]
check "/index.html → 301 /" bash -c "[ \"\$(curl $site -o /dev/null -w '%{http_code} %{redirect_url}' https://caissio.app/index.html)\" = '301 https://caissio.app/' ]"
check "/en/blog/index.html?x=1 → 301 /en/blog/?x=1" bash -c "[ \"\$(curl $site -o /dev/null -w '%{http_code} %{redirect_url}' 'https://caissio.app/en/blog/index.html?x=1')\" = '301 https://caissio.app/en/blog/?x=1' ]"
check "/ still 200 after the index.html rule" [ "$(status https://caissio.app/)" = 200 ]
check "/en/ still 200 after the index.html rule" [ "$(status https://caissio.app/en/)" = 200 ]
check "/404.html not redirected" [ "$(status https://caissio.app/404.html)" = 200 ]
check "/feedback/unavailable.html not redirected" [ "$(status https://caissio.app/feedback/unavailable.html)" = 200 ]
check "unknown path → 404" [ "$(status https://caissio.app/nope/)" = 404 ]
check "404 body is the generated 404 page" bash -c "curl $site https://caissio.app/en/nope/ | cmp -s - .output/public/404.html"
check "HSTS 2 years with subdomains" header_is strict-transport-security "max-age=63072000; includeSubDomains" https://caissio.app/
check "HSTS on www redirect too" header_is strict-transport-security "max-age=63072000; includeSubDomains" https://www.caissio.app/
check "CSP from the release" header_is content-security-policy "$(sed -E 's/^Header always set Content-Security-Policy "(.*)"$/\1/' .output/apache-csp.conf)" https://caissio.app/
check "CSP on 404 pages" bash -c "curl $site -D - -o /dev/null https://caissio.app/nope/ | grep -qi '^content-security-policy:'"
check "nosniff" header_is x-content-type-options nosniff https://caissio.app/
check "referrer policy" header_is referrer-policy strict-origin-when-cross-origin https://caissio.app/
check "permissions policy" header_is permissions-policy "camera=(), microphone=(), geolocation=()" https://caissio.app/
check "no server version in the 404 page" bash -c "! curl $site https://caissio.app/nope/ | grep -q 'Apache/'"

asset=$(cd .output/public && ls _nuxt/*.js | head -1)
check "HTML: no-cache" header_is cache-control no-cache https://caissio.app/en/
check "sitemap: no-cache" header_is cache-control no-cache https://caissio.app/sitemap.xml
check "/_nuxt/ asset: one year immutable" header_is cache-control "public, max-age=31536000, immutable" "https://caissio.app/$asset"
avif=$(cd .output/public && ls -d _ipx/f_avif*/screens/fr/home.png | head -1)
webp=$(cd .output/public && ls -d _ipx/f_webp*/screens/fr/home.png | head -1)
check "resized AVIF image: image/avif" header_is content-type image/avif "https://caissio.app/$avif"
check "resized WebP image: image/webp" header_is content-type image/webp "https://caissio.app/$webp"
check "PNG image: image/png" header_is content-type image/png https://caissio.app/logo-512.png
check "/_nuxt/builds/latest.json: no-cache" header_is cache-control no-cache https://caissio.app/_nuxt/builds/latest.json
check "screenshot: 7 days" header_is cache-control "public, max-age=604800" https://caissio.app/screens/fr/home.png
check "favicon.svg: 7 days" header_is cache-control "public, max-age=604800" https://caissio.app/favicon.svg
check "HTML gzipped" header_is content-encoding gzip -H "Accept-Encoding: gzip" https://caissio.app/
check "JS gzipped" header_is content-encoding gzip -H "Accept-Encoding: gzip" "https://caissio.app/$asset"
check "SVG gzipped" header_is content-encoding gzip -H "Accept-Encoding: gzip" https://caissio.app/favicon.svg
check "JSON gzipped" header_is content-encoding gzip -H "Accept-Encoding: gzip" https://caissio.app/_payload.json
check "no ETag" bash -c "! curl $site -D - -o /dev/null -H 'Accept-Encoding: gzip' https://caissio.app/ | grep -qi '^etag:'"
modified=$(headers https://caissio.app/ | sed -n 's/^[Ll]ast-[Mm]odified: //p')
check "304 on If-Modified-Since" [ "$(status -H "Accept-Encoding: gzip" -H "If-Modified-Since: $modified" https://caissio.app/)" = 304 ]
check "TLS 1.1 refused" bash -c "! curl $site --tls-max 1.1 -o /dev/null https://caissio.app/"

echo "# deployment"
mkdir -p /tmp/release-b && cp -a /tmp/release/. /tmp/release-b/ && sed -i 's/<html/<html data-release="b"/' /tmp/release-b/public/index.html
check "upload and activate bbbbbbb" bash -c "upload bbbbbbb /tmp/release-b && $ssh_deploy activate bbbbbbb"
check "bbbbbbb is served" bash -c "curl $site https://caissio.app/ | grep -q 'data-release=\"b\"'"
check "list marks the live release" bash -c "$ssh_deploy list | grep -qx 'bbbbbbb (live)'"
start=$(date +%s)
check "rollback to aaaaaaa" $ssh_deploy activate aaaaaaa
check "rollback took under a minute" [ $(( $(date +%s) - start )) -lt 60 ]
check "aaaaaaa is served again" bash -c "! curl $site https://caissio.app/ | grep -q 'data-release'"
check "a shell command is refused" bash -c "! $ssh_deploy ls /"
check "an interactive login is refused" bash -c "! $ssh_deploy </dev/null"
check "activate with a path is refused" bash -c "! $ssh_deploy activate ../../etc"
check "activate with two arguments is refused" bash -c "! $ssh_deploy activate aaaaaaa bbbbbbb"
check "an unknown release is refused" bash -c "! $ssh_deploy activate 1234567"
check "rsync outside releases is refused" bash -c "! rsync -a -e \"$ssh_command\" /tmp/release/apache-csp.conf deploy@127.0.0.1:../../../tmp/x && [ ! -e /tmp/x ]"
check "release without index.html is refused" bash -c "mkdir -p /tmp/r-c/public && cp /tmp/release/apache-csp.conf /tmp/r-c/ && upload ccccccc /tmp/r-c && ! $ssh_deploy activate ccccccc"
check "CSP file with an extra directive is refused" bash -c "cp -a /tmp/release /tmp/r-d && echo 'Alias /etc /etc' >> /tmp/r-d/apache-csp.conf && upload ddddddd /tmp/r-d && ! $ssh_deploy activate ddddddd"
check "CSP file with another directive is refused" bash -c "cp -a /tmp/release /tmp/r-e && echo 'Alias /x /etc' > /tmp/r-e/apache-csp.conf && upload eeeeeee /tmp/r-e && ! $ssh_deploy activate eeeeeee"
check "aaaaaaa still live after refusals" bash -c "$ssh_deploy list | grep -qx 'aaaaaaa (live)'"
echo 'Broken directive' > /etc/apache2/conf-enabled/zz-broken.conf
check "configtest failure swaps back" bash -c "upload fffffff && ! $ssh_deploy activate fffffff && $ssh_deploy list | grep -qx 'aaaaaaa (live)'"
rm /etc/apache2/conf-enabled/zz-broken.conf
check "site still served after the refused activation" [ "$(status https://caissio.app/)" = 200 ]
for sha in 1111111 2222222 3333333 4444444 5555555 6666666; do upload "$sha" >/dev/null && $ssh_deploy activate "$sha" >/dev/null; sleep 1; done
check "pruned to 5 releases" [ "$(ls /srv/caissio/releases | wc -l)" -eq 5 ]
check "live release kept" bash -c "$ssh_deploy list | grep -qx '6666666 (live)'"

echo "# a page loaded just before a switch still gets its assets"
with_asset() { # <dir> <asset name>: a copy of the release with one more fingerprinted asset
    cp -a /tmp/release "$1" && echo "/* $2 */" > "$1/public/_nuxt/$2" && echo "{\"id\":\"$2\"}" > "$1/public/_nuxt/builds/latest.json"
}
asset_status() { status "https://caissio.app/_nuxt/$1"; }
with_asset /tmp/r-g g.js && with_asset /tmp/r-h h.js && with_asset /tmp/r-i i.js
check "upload and activate g, then h" bash -c "upload 7777777 /tmp/r-g && $ssh_deploy activate 7777777 && upload 8888888 /tmp/r-h && $ssh_deploy activate 8888888"
check "h serves its own asset" [ "$(asset_status h.js)" = 200 ]
check "h still serves the asset of g, live just before" [ "$(asset_status g.js)" = 200 ]
check "h keeps its own build manifest" bash -c "curl $site https://caissio.app/_nuxt/builds/latest.json | grep -q h.js"
check "upload and activate i" bash -c "upload 9999999 /tmp/r-i && $ssh_deploy activate 9999999"
check "i serves the asset of h" [ "$(asset_status h.js)" = 200 ]
check "i no longer serves the asset of g, two versions back" [ "$(asset_status g.js)" = 404 ]
check "rollback to h serves the asset of i" bash -c "$ssh_deploy activate 8888888 && [ \"\$(curl $site -o /dev/null -w '%{http_code}' https://caissio.app/_nuxt/i.js)\" = 200 ]"

echo "# statistics server (add-audience-measurement)"
stats="--resolve stats.caissio.app:443:127.0.0.1 --resolve stats.caissio.app:80:127.0.0.1 -k -s"
# shellcheck disable=SC2086
stats_status() { curl $stats -o /dev/null -w '%{http_code}' "$@"; }
php=$(ls /etc/php)
service mariadb start >/dev/null 2>&1
check "matomo setup refuses an unknown PHP version" bash -c "! deploy/matomo/setup.sh 0.0"
mysql -e "ALTER USER 'root'@'localhost' IDENTIFIED BY 'admin-secret'"
check "without database administrator access, setup prints the SQL and stops" \
    bash -c "out=\$(deploy/matomo/setup.sh $php 2>&1); [ \$? -ne 0 ] && echo \"\$out\" | grep -q 'CREATE USER IF NOT EXISTS'"
mysql -uroot -padmin-secret < deploy/matomo/database.sql
check "once the database exists, setup needs no administrator access" deploy/matomo/setup.sh "$php"
mysql -uroot -padmin-secret -e "ALTER USER 'root'@'localhost' IDENTIFIED VIA unix_socket"
check "matomo setup runs again without a certificate" deploy/matomo/setup.sh "$php"
check "stats bootstrap host enabled" a2query -q -s stats.caissio.app-bootstrap
check "stats port 80 redirects during bootstrap" [ "$(curl $stats -o /dev/null -w '%{redirect_url}' http://stats.caissio.app/x)" = "https://stats.caissio.app/x" ]
mkdir -p /etc/letsencrypt/live/stats.caissio.app
openssl req -x509 -newkey rsa:2048 -nodes -days 2 -subj /CN=stats.caissio.app -addext "subjectAltName=DNS:stats.caissio.app" \
    -keyout /etc/letsencrypt/live/stats.caissio.app/privkey.pem -out /etc/letsencrypt/live/stats.caissio.app/fullchain.pem 2>/dev/null
check "matomo setup runs with the certificate" deploy/matomo/setup.sh "$php"
check "stats full host enabled, bootstrap removed" bash -c "a2query -q -s stats.caissio.app && ! a2query -q -s stats.caissio.app-bootstrap"
check "a second matomo setup run changes nothing" bash -c "deploy/matomo/setup.sh $php | grep -q 'nothing to change'"
check "the matomo user reaches its database without a password" su -s /bin/sh matomo -c "mysql -e 'select 1' matomo"
check "the matomo user sees no other database" bash -c "[ \"\$(su -s /bin/sh matomo -c 'mysql -N -e \"show databases\"' | grep -vx information_schema)\" = matomo ]"
check "timers and services are valid units" systemd-analyze verify /etc/systemd/system/matomo-archive.timer /etc/systemd/system/matomo-backup.timer
check "the other site still answers" other_ok
check "the site still answers" [ "$(status https://caissio.app/)" = 200 ]
# A stand-in for the Matomo release: matomo.php answers with the client address it sees,
# and config/ carries Matomo's own .htaccess.
install -d -o matomo -g matomo /srv/matomo/config
printf '<?php http_response_code(204); header("X-Stub-Client: " . $_SERVER["REMOTE_ADDR"]);\n' > /srv/matomo/matomo.php
printf '<?php echo "matomo ui";\n' > /srv/matomo/index.php
printf '[database]\npassword = secret\n' > /srv/matomo/config/config.ini.php
cp deploy/tests/fixtures/matomo-config.htaccess /srv/matomo/config/.htaccess
chown -R matomo:matomo /srv/matomo
apache2ctl graceful && sleep 1
check "stats UI runs PHP" bash -c "[ \"\$(curl $stats https://stats.caissio.app/)\" = 'matomo ui' ]"
check "stats config file refused" [ "$(stats_status https://stats.caissio.app/config/config.ini.php)" = 403 ]
check "HSTS on stats" bash -c "curl $stats -D - -o /dev/null https://stats.caissio.app/ | tr -d '\r' | grep -qi '^strict-transport-security: max-age=63072000; includeSubDomains$'"
check "stats not indexed" bash -c "curl $stats -D - -o /dev/null https://stats.caissio.app/ | tr -d '\r' | grep -qi '^x-robots-tag: noindex, nofollow$'"
check "tracking endpoint on the site answers 204" [ "$(status 'https://caissio.app/stats/matomo.php?idsite=1&rec=1')" = 204 ]
check "tracking endpoint sees the client's own address" bash -c "curl $site -D - -o /dev/null 'https://caissio.app/stats/matomo.php?rec=1' | tr -d '\r' | grep -qi '^x-stub-client: 127.0.0.1$'"
check "beacon POST accepted" [ "$(status -X POST --data 'idsite=1&rec=1' https://caissio.app/stats/matomo.php)" = 204 ]
check "nothing else of Matomo on the site" bash -c "[ \"\$(curl $site -o /dev/null -w '%{http_code}' https://caissio.app/stats/index.php)\" = 404 ] && [ \"\$(curl $site -o /dev/null -w '%{http_code}' https://caissio.app/stats/config/config.ini.php)\" = 404 ]"
check "tracking endpoint keeps the site's CSP" bash -c "curl $site -D - -o /dev/null 'https://caissio.app/stats/matomo.php?rec=1' | grep -qi '^content-security-policy:'"
check "the other site still answers" other_ok

echo "# database backup"
touch -d '10 days ago' /var/backups/matomo/matomo-2000-01-01.sql.gz && chown matomo:matomo /var/backups/matomo/matomo-2000-01-01.sql.gz
check "backup runs as the matomo user" su -s /bin/sh matomo -c /usr/local/bin/matomo-backup
check "backup is a gzipped dump of the matomo database" bash -c "zcat /var/backups/matomo/matomo-\$(date +%F).sql.gz | grep -q 'Database: matomo'"
check "backups are readable by the matomo user only" bash -c "[ \"\$(stat -c '%a %U' /var/backups/matomo/matomo-\$(date +%F).sql.gz)\" = '600 matomo' ]"
check "backups older than 7 days deleted" [ ! -e /var/backups/matomo/matomo-2000-01-01.sql.gz ]

echo "# feedback service (add-feedback-form)"
check "feedback setup refuses without mod_proxy_http" bash -c "! deploy/feedback/setup.sh"
a2enmod -q proxy proxy_http >/dev/null && apache2ctl graceful && sleep 1
check "feedback setup runs" deploy/feedback/setup.sh
check "environment file is 640 root:caissio-feedback" bash -c "[ \"\$(stat -c '%a %U:%G' /etc/caissio-feedback.env)\" = '640 root:caissio-feedback' ]"
check "environment file has a random secret of 64 characters" bash -c "grep -Eq '^FEEDBACK_SECRET=[A-Za-z0-9+/=]{64}$' /etc/caissio-feedback.env"
check "setup asks for the SMTP password" bash -c "deploy/feedback/setup.sh | grep -q 'set SMTP_PASSWORD'"
sed -i 's/^SMTP_PASSWORD=$/SMTP_PASSWORD=test-password/' /etc/caissio-feedback.env
secret_before=$(grep ^FEEDBACK_SECRET /etc/caissio-feedback.env)
check "setup keeps the environment file" bash -c "deploy/feedback/setup.sh && grep -qx '$secret_before' /etc/caissio-feedback.env && grep -qx SMTP_PASSWORD=test-password /etc/caissio-feedback.env"
check "a second feedback setup run changes nothing" bash -c "deploy/feedback/setup.sh | grep -q 'nothing to change'"
check "units verify" systemd-analyze verify /etc/systemd/system/caissio-feedback.service /etc/systemd/system/caissio-feedback-maintain.service /etc/systemd/system/caissio-feedback-maintain.timer
check "deploy may restart the service" bash -c "sudo -l -U deploy | grep -q 'systemctl restart caissio-feedback.service'"
check "configtest passes" apache2ctl configtest
check "the other site still answers" other_ok
# No systemd in the container: run the service as its unit would, from the live release.
install -d -m 750 -o caissio-feedback -g caissio-feedback /var/lib/caissio-feedback
su -s /bin/sh caissio-feedback -c 'umask 027; set -a; . /etc/caissio-feedback.env; SMTP_HOST=127.0.0.1 SMTP_PORT=2599 exec node /srv/caissio/current/feedback/src/main.mjs' >/tmp/feedback.log 2>&1 &
feedback_pid=$!
for _ in $(seq 20); do curl -fs -o /dev/null http://127.0.0.1:3200/api/feedback/token && break; sleep 0.5; done
feedback_form() { curl $site -o /dev/null -w '%{http_code} %{redirect_url}' --data-urlencode locale=en --data-urlencode kind=idea --data-urlencode 'message=A dark board theme, please.' --data-urlencode website= --data-urlencode "loadedAt=$feedback_token" "$@" https://caissio.app/api/feedback; }
check "token through Apache" bash -c "curl $site https://caissio.app/api/feedback/token | grep -Eq '^\{\"token\":\"[0-9]+\.[A-Za-z0-9_-]{43}\"\}$'"
check "token never cached" header_is cache-control no-store https://caissio.app/api/feedback/token
# The service drops a message without a load time at least 3 seconds old: take one, then wait.
feedback_token=$(curl $site https://caissio.app/api/feedback/token | sed -E 's/.*"token":"([^"]+)".*/\1/')
sleep 3.2
check "a form post lands on the thank-you page" [ "$(feedback_form)" = "303 https://caissio.app/en/feedback/thanks/" ]
check "the message is stored without an IP address" bash -c "node -e \"const {DatabaseSync}=require('node:sqlite'); const rows=new DatabaseSync('/var/lib/caissio-feedback/feedback.db').prepare('select * from messages').all(); if (rows.length !== 1 || JSON.stringify(rows).includes('127.0.0')) process.exit(1)\" 2>/dev/null"
check "database readable by the service user only" bash -c "[ \"\$(stat -c '%a %U' /var/lib/caissio-feedback/feedback.db)\" = '640 caissio-feedback' ]"
check "a body over 16 KB is refused by Apache" [ "$(curl $site -o /dev/null -w '%{http_code}' --data-urlencode "message=$(head -c 20000 /dev/zero | tr '\0' a)" https://caissio.app/api/feedback)" = 413 ]
for i in 1 2 3 4; do feedback_form -H "X-Forwarded-For: 198.51.100.$i" >/dev/null; done
check "the sixth message in an hour is refused, whatever X-Forwarded-For says" [ "$(feedback_form -H 'X-Forwarded-For: 198.51.100.9')" = "429 " ]
check "only /api/feedback reaches the service" [ "$(status https://caissio.app/api/other)" = 404 ]
check "the delivery failure is in the service's log" grep -q 'not mailed yet' /tmp/feedback.log
kill "$feedback_pid"; wait "$feedback_pid" 2>/dev/null
check "service down: 503" [ "$(status -X POST --data 'kind=idea' https://caissio.app/api/feedback)" = 503 ]
check "service down: the page gives the contact address" bash -c "curl $site -X POST --data kind=idea https://caissio.app/api/feedback | grep -q 'mailto:contact@caissio.app'"

echo "# logs"
sleep 1
check "access log written" bash -c "ls /var/log/caissio/access-*.log"
check "stats access log written and anonymised" bash -c "grep -q '^127\.0\.0\.0 ' /var/log/caissio/stats/access-*.log && ! grep -q '127\.0\.0\.1' /var/log/caissio/stats/access-*.log"
check "access log has anonymised addresses only" bash -c "grep -q '^127\.0\.0\.0 ' /var/log/caissio/access-*.log && ! grep -q '127\.0\.0\.1' /var/log/caissio/access-*.log"
check "log files are 640" bash -c "[ \"\$(stat -c %a /var/log/caissio/access-*.log)\" = 640 ]"
check "no caissio request in other_vhosts_access.log" bash -c "! grep -q 'caissio.app' /var/log/apache2/other_vhosts_access.log 2>/dev/null"

echo
if [ "$failures" -eq 0 ]; then echo "all checks passed"; else echo "$failures check(s) failed"; fi
[ "$failures" -eq 0 ]
