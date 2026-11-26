#!/usr/bin/env bash
# Plain HTTP health check of every source base URL (no crawler involved).
cd "$(dirname "$0")/.." || exit 1
python3 - <<'PY' > /tmp/urls.txt
import json
d = json.load(open('lightnovel-crawler/sources/_index.json'))
seen = {}
for cid, c in d['crawlers'].items():
    for u in c['base_urls']:
        seen.setdefault(u, c['file_path'])
for u, f in sorted(seen.items()):
    print(u, f)
PY
cat /tmp/urls.txt | while read -r url file; do
  out=$(curl -sS -L --max-time 25 -A "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36" \
        -o /tmp/page.html -w "%{http_code} %{size_download} %{url_effective}" "$url" 2>/tmp/err.txt) || out="ERR 0 $url"
  title=$(grep -o -i -m1 "<title[^>]*>[^<]*" /tmp/page.html 2>/dev/null | sed 's/<title[^>]*>//' | tr -d '\r' | cut -c1-60)
  echo "$url | $file | $out | $title | $(head -c 100 /tmp/err.txt | tr '\n' ' ')"
done
