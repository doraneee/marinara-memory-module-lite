#!/usr/bin/env python3
"""Writes the Marinara personal extension files next to extension.js (deliverable/): manifest.json, extension.css and
the zip to import. Run after `node extension/build.mjs`."""
from pathlib import Path
import json, re, sys, zipfile

root = Path(__file__).resolve().parent.parent
out = root / 'deliverable'
runtime = (root / 'memory-module' / 'marinara-memory-runtime.cjs').read_text(encoding='utf-8')
version = re.search(r"const VERSION = '([^']+)'", runtime).group(1)
js = out / 'extension.js'
if not js.exists():
    sys.exit('deliverable/extension.js is missing: run `node extension/build.mjs` first')
manifest = {
    "kind": "marinara.personal-extension",
    "version": 1,
    "config": {
        "name": "기억 서재",
        "version": version,
        "description": "장기 기억 모듈(비공식)의 화면 · 라이트판입니다. 장면·사실·할 일·대사를 보고 고치고, 손보기(대사 검수·이름 정리·AI 정리)와 백업, 영어로 쓰는 방의 말꼬리로 화자 채우기를 씁니다. 기억은 서버의 기억 모듈에 있습니다. 서버에 기억 모듈(라이트판)을 먼저 설치해 주세요.",
        "runtime": "client",
        "enabled": False,
        "capabilities": ["full_page_access"],
        "jsPath": "extension.js",
        "cssPath": "extension.css",
    },
}
text = js.read_text(encoding='utf-8')
HEADER = ('/* 기억 서재 · 라이트판 — 마리나라 엔진용 기억 모듈(비공식)의 화면. MIT License, 원작 Copyright (c) 2026 tlsiddl '
          '(github.com/tlsiddl/marinara-memory-module). 함께 묶음: Preact (MIT, (c) 2015-present Jason Miller), '
          '@preact/signals (MIT, (c) 2022-present Preact Team). */\n')
if not text.startswith('/*'):
    js.write_text(HEADER + text, encoding='utf-8')
(out / 'extension.css').write_text('/* UI styles live in an isolated ShadowRoot. */\n', encoding='utf-8')
(out / 'manifest.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
name = out / 'memory-library-module.personal-extension.zip'
with zipfile.ZipFile(name, 'w', zipfile.ZIP_DEFLATED) as z:
    for f in ['manifest.json', 'extension.js', 'extension.css']:
        z.write(out / f, f)
print(name, name.stat().st_size)
