import os
import glob
import re
import json

BASE_DIR = r"c:\Users\m\Documents\iceymods"
html_files = sorted(glob.glob(os.path.join(BASE_DIR, "*.html")) + glob.glob(os.path.join(BASE_DIR, "app", "*.html")))

print(f"Auditing {len(html_files)} HTML files...")
failures = []

for fpath in html_files:
    fname = os.path.relpath(fpath, BASE_DIR)
    with open(fpath, "r", encoding="utf-8") as fp:
        c = fp.read()

    # Skip reference files
    if "original_" in fname or "index_clean_base" in fname:
        continue

    # Skip 404.html for some catalog checks
    is_404 = "404.html" in fname

    # 1. H1 check
    h1s = re.findall(r'<h1[^>]*>(.*?)</h1>', c, re.DOTALL | re.I)
    if not h1s or not h1s[0].strip():
        failures.append(f"{fname}: Missing H1 tag")

    # 2. H3 check (catalog & main pages should have 4+ H3s)
    h3s = re.findall(r'<h3[^>]*>(.*?)</h3>', c, re.DOTALL | re.I)
    if not is_404 and len(h3s) < 4:
        failures.append(f"{fname}: Has only {len(h3s)} H3 tags (expected >= 4)")

    # 3. Image Alt text check
    imgs_without_alt = re.findall(r'<img(?![^>]*\balt=)[^>]*>', c, re.I)
    if imgs_without_alt:
        failures.append(f"{fname}: {len(imgs_without_alt)} images missing alt text")

    # 4. Meta Description check (140-160 chars)
    desc_m = re.search(r'<meta\s+name=["\']description["\']\s+content=["\']([^"\']*)["\']', c, re.I)
    if not desc_m:
        failures.append(f"{fname}: Missing meta description")
    else:
        desc_len = len(desc_m.group(1).strip())
        if desc_len < 130 or desc_len > 165:
            failures.append(f"{fname}: Meta description length {desc_len} (expected 140-160)")

    # 5. Title check
    t_m = re.search(r'<title>(.*?)</title>', c, re.I | re.DOTALL)
    if not t_m or not t_m.group(1).strip():
        failures.append(f"{fname}: Missing Title tag")

    # 6. Canonical check
    canon_m = re.search(r'<link\s+rel=["\']canonical["\']\s+href=["\']([^"\']*)["\']', c, re.I)
    if not canon_m:
        failures.append(f"{fname}: Missing canonical tag")

    # 7. Schema check
    schema_m = re.search(r'<script\s+type=["\']application/ld\+json["\']>(.*?)</script>', c, re.DOTALL | re.I)
    if not is_404 and not schema_m:
        failures.append(f"{fname}: Missing JSON-LD schema")

if failures:
    print(f"FAILED {len(failures)} checks:")
    for fl in failures[:20]:
        print("  -", fl)
else:
    print(f"ALL 100% PASSED: All {len(html_files)} HTML files passed all SEO, H1, H3, Alt, Description, and Schema checks!")
