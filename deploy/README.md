# Deploying caissio.app

The site is a set of static files served by an existing Apache on a Debian server (the maintainer's Raspberry Pi), next to other sites that this setup never touches. Design and decisions: `openspec/changes/host-on-raspberry-pi/design.md` (archived under `openspec/changes/archive/` once live).

This repository is public: nothing here names the server's address, users or credentials. They live in the repository secrets and on the server.

## What is here

| Path | Installed as | Role |
|---|---|---|
| `apache/caissio.app-bootstrap.conf` | `/etc/apache2/sites-available/` | port 80 only, until the certificate exists |
| `apache/caissio.app.conf` | `/etc/apache2/sites-available/` | the site: redirects, headers, caching, compression, logs |
| `bin/caissio-deploy-gate` | `/usr/local/bin/` | forced command of the deploy key: upload, activate, list |
| `bin/caissio-activate` | `/usr/local/bin/` | checks a release, switches `current` atomically, reloads Apache, keeps 5 releases |
| `bin/caissio-anonlog` | `/usr/local/bin/` | Apache piped logger: anonymised addresses, one file per day, 7 days kept |
| `setup.sh` | — | idempotent installer of all the above |
| `matomo/` | see below | the statistics server, installed by `matomo/setup.sh` |
| `tests/` | — | unit tests of the logger and an end-to-end test in a Debian 11 container |

On the server: releases in `/srv/caissio/releases/<commit-sha>/` (`public/` and `apache-csp.conf`), the live one at `/srv/caissio/current`, logs in `/var/log/caissio/`.

## Requirements on the server

Debian with Apache 2.4 and the modules `ssl`, `headers`, `deflate`, `alias` and `dir` enabled (`setup.sh` enables none and stops if one is missing); `http2` is recommended (`a2enmod http2`: Debian's `http2.conf` turns HTTP/2 on for every site of the server, which is why `setup.sh` leaves it to you), `rsync` (with `rrsync`), `python3`, `sudo`, `certbot` with its Apache plugin, ports 80, 443 and the SSH port reachable from the internet.

If ufw limits the SSH port (`ufw limit`), a seventh connection within 30 seconds is refused. The workflow opens two; by hand, reuse one connection with `-o ControlMaster=auto -o ControlPath=~/.ssh/cm-%C -o ControlPersist=60`.

mod_evasive, if enabled, must allow a page visit's burst of requests (about 30): `DOSPageCount 10`, `DOSSiteCount 150`, `DOSBlockingPeriod 60` work.

## First installation

1. Generate the deploy key pair on your machine: `ssh-keygen -t ed25519 -N '' -C caissio-deploy -f caissio-deploy`.
2. On the server, from a checkout of this repository, as root: `deploy/setup.sh caissio-deploy.pub`. Without a certificate it enables the bootstrap host (port 80).
3. DNS at OVH: an `A` record for `caissio.app` to the server's public IPv4, and `www` as a `CNAME` to `caissio.app`. If the IPv4 is dynamic, create a DynHost for `caissio.app` in the OVH manager and add it to the server's ddclient configuration:
   ```
   protocol=dyndns2, server=www.ovh.com, login=<dynhost-login>, password='<dynhost-password>' caissio.app
   ```
   then `systemctl restart ddclient`. Check with `dig +short caissio.app` from outside.
4. Certificate, as root: `certbot certonly --apache -d caissio.app -d www.caissio.app --deploy-hook "systemctl reload apache2"`; then `certbot renew --dry-run`.
5. Run `deploy/setup.sh caissio-deploy.pub` again: it switches to the full host.
6. Repository settings on GitHub:
   - secrets `DEPLOY_HOST` (the server's host name), `DEPLOY_PORT` (its SSH port), `DEPLOY_KEY` (the private key `caissio-deploy`), `DEPLOY_KNOWN_HOSTS` (output of `ssh-keyscan -p <port> <host>`);
   - variables `LEGAL_HOST_NAME`, `LEGAL_HOST_ADDRESS`, `LEGAL_HOST_PHONE`: the host details of the legal notice (kept out of the repository; the build reads them, publication refuses empty ones);
   - variable `DEPLOY_ENABLED` = `true` once those three are set.

From then on, every push builds the site, and every push to `main` publishes it (`.github/workflows/deploy.yml`).

## Statistics (Matomo)

Design: `openspec/changes/add-audience-measurement/design.md`. Matomo's interface is at `https://stats.caissio.app/`; the site sends its hits to `https://caissio.app/stats/matomo.php`, the only Matomo file reachable from `caissio.app`.

| Path | Installed as | Role |
|---|---|---|
| `matomo/apache/stats.caissio.app-bootstrap.conf` | `/etc/apache2/sites-available/` | port 80 only, until the certificate exists |
| `matomo/apache/stats.caissio.app.conf` | `/etc/apache2/sites-available/` | Matomo's interface, its `.htaccess` files honoured, not indexed |
| `matomo/php-fpm-pool.conf` | `/etc/php/<version>/fpm/pool.d/matomo.conf` | PHP-FPM pool of the `matomo` user, socket `/run/php/matomo.sock` |
| `matomo/database.sql` | — | database and user `matomo`, Unix socket login, no password |
| `matomo/systemd/` | `/etc/systemd/system/` | hourly report archiving, nightly database dump |
| `matomo/bin/matomo-backup` | `/usr/local/bin/` | the dump: `/var/backups/matomo/`, 7 days kept |
| `matomo/setup.sh` | — | idempotent installer of all the above |

Requirements: the site installed by `setup.sh`, PHP-FPM with `pdo_mysql`, `mbstring`, `xml`, `gd` and `curl` (8.3 by default, `matomo/setup.sh <version>` otherwise), MariaDB 10.5 or later, the Apache modules `proxy_fcgi` and `setenvif`. Matomo 6 needs MariaDB 10.6: on Debian 11, stay on Matomo 5.

1. As root: `deploy/matomo/setup.sh`. If MariaDB's root needs a password, it prints `matomo/database.sql` and stops: run that file once with your administrator login (`mysql -u root -p < deploy/matomo/database.sql`) and run the setup again.
2. DNS at OVH: `stats` as a `CNAME` to `caissio.app.`. Then `certbot certonly --apache -d stats.caissio.app --deploy-hook "systemctl reload apache2"` and `deploy/matomo/setup.sh` again: it switches to the full host.
3. The release, its signature checked (`F529A27008477483777FC23D63BB30D0E5D2C749` is Matomo's release key):
   ```sh
   v=$(curl -fsS "https://api.matomo.org/1.0/getLatestVersion/?release_channel=latest_5x_stable")
   d=$(mktemp -d) && cd "$d"
   curl -fsSLO "https://builds.matomo.org/matomo-$v.zip" && curl -fsSLO "https://builds.matomo.org/matomo-$v.zip.asc"
   export GNUPGHOME="$d/gnupg" && mkdir -m 700 "$GNUPGHOME"
   curl -fsSL https://builds.matomo.org/signature.asc | gpg --import
   gpg --fingerprint     # must show F529 A270 0847 7483 777F  C23D 63BB 30D0 E5D2 C749
   gpg --verify "matomo-$v.zip.asc" "matomo-$v.zip"     # must say "Good signature"
   unzip -q "matomo-$v.zip" 'matomo/*' && sudo rsync -a --chown=matomo:matomo matomo/ /srv/matomo/
   sudo apache2ctl graceful     # activates /stats/matomo.php on caissio.app
   ```
4. `https://stats.caissio.app/`: database server `localhost`, login `matomo`, no password, database `matomo`; your super user (a long, unique password; two-factor authentication in its personal settings is optional); website `https://caissio.app`, which must get the id 1. Bots find the host within a minute of its certificate: until the super user exists, keep the installer to your own network with a `/srv/matomo/.htaccess` holding `Require ip <your network>`, and delete that file afterwards.
5. Settings, as root:
   ```sh
   m="sudo -u matomo php8.3 /srv/matomo/console"
   $m config:set --section=General --key=enable_browser_archiving_triggering --value=0
   $m config:set --section=General --key=force_ssl --value=1
   $m config:set --section=General --key=enable_auto_update --value=0
   $m config:set --section=CnilPolicy --key=cnil_v1_policy_enabled --value=1   # CNIL mode, locked in the interface
   ```
   Then, in Administration › Privacy › Anonymize data: IP addresses anonymised by 2 bytes, also for geolocation; referrers anonymised to their domain ("Keep only the domain"); old raw data deleted after 13 months (395 days). Check Administration › Privacy › Compliance: every criterion compliant, the opt-out one unknown (answered in the self-assessment). Record each criterion in `matomo/cnil-self-assessment.md`.

Monthly: step 3 with the new 5.x version, then `sudo -u matomo php8.3 /srv/matomo/console core:update --yes`. Restoring a dump: `zcat /var/backups/matomo/matomo-<date>.sql.gz | sudo -u matomo mysql matomo`. Removing: `a2dissite stats.caissio.app`, delete `/etc/php/<version>/fpm/pool.d/matomo.conf`, the four `matomo-*` units, `/srv/matomo`, `/var/backups/matomo`, the `matomo` database and users, then reload Apache and PHP-FPM.

## By hand

```sh
npm run build:release                      # .output/public and .output/apache-csp.conf
mkdir -p /tmp/release && cp -a .output/public /tmp/release/ && cp .output/apache-csp.conf /tmp/release/
rsync -a --delete -e "ssh -i caissio-deploy -p <port>" /tmp/release/ deploy@<host>:<sha>/
ssh -i caissio-deploy -p <port> deploy@<host> activate <sha>
ssh -i caissio-deploy -p <port> deploy@<host> list            # releases, newest first, live one marked
ssh -i caissio-deploy -p <port> deploy@<host> activate <older-sha>   # rollback
```

`<sha>` is 7 to 40 lowercase hexadecimal characters. `activate` refuses a release without `public/index.html` or whose `apache-csp.conf` is not a single `Content-Security-Policy` header line, and switches back if `apache2ctl configtest` fails.

## Removing the site

As root: `a2dissite caissio.app && apache2ctl graceful`, then delete `/srv/caissio`, `/var/log/caissio`, `/etc/sudoers.d/caissio-deploy`, `/usr/local/bin/caissio-*` and the `deploy` user.

## Tests

```sh
python3 -m unittest discover -s deploy/tests   # the log anonymiser
npm run build:release && deploy/tests/run.sh   # everything, in a Debian 11 container with Apache
```

`run.sh` uses `docker`, or Docker Desktop's `docker.exe` from WSL. The container reproduces the server (Apache 2.4.67 from Debian 11, certbot's TLS options, another site using `Define`, sshd), runs `setup.sh` in both phases, publishes through the deploy key and checks redirects, headers, caching, compression, refusals, rollback, pruning and logs.
