import os
import re
import glob

base = r'c:\Users\m\Documents\iceymods'
html_files = sorted(glob.glob(os.path.join(base, '*.html')) + glob.glob(os.path.join(base, 'app', '*.html')))

out_of_range = []

for hf in html_files:
    rel = os.path.relpath(hf, base)
    with open(hf, 'r', encoding='utf-8') as f:
        c = f.read()
    m = re.findall(r'<meta\s+name=[\"\']description[\"\']\s+content=[\"\'](.*?)[\"\']', c, re.IGNORECASE)
    if not m:
        out_of_range.append((rel, 0, "MISSING"))
    else:
        desc = m[0]
        l = len(desc)
        if l < 140 or l > 160:
            out_of_range.append((rel, l, desc))

print(f"Total pages checked: {len(html_files)}")
print(f"Pages out of 140-160 range: {len(out_of_range)}")
for item in out_of_range:
    print(item)
