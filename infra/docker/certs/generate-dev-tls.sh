#!/usr/bin/env bash
# Local TLS for lpk.edzero.test / *.lpk.edzero.test. Do not commit cert or key (see root .gitignore).
set -euo pipefail
cd "$(dirname "$0")"
CERT="lpk.edzero.test.pem"
KEY="lpk.edzero.test-key.pem"

# Docker creates empty directories when bind-mounting missing files — remove before generating.
for f in "$CERT" "$KEY"; do
  if [[ -d "$f" ]]; then
    echo "Removing invalid directory $f (run certs before docker compose up)."
    rm -rf "$f"
  fi
done

if command -v mkcert >/dev/null 2>&1; then
  mkcert -cert-file "$CERT" -key-file "$KEY" lpk.edzero.test "*.lpk.edzero.test" 127.0.0.1 ::1
  chmod 600 "$KEY"
  echo "Wrote $CERT and $KEY via mkcert (run \`mkcert -install\` once on this machine if browsers still warn)."
else
  echo "mkcert not found; using openssl self-signed (browsers may warn). Install mkcert: https://github.com/FiloSottile/mkcert"
  openssl req -x509 -newkey rsa:2048 \
    -keyout "$KEY" \
    -out "$CERT" \
    -days 825 -nodes \
    -subj "/O=EDZero International Dev/CN=lpk.edzero.test" \
    -addext "subjectAltName=DNS:lpk.edzero.test,DNS:*.lpk.edzero.test,IP:127.0.0.1,IP:::1"
  chmod 600 "$KEY"
  echo "Wrote $CERT and $KEY (rebuild nginx if CA bundle changed)."
fi
