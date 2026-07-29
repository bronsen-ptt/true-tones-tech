@echo off
cd /d "C:\Users\B_T\Documents\Codex\2026-07-28\true-tones-tech"
set WRANGLER_LOG_PATH=.wrangler/wrangler.log
"C:\Users\B_T\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe" "node_modules\vinext\dist\cli.js" dev --host 127.0.0.1 --port 3004 1>"dev-preview.stdout.log" 2>"dev-preview.stderr.log"
