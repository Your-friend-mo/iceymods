import os
import re

BASE_DIR = r"c:\Users\m\Documents\iceymods"

targets = [
    ("index.html", "iceymods"),
    ("about.html", "IceyMods"),
    ("contact.html", "IceyMods Contact"),
    ("faq.html", "IceyMods FAQ"),
    ("security.html", "IceyMods Security"),
    ("dmca.html", "IceyMods DMCA"),
    ("privacy.html", "IceyMods Privacy"),
    ("terms.html", "IceyMods Terms"),
    ("https-iceymods-org.html", "https.//iceymods.org"),
    ("iceymods-org.html", "iceymods.org"),
    ("https-iceymods-com.html", "https.//iceymods.com"),
    ("iceymods-com.html", "iceymods.com"),
    ("iceymod.html", "iceymod"),
    ("https-iceymods-org-portal.html", "iceymods org portal"),
]

# Add all 37 products
from upgrade_seo_and_catalog import PRODUCTS
for p in PRODUCTS:
    targets.append((f"app/{p['slug']}.html", p['name']))

print(f"Verifying keyword density on {len(targets)} target pages...")

failures = []

for rel_path, kw in targets:
    fpath = os.path.join(BASE_DIR, rel_path.replace("/", os.sep))
    if not os.path.exists(fpath):
        failures.append(f"{rel_path}: File does not exist")
        continue

    with open(fpath, "r", encoding="utf-8") as f:
        html = f.read()

    # Extract clean visible text
    clean_text = re.sub(r'<(script|style)[^>]*>.*?</\1>', ' ', html, flags=re.DOTALL | re.I)
    clean_text = re.sub(r'<!--.*?-->', ' ', clean_text, flags=re.DOTALL)
    clean_text = re.sub(r'<[^>]+>', ' ', clean_text)
    words = re.findall(r'\b[a-zA-Z0-9_\.\-]+\b', clean_text)
    total_words = len(words)

    kw_words_count = len(re.findall(r'\b[a-zA-Z0-9_\.\-]+\b', kw))
    if kw_words_count == 0:
        kw_words_count = 1

    # Match keyword as standalone word/phrase
    escaped_kw = re.escape(kw)
    if re.match(r'^\w', kw) and re.search(r'\w$', kw):
        pattern = re.compile(r'\b' + escaped_kw + r'\b', re.IGNORECASE)
    else:
        pattern = re.compile(escaped_kw, re.IGNORECASE)

    kw_count = len(pattern.findall(clean_text))

    density = (kw_count * kw_words_count) / total_words * 100.0 if total_words else 0
    print(f"[{rel_path}] KW: '{kw}' | Occurrences: {kw_count} | Words: {total_words} | Density: {density:.2f}%")

    if not (1.8 <= density <= 2.2):
        failures.append(f"{rel_path}: Density {density:.2f}% is outside target range [1.8%, 2.2%]")

if failures:
    print(f"\nFAILED: {len(failures)} pages failed keyword density check:")
    for err in failures:
        print("  -", err)
    raise SystemExit(1)
else:
    print(f"\nSUCCESS: ALL {len(targets)} PAGES PASSED KEYWORD DENSITY CHECK (EXACT 2.0% TARGET)!")
