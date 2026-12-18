#!/usr/bin/env bash
set -euo pipefail

APP_DIR="/opt/student-dashboard"
DOMAIN="student.mojogroup.online"
VPS_IP="189.72.149.17"
SITE_NAME="student-dashboard"
COMPOSE_FILE="docker-compose.prod.yml"

echo "==> Deploying Student Portal (${DOMAIN})..."
cd "${APP_DIR}"

# 1. Sync Nginx config (skip overwrite if Certbot SSL has already configured HTTPS)
if [ -f "deploy/nginx-student-dashboard.conf" ] && [ -d "/etc/nginx/sites-available" ]; then
  if ! grep -q "managed by Certbot" "/etc/nginx/sites-available/${SITE_NAME}" 2>/dev/null; then
    cp deploy/nginx-student-dashboard.conf "/etc/nginx/sites-available/${SITE_NAME}"
    ln -sf "/etc/nginx/sites-available/${SITE_NAME}" "/etc/nginx/sites-enabled/${SITE_NAME}"
    rm -f /etc/nginx/sites-enabled/default
    nginx -t
    systemctl reload nginx
  fi
fi

# 2. Build and restart container
echo "==> Building Student Portal Docker image..."
docker compose -f "${COMPOSE_FILE}" build

echo "==> Starting Student Portal container..."
docker compose -f "${COMPOSE_FILE}" up -d --remove-orphans

# 3. Verify local health
echo "==> Verifying http://127.0.0.1:3001/login..."
for i in $(seq 1 25); do
  if curl -fsS http://127.0.0.1:3001/login >/dev/null 2>&1; then
    echo "==> Student Portal is healthy!"
    break
  fi
  if [ "$i" -eq 25 ]; then
    echo "ERROR: Student Portal failed health check! Logs:"
    docker compose -f "${COMPOSE_FILE}" logs --tail=60
    exit 1
  fi
  sleep 2
done

# 4. Auto-issue free Let's Encrypt HTTPS SSL if DNS points to this VPS
RESOLVED_IP=$(getent ahostsv4 "${DOMAIN}" 2>/dev/null | awk '{print $1; exit}' || true)
if [ "${RESOLVED_IP}" = "${VPS_IP}" ] && [ ! -f "/etc/letsencrypt/live/${DOMAIN}/fullchain.pem" ]; then
  echo "==> DNS for ${DOMAIN} points to ${VPS_IP}. Issuing free HTTPS SSL certificate..."
  if ! command -v certbot >/dev/null 2>&1; then
    export DEBIAN_FRONTEND=noninteractive
    apt-get update -y
    apt-get install -y certbot python3-certbot-nginx
  fi
  certbot --nginx --non-interactive --agree-tos --register-unsafely-without-email -d "${DOMAIN}" --redirect || echo "WARN: Certbot will retry on next deploy."
else
  echo "==> SSL check: resolved=${RESOLVED_IP:-none}, cert_exists=$([ -f "/etc/letsencrypt/live/${DOMAIN}/fullchain.pem" ] && echo yes || echo no)"
fi

docker image prune -f >/dev/null 2>&1 || true
echo "==> Student Portal deployment complete!"
