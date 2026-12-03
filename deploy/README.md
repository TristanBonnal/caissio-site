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
