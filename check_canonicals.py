import os
import re
import glob

base = r'c:\Users\m\Documents\iceymods'
html_files = sorted(glob.glob(os.path.join(base, '*.html')) + glob.glob(os.path.join(base, 'app', '*.html')))

for hf in html_files:
    rel = os.path.relpath(hf, base).replace('\\', '/')
    with open(hf, 'r', encoding='utf-8') as f:
        c = f.read()
    m = re.findall(r'<link\s+rel=[\"\']canonical[\"\']\s+href=[\"\'](.*?)[\"\']', c, re.IGNORECASE)
    can = m[0] if m else "MISSING"
    print(f"[{rel}] -> {can}")
