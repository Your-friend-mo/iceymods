import os
import re
import sys

base = r'c:\Users\m\Documents\iceymods'
sys.path.insert(0, base)
from build_seo_site import PRODUCTS, KEYWORD_PAGES_CONFIG

kw_checks = [
  ('index.html', 'iceymods', 30),
]
for cfg in KEYWORD_PAGES_CONFIG:
  kw_checks.append((cfg['file'], cfg['keyword'], 30))

all_passed = True
print("=== KEYWORD PAGES AUDIT ===")
for fn, kw, target in kw_checks:
  path = os.path.join(base, fn)
  with open(path, 'r', encoding='utf-8') as f:
    text = f.read()
  cnt = len(re.findall(re.escape(kw), text, re.IGNORECASE))
  status = 'PASS' if cnt == target else 'FAIL'
  print(f'{status}: {fn} -> "{kw}": {cnt}/{target}')
  if cnt != target:
    all_passed = False

print("\n=== PRODUCT PAGES AUDIT (25 PAGES) ===")
for p in PRODUCTS:
  path = os.path.join(base, 'app', f"{p['slug']}.html")
  title = p['name']
  with open(path, 'r', encoding='utf-8') as f:
    text = f.read()
  cnt = len(re.findall(re.escape(title), text, re.IGNORECASE))
  status = 'PASS' if cnt == 30 else 'FAIL'
  print(f'  {status}: {p["slug"]}.html -> "{title}": {cnt}/30')
  if cnt != 30:
    all_passed = False

# Check assets
print("\n=== ASSET INTEGRITY ===")
print("app.apk exists:", os.path.exists(os.path.join(base, "downloads", "app.apk")))
print("offers.json exists:", os.path.exists(os.path.join(base, "js", "offers.json")))
print("locker.js exists:", os.path.exists(os.path.join(base, "js", "locker.js")))
print("locker.css exists:", os.path.exists(os.path.join(base, "css", "locker.css")))
print("sitemap.xml exists:", os.path.exists(os.path.join(base, "sitemap.xml")))
print("robots.txt exists:", os.path.exists(os.path.join(base, "robots.txt")))
print("llms.txt exists:", os.path.exists(os.path.join(base, "llms.txt")))

print("\nOVERALL STATUS:", "100% VERIFIED SUCCESS" if all_passed else "FAILURES DETECTED")
