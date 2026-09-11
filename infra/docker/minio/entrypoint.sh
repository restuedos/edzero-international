#!/bin/sh
set -e

: "${AWS_BUCKET:=edzero-lpk}"

minio server /data --console-address ":9001" &

MINIO_PID=$!

echo "Waiting for MinIO to become ready..."
until curl -sf http://localhost:9000/minio/health/live >/dev/null; do
  sleep 1
done
echo "MinIO is up."

mc alias set local http://localhost:9000 "$MINIO_ROOT_USER" "$MINIO_ROOT_PASSWORD"

mc mb --ignore-existing "local/$AWS_BUCKET"
mc anonymous set download "local/$AWS_BUCKET"

echo "Bucket ready: $AWS_BUCKET (public read)"

wait "$MINIO_PID"
