#!/bin/sh
# Builds the extension (deliverable/) from extension/: needs Node 20+ and `npm install` in extension/ once.
set -e
cd "$(dirname "$0")/.."
(cd extension && node build.mjs)
python3 tools/package_extension.py
