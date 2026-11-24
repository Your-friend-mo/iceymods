import os
import re

base = r'c:\Users\m\Documents\iceymods'

with open(os.path.join(base, 'app.js'), 'r', encoding='utf-8') as f:
    app_js = f.read()

imgs_in_js = re.findall(r'<img[^>]*>', app_js, re.IGNORECASE)
print(f"Total <img> templates in app.js: {len(imgs_in_js)}")
for img in imgs_in_js:
    print("app.js img:", img)

# Check all static HTML files
import glob
html_files = sorted(glob.glob(os.path.join(base, '*.html')) + glob.glob(os.path.join(base, 'app', '*.html')))
missing_alt_total = 0
for hf in html_files:
    rel = os.path.relpath(hf, base)
    with open(hf, 'r', encoding='utf-8') as f:
        c = f.read()
    imgs = re.findall(r'<img[^>]*>', c, re.IGNORECASE)
    no_alt = [img for img in imgs if not re.search(r'\balt=[\"\'][^\"\']+[\"\']', img, re.IGNORECASE)]
    if no_alt:
        print(f"Missing alt in {rel}: {len(no_alt)}")
        missing_alt_total += len(no_alt)

print(f"Total missing alt in HTML: {missing_alt_total}")
