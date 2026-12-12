#!/usr/bin/env bash
# Safe online SQLite WAL-aware backup to dedicated SPANYX S3 bucket.
set -euo pipefail

DB_PATH="${DATABASE_PATH:-/var/lib/spanyx/data/spanyx_intelligence.db}"
UPLOADS_DIR="${UPLOADS_DIR:-/var/lib/spanyx/uploads}"
S3_BUCKET="${SPANYX_BACKUP_BUCKET:?SPANYX_BACKUP_BUCKET must be set}"
AWS_REGION="${AWS_REGION:-ap-south-1}"
LOCAL_BACKUP_DIR="/var/lib/spanyx/backups"
TIMESTAMP="$(date -u +%Y%m%d_%H%M%SZ)"

mkdir -p "$LOCAL_BACKUP_DIR"

if [[ ! -f "$DB_PATH" ]]; then
  echo "[spanyx-backup] ERROR: SQLite database not found at $DB_PATH" >&2
  exit 1
fi

TMP_DB="${LOCAL_BACKUP_DIR}/spanyx_intelligence_${TIMESTAMP}.db"
ARCHIVE="${TMP_DB}.gz"

# Perform atomic online hot backup (safely flushes/reads WAL state without locking out active writers)
sqlite3 "$DB_PATH" ".timeout 10000" ".backup '${TMP_DB}'"
gzip -9 "$TMP_DB"

aws s3 cp "$ARCHIVE" "s3://${S3_BUCKET}/db-backups/spanyx_intelligence_${TIMESTAMP}.db.gz" \
  --region "$AWS_REGION" \
  --only-show-errors

# Sync blog uploads cleanly to S3
if [[ -d "$UPLOADS_DIR" ]]; then
  aws s3 sync "$UPLOADS_DIR" "s3://${S3_BUCKET}/uploads/" \
    --region "$AWS_REGION" \
    --only-show-errors
fi

# Retain last 7 days of local compressed backups on EBS
find "$LOCAL_BACKUP_DIR" -name "spanyx_intelligence_*.db.gz" -type f -mtime +7 -delete

echo "[spanyx-backup] Completed $TIMESTAMP -> s3://${S3_BUCKET}"
