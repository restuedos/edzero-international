#!/usr/bin/env bash
# Thin wrapper — prefer umbrella: ../dockhelp
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
UMBRELLA="${ROOT_DIR}/../dockhelp"
INFRA_DIR="${ROOT_DIR}/infra"

usage() {
  cat <<EOF
Prefer umbrella from Projects/edzero/:

  dockhelp init
  dockhelp up tools|international|site|all
  dockhelp status
  dockhelp down

LPK-only (this repo):
  ./docker-helper.sh up|down|logs|dev [--local|--prod]
  ./docker-helper.sh seed | shell <cms|frontend|postgres>
  ./docker-helper.sh certbot-init | certbot-renew
EOF
}

edzero_compose_local() {
  [[ -f "${INFRA_DIR}/.env.local" ]] || {
    echo "missing infra/.env.local — run: ../dockhelp init" >&2
    exit 1
  }
  if ! docker network inspect edzero_shared >/dev/null 2>&1; then
    echo "network edzero_shared missing — run: ../dockhelp up tools" >&2
    exit 1
  fi
  docker compose --project-directory "${INFRA_DIR}" --env-file "${INFRA_DIR}/.env.local" \
    -f "${INFRA_DIR}/docker-compose.local.yml" "$@"
}

edzero_compose_prod() {
  [[ -f "${INFRA_DIR}/.env.prod" ]] || {
    echo "missing infra/.env.prod" >&2
    exit 1
  }
  docker compose --project-directory "${INFRA_DIR}" --env-file "${INFRA_DIR}/.env.prod" \
    -f "${INFRA_DIR}/docker-compose.yml" "$@"
}

cmd="${1:-help}"
shift || true

case "$cmd" in
  help|-h|--help) usage ;;
  init|up|down|status|ps|tools|international|lpk|site|all)
    [[ -x "$UMBRELLA" ]] || chmod +x "${ROOT_DIR}/../docker-helper.sh"
    exec "$UMBRELLA" "$cmd" "$@"
    ;;
  up-local)
    # explicit local LPK only (shared edge already up)
    edzero_compose_local up -d --remove-orphans "$@"
    ;;
  logs|ps|restart|build)
    stack=local
    args=()
    for a in "$@"; do
      case "$a" in
        --prod) stack=prod ;;
        --local) stack=local ;;
        *) args+=("$a") ;;
      esac
    done
    if [[ "$stack" == prod ]]; then
      edzero_compose_prod "$cmd" "${args[@]}"
    else
      edzero_compose_local "$cmd" "${args[@]}"
    fi
    ;;
  # Legacy: ./docker-helper.sh up --local|--prod
  # Conflict with umbrella \`up\` — use up-local or --prod here via explicit path:
  #   ./docker-helper.sh compose-up --prod
  compose-up)
    stack=local
    args=()
    for a in "$@"; do
      case "$a" in
        --prod) stack=prod ;;
        --local) stack=local ;;
        *) args+=("$a") ;;
      esac
    done
    if [[ "$stack" == prod ]]; then
      edzero_compose_prod up -d --remove-orphans "${args[@]}"
    else
      edzero_compose_local up -d --remove-orphans "${args[@]}"
    fi
    ;;
  compose-down)
    stack=local
    for a in "$@"; do
      [[ "$a" == --prod ]] && stack=prod
    done
    if [[ "$stack" == prod ]]; then
      edzero_compose_prod down --remove-orphans
    else
      edzero_compose_local down --remove-orphans
    fi
    ;;
  dev)
    [[ -f "${INFRA_DIR}/.env.local" ]] || { echo "missing infra/.env.local" >&2; exit 1; }
    if ! docker network inspect edzero_shared >/dev/null 2>&1; then
      echo "network edzero_shared missing — run: ../dockhelp up tools" >&2
      exit 1
    fi
    docker compose --project-directory "${INFRA_DIR}" --env-file "${INFRA_DIR}/.env.local" \
      -f "${INFRA_DIR}/docker-compose.local.yml" \
      -f "${INFRA_DIR}/docker-compose.local.override.yml" \
      up -d --build --remove-orphans
    ;;
  shell|sh)
    svc="${1:-cms}"
    edzero_compose_local exec "$svc" sh
    ;;
  seed)
    edzero_compose_local exec cms npm run seed --workspace=cms
    ;;
  certbot-init)
    # shellcheck disable=SC1091
    set -a && source "${INFRA_DIR}/.env.prod" && set +a
    email="${CERTBOT_EMAIL:-admin@edzero.co.id}"
    domains="${CERTBOT_DOMAINS:-lpk.edzero.co.id,cms.edzero.co.id,s3.edzero.co.id,minio.edzero.co.id}"
    domain_args=()
    IFS=',' read -ra parts <<<"$domains"
    for d in "${parts[@]}"; do domain_args+=(-d "$d"); done
    edzero_compose_prod run --rm certbot certonly --webroot -w /var/www/certbot \
      --email "$email" --agree-tos --no-eff-email "${domain_args[@]}"
    edzero_compose_prod exec nginx nginx -s reload || true
    ;;
  certbot-renew)
    edzero_compose_prod run --rm certbot renew
    edzero_compose_prod exec nginx nginx -s reload || true
    ;;
  *)
    usage >&2
    exit 1
    ;;
esac
