#!/usr/bin/env sh
# Télécharge le binaire officiel de PocketBase dans server/pocketbase.
# Usage : ./scripts/get-pocketbase.sh [version]
set -eu

VERSION="${1:-${PB_VERSION:-0.40.6}}"
DIR="$(cd "$(dirname "$0")/.." && pwd)"

case "$(uname -s)" in
  Linux) OS=linux ;;
  Darwin) OS=darwin ;;
  *) echo "Système non pris en charge : $(uname -s)" >&2; exit 1 ;;
esac

case "$(uname -m)" in
  x86_64|amd64) ARCH=amd64 ;;
  aarch64|arm64) ARCH=arm64 ;;
  armv7l) ARCH=armv7 ;;
  *) echo "Architecture non prise en charge : $(uname -m)" >&2; exit 1 ;;
esac

URL="https://github.com/pocketbase/pocketbase/releases/download/v${VERSION}/pocketbase_${VERSION}_${OS}_${ARCH}.zip"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

echo "Téléchargement de PocketBase ${VERSION} (${OS}/${ARCH})…"
curl -fsSL -o "$TMP/pb.zip" "$URL"
unzip -q -o "$TMP/pb.zip" pocketbase -d "$TMP"
mv "$TMP/pocketbase" "$DIR/pocketbase"
chmod +x "$DIR/pocketbase"
"$DIR/pocketbase" --version
