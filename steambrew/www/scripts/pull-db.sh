#!/usr/bin/env bash
set -euo pipefail

HOST="${STEAMBREW_HOST:-marley}"
REMOTE_DB="${STEAMBREW_REMOTE_DB:-/home/ubuntu/net/storage/steambrew/steambrew.db}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DEST="${1:-$ROOT/.data/steambrew.db}"
REMOTE_TMP="/tmp/steambrew-pull-$$.db"

mkdir -p "$(dirname "$DEST")"

ssh "$HOST" python3 - "$REMOTE_DB" "$REMOTE_TMP" <<'PY'
import sqlite3, sys
src = sqlite3.connect("file:" + sys.argv[1] + "?mode=ro", uri=True)
dst = sqlite3.connect(sys.argv[2])
src.backup(dst)
result = dst.execute("pragma integrity_check").fetchone()[0]
dst.close()
src.close()
if result != "ok":
    sys.exit("integrity check failed: " + result)
PY

trap 'ssh "$HOST" rm -f "$REMOTE_TMP"' EXIT

rm -f "$DEST" "$DEST-wal" "$DEST-shm"
scp -q "$HOST:$REMOTE_TMP" "$DEST"
echo "Pulled $HOST:$REMOTE_DB -> $DEST"
