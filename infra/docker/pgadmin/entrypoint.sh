#!/bin/sh
set -eu

# Generate pgpass + servers.json from Compose env (POSTGRES_*) before pgAdmin starts.
# Requires PGADMIN_REPLACE_SERVERS_ON_STARTUP=True in compose.

/venv/bin/python3 - <<'PY'
import json
import os

def escape_pgpass(value: str) -> str:
    return value.replace("\\", "\\\\").replace(":", "\\:")

host = os.environ.get("PGADMIN_POSTGRES_HOST", "postgres")
port = os.environ.get("PGADMIN_POSTGRES_PORT", "5432")
user = os.environ["POSTGRES_USER"]
password = escape_pgpass(os.environ["POSTGRES_PASSWORD"])
db = os.environ["POSTGRES_DB"]
server_name = os.environ.get("PGADMIN_SERVER_NAME", "EDZero PostgreSQL")

pgpass_path = "/var/lib/pgadmin/.pgpass"
with open(pgpass_path, "w", encoding="utf-8") as fh:
    fh.write(f"{host}:{port}:*:{user}:{password}\n")
os.chmod(pgpass_path, 0o600)

servers = {
    "Servers": {
        "1": {
            "Name": server_name,
            "Group": "EDZero",
            "Host": host,
            "Port": int(port),
            "MaintenanceDB": db,
            "Username": user,
            "PassFile": pgpass_path,
            "SSLMode": "prefer",
        }
    }
}
with open("/var/lib/pgadmin/servers.json", "w", encoding="utf-8") as fh:
    json.dump(servers, fh, indent=2)
PY

exec /entrypoint.sh "$@"
