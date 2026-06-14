#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
INFRA_DIR="${ROOT_DIR}/infra"

LOCAL_COMPOSE_FILES=(-f "${INFRA_DIR}/docker-compose.local.yml")
LOCAL_COMPOSE_DEV_FILES=(-f "${INFRA_DIR}/docker-compose.local.yml" -f "${INFRA_DIR}/docker-compose.local.override.yml")
PROD_COMPOSE_FILES=(-f "${INFRA_DIR}/docker-compose.yml")

resolve_docker_stack() {
  case "${IJEF_DOCKER_STACK:-}" in
    local | prod) echo "$IJEF_DOCKER_STACK" ;;
    "")
      if [[ -f "${INFRA_DIR}/docker-compose.local.yml" ]]; then
        echo local
      else
        echo prod
      fi
      ;;
    *)
      echo "Invalid IJEF_DOCKER_STACK='${IJEF_DOCKER_STACK}' (use local or prod)." >&2
      exit 1
      ;;
  esac
}

consume_stack_flags() {
  REMAINING_CLI_ARGS=()
  local arg
  for arg in "$@"; do
    case "$arg" in
      --local) export IJEF_DOCKER_STACK=local ;;
      --prod) export IJEF_DOCKER_STACK=prod ;;
      *) REMAINING_CLI_ARGS+=("$arg") ;;
    esac
  done
}

ijef_compose() {
  local envf=()
  case "$(resolve_docker_stack)" in
    local)
      [[ -f "${INFRA_DIR}/.env.local" ]] && envf=(--env-file "${INFRA_DIR}/.env.local")
      docker compose "${envf[@]}" "${LOCAL_COMPOSE_FILES[@]}" "$@"
      ;;
    prod)
      [[ -f "${INFRA_DIR}/.env.prod" ]] && envf=(--env-file "${INFRA_DIR}/.env.prod")
      docker compose "${envf[@]}" "${PROD_COMPOSE_FILES[@]}" "$@"
      ;;
  esac
}

load_env_file() {
  local file="$1"
  if [[ -f "$file" ]]; then
    set -o allexport
    # shellcheck disable=SC1090
    source "$file"
    set +o allexport
  fi
}

usage() {
  cat <<EOF
Usage:
  dockhelp init [--local|--prod]     Copy env example and generate local TLS certs (--local default)
  dockhelp certs                     Generate mkcert TLS for ijefcorp.test (local dev)
  dockhelp compose [args] [--local|--prod]   Run docker compose (default stack: local if local compose exists)
  dockhelp up|down|build|logs [args] [--local|--prod]
  dockhelp dev                       Local stack with CMS autoReload (strapi develop)
  dockhelp shell <service>           Open shell in cms|frontend|postgres|nginx|minio|pgadmin
  dockhelp seed                      Run CMS database seeders
  dockhelp reset-pgadmin [--local]   Reset pgAdmin login to PGADMIN_DEFAULT_* in .env.local (wipes pgAdmin data)
  dockhelp certbot-init [--prod]     Obtain Let's Encrypt certs (nginx must be up, port 80 reachable)
  dockhelp certbot-renew [--prod]    Renew certs and reload nginx

  Env: IJEF_DOCKER_STACK=local|prod
       --local / --prod on commands override stack for that invocation only.

Local hosts (/etc/hosts):
  127.0.0.1 ijefcorp.test www.ijefcorp.test cms.ijefcorp.test s3.ijefcorp.test minio.ijefcorp.test pgadmin.ijefcorp.test
EOF
}

run_init() {
  local stack=local
  for arg in "$@"; do
    case "$arg" in
      --prod) stack=prod ;;
      --local) stack=local ;;
    esac
  done

  if [[ "$stack" == local ]]; then
    if [[ ! -f "${INFRA_DIR}/.env.local" ]]; then
      cp "${INFRA_DIR}/.env.local.example" "${INFRA_DIR}/.env.local"
      echo "Created ${INFRA_DIR}/.env.local — review secrets before deploy."
    fi
    chmod +x "${INFRA_DIR}/docker/certs/generate-dev-tls.sh"
    chmod +x "${INFRA_DIR}/docker/minio/entrypoint.sh"
    "${INFRA_DIR}/docker/certs/generate-dev-tls.sh"
    mkdir -p "${INFRA_DIR}/certbot/www" "${INFRA_DIR}/certbot/conf"
  else
    if [[ ! -f "${INFRA_DIR}/.env.prod" ]]; then
      cp "${INFRA_DIR}/.env.prod.example" "${INFRA_DIR}/.env.prod"
      echo "Created ${INFRA_DIR}/.env.prod — set strong secrets before deploy."
    fi
    mkdir -p "${INFRA_DIR}/certbot/www" "${INFRA_DIR}/certbot/conf"
  fi
}

run_certs() {
  chmod +x "${INFRA_DIR}/docker/certs/generate-dev-tls.sh"
  "${INFRA_DIR}/docker/certs/generate-dev-tls.sh"
}

ensure_local_certs() {
  local cert="${INFRA_DIR}/docker/certs/ijefcorp.test.pem"
  local key="${INFRA_DIR}/docker/certs/ijefcorp.test-key.pem"

  if [[ -d "$cert" || -d "$key" ]] || [[ ! -f "$cert" || ! -f "$key" ]]; then
    echo "Local TLS certs missing or invalid — generating with mkcert/openssl..."
    run_certs
  fi
}

ijef_compose_local() {
  ensure_local_certs
  ijef_compose "$@"
}

run_certbot_init() {
  export IJEF_DOCKER_STACK=prod
  load_env_file "${INFRA_DIR}/.env.prod"
  local email="${CERTBOT_EMAIL:-admin@ijefcorp.id}"
  local domains="${CERTBOT_DOMAINS:-ijefcorp.id,www.ijefcorp.id,cms.ijefcorp.id,s3.ijefcorp.id,minio.ijefcorp.id}"
  local -a domain_args=()
  local d
  IFS=',' read -ra parts <<<"$domains"
  for d in "${parts[@]}"; do
    domain_args+=(-d "$d")
  done

  ijef_compose run --rm certbot certonly --webroot -w /var/www/certbot \
    --email "$email" --agree-tos --no-eff-email \
    "${domain_args[@]}"
  ijef_compose exec nginx nginx -s reload || true
}

run_certbot_renew() {
  export IJEF_DOCKER_STACK=prod
  ijef_compose run --rm certbot renew
  ijef_compose exec nginx nginx -s reload || true
}

run_shell() {
  local service="${1:-cms}"
  case "$service" in
    cms | frontend | postgres | nginx | minio | pgadmin)
      ijef_compose exec "$service" sh
      ;;
    *)
      echo "Unknown service: $service (use cms|frontend|postgres|nginx|minio|pgadmin)" >&2
      exit 1
      ;;
  esac
}

run_seed() {
  ijef_compose exec cms npm run seed --workspace=cms
}

run_reset_pgadmin() {
  export IJEF_DOCKER_STACK=local
  echo "Stopping pgAdmin and removing persisted data (servers, saved passwords)..."
  ijef_compose stop pgadmin
  ijef_compose rm -f pgadmin
  local vol
  vol="$(docker volume ls -q | grep '_pgadmin_data$' | head -1)"
  if [[ -n "$vol" ]]; then
    docker volume rm -f "$vol"
  fi
  ijef_compose up -d pgadmin
  echo "pgAdmin recreated. Login with PGADMIN_DEFAULT_EMAIL / PGADMIN_DEFAULT_PASSWORD from infra/.env.local"
}

run_dev() {
  export IJEF_DOCKER_STACK=local
  ensure_local_certs
  local envf=()
  [[ -f "${INFRA_DIR}/.env.local" ]] && envf=(--env-file "${INFRA_DIR}/.env.local")
  docker compose "${envf[@]}" "${LOCAL_COMPOSE_DEV_FILES[@]}" up -d --build
}

main() {
  local cmd="${1:-help}"
  shift || true

  case "$cmd" in
    help | -h | --help)
      usage
      ;;
    init)
      run_init "$@"
      ;;
    certs)
      run_certs
      ;;
    compose)
      consume_stack_flags "$@"
      if [[ "$(resolve_docker_stack)" == local ]]; then
        ijef_compose_local "${REMAINING_CLI_ARGS[@]}"
      else
        ijef_compose "${REMAINING_CLI_ARGS[@]}"
      fi
      ;;
    up | down | build | logs | ps | restart)
      consume_stack_flags "$@"
      if [[ "$(resolve_docker_stack)" == local && "$cmd" != "down" ]]; then
        ensure_local_certs
      fi
      ijef_compose "$cmd" "${REMAINING_CLI_ARGS[@]}"
      ;;
    dev)
      run_dev
      ;;
    shell | sh)
      consume_stack_flags "$@"
      run_shell "${REMAINING_CLI_ARGS[0]:-cms}"
      ;;
    seed)
      consume_stack_flags "$@"
      run_seed
      ;;
    reset-pgadmin)
      consume_stack_flags "$@"
      run_reset_pgadmin
      ;;
    certbot-init)
      run_certbot_init
      ;;
    certbot-renew)
      run_certbot_renew
      ;;
    *)
      echo "Unknown command: $cmd" >&2
      usage >&2
      exit 1
      ;;
  esac
}

main "$@"
