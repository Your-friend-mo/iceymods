import os
import re
import glob

base = r'c:\Users\m\Documents\iceymods'
html_files = sorted(glob.glob(os.path.join(base, '*.html')) + glob.glob(os.path.join(base, 'app', '*.html')))

print(f"Total HTML files: {len(html_files)}")
has_hierarchy_errors = False

for f in html_files:
    rel = os.path.relpath(f, base)
    with open(f, 'r', encoding='utf-8') as fp:
        c = fp.read()
    
    headings = re.findall(r'<(h[1-6])[^>]*>(.*?)</\1>', c, re.DOTALL | re.IGNORECASE)
    levels = [int(tag[1]) for tag, _ in headings]
    
    # Check jumps: e.g. level N to level > N+1
    jumps = []
    prev = 0
    for idx, lvl in enumerate(levels):
        if prev > 0 and lvl > prev + 1:
            jumps.append((prev, lvl, headings[idx][0], re.sub(r'<[^>]+>', '', headings[idx][1]).strip()[:40]))
        prev = lvl
    
    # Check H3 count
    h3_count = sum(1 for lvl in levels if lvl == 3)
    h1_count = sum(1 for lvl in levels if lvl == 1)
    h2_count = sum(1 for lvl in levels if lvl == 2)
    
    # Question style headings
    q_headings = [re.sub(r'<[^>]+>', '', txt).strip() for tag, txt in headings if '?' in txt]
    
    if jumps or h3_count <= 1 or h1_count != 1:
        has_hierarchy_errors = True
        print(f"FAILED: {rel} | H1: {h1_count} | H2: {h2_count} | H3: {h3_count} | Jumps: {jumps}")
    else:
        print(f"OK: {rel} | H1: {h1_count} | H2: {h2_count} | H3: {h3_count} | Qs: {len(q_headings)}")

print("Hierarchy check finished. Errors found:", has_hierarchy_errors)
