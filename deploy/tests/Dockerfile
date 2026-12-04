# A Debian 11 Apache server shaped like the production Pi, to test deploy/ end to end.
FROM debian:bullseye
# Debian 11 left LTS in August 2026 and moved to archive.debian.org, which carries the
# bullseye-security versions the Pi runs (Apache 2.4.67-1~deb11u3).
RUN printf '%s\n' \
        'deb http://archive.debian.org/debian bullseye main' \
        'deb http://archive.debian.org/debian-security bullseye-security main' \
        > /etc/apt/sources.list \
    && apt-get -o Acquire::Check-Valid-Until=false update \
    && DEBIAN_FRONTEND=noninteractive apt-get install -y --no-install-recommends \
        apache2 python3 rsync sudo openssh-server openssh-client curl ca-certificates \
        openssl ssl-cert shellcheck procps adduser \
        php7.4-fpm php7.4-mysql php7.4-mbstring php7.4-xml php7.4-gd php7.4-curl mariadb-server systemd \
    && rm -rf /var/lib/apt/lists/*
# Node.js 24 from NodeSource, as deploy/README.md installs it on the Pi.
RUN install -d -m 755 /etc/apt/keyrings \
    && curl -fsSL https://deb.nodesource.com/gpgkey/nodesource-repo.gpg.key -o /etc/apt/keyrings/nodesource.asc \
    && echo 'deb [signed-by=/etc/apt/keyrings/nodesource.asc] https://deb.nodesource.com/node_24.x nodistro main' \
        > /etc/apt/sources.list.d/nodesource.list \
    && apt-get -o Acquire::Check-Valid-Until=false update \
    && DEBIAN_FRONTEND=noninteractive apt-get install -y --no-install-recommends nodejs \
    && rm -rf /var/lib/apt/lists/*
COPY . /work
WORKDIR /work
CMD ["bash", "deploy/tests/server-test.sh"]
