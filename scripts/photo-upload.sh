#!/usr/bin/env bash
# Upload a photo to ibx: original to photo/, site copy to photo-1080/.
# Thin wrapper around `p photo` (~/Developer/p).
#
# Usage: scripts/photo-upload.sh <input-file> [name]
#        [--max-width px] [--max-height px] [--quality n] [--source-quality n]
set -euo pipefail
exec "${P_BIN:-$HOME/.local/bin/p}" photo "$@"
