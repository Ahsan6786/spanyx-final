#!/usr/bin/env bash
# Ubuntu 24.04 ARM64 (t4g.micro) one-time bootstrap for SPANYX.
set -euo pipefail

export DEBIAN_FRONTEND=noninteractive

# 1. Configure 1 GB emergency swapfile (low swappiness for SSD longevity)
if [[ ! -f /swapfile ]]; then
  fallocate -l 1G /swapfile
  chmod 600 /swapfile
  mkswap /swapfile
  swapon /swapfile
  echo '/swapfile none swap sw 0 0' >> /etc/fstab
  sysctl -w vm.swappiness=10
  echo 'vm.swappiness=10' > /etc/sysctl.d/99-spanyx-swap.conf
fi

# 2. Base packages, Nginx, Certbot, SQLite CLI, AWS CLI v2
apt-get update -y
apt-get install -y ca-certificates curl gnupg unzip sqlite3 nginx certbot python3-certbot-nginx ufw

# 3. Install Node.js 22 LTS (ARM64)
if ! command -v node >/dev/null 2>&1 || [[ "$(node -v | cut -d. -f1 | tr -d v)" -lt 22 ]]; then
  curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
  apt-get install -y nodejs
fi

# 4. Install AWS CLI v2 ARM64 if absent
if ! command -v aws >/dev/null 2>&1; then
  curl -fsSL "https://awscli.amazonaws.com/awscli-exe-linux-aarch64.zip" -o /tmp/awscliv2.zip
  unzip -q /tmp/awscliv2.zip -d /tmp
  /tmp/aws/install
  rm -rf /tmp/aws /tmp/awscliv2.zip
fi

# 5. Install PM2 globally
npm install -g pm2

# 6. Create dedicated directories
mkdir -p /var/www/spanyx /var/lib/spanyx/data /var/lib/spanyx/uploads/blogs /var/lib/spanyx/backups /var/log/spanyx /var/www/certbot
chown -R ubuntu:ubuntu /var/www/spanyx /var/lib/spanyx /var/log/spanyx

# 7. Configure host firewall (HTTP, HTTPS, SSH)
ufw default deny incoming
ufw default allow outgoing
ufw allow OpenSSH
ufw allow 'Nginx Full'
ufw --force enable

echo "[spanyx-setup] Node $(node -v), npm $(npm -v), sqlite3 $(sqlite3 --version), nginx ready."
