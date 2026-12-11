#!/usr/bin/env bash
# Valida index.html antes de commitar: sintaxe dos <script> inline + carga no jsdom + aba Balanço.
# Requer node; o jsdom é instalado em /tmp se ainda não existir.
set -e
[ -d /tmp/node_modules/jsdom ] || (cd /tmp && npm i jsdom --silent >/dev/null 2>&1)
export NODE_PATH="/tmp/node_modules:$NODE_PATH"
cd "$(dirname "$0")/.."
python3 - <<'PY'
import re
h=open('index.html',encoding='utf-8').read()
sc=re.findall(r'<script(?![^>]*src)[^>]*>(.*?)</script>',h,re.S)
open('/tmp/scripts.js','w').write('\n;\n'.join(sc))
PY
node --check /tmp/scripts.js && echo "sintaxe OK"
node tools/check.js | grep -i '^errors'
node tools/balanco.js | grep -E 'errors|em andamento|hoje' | head -5
