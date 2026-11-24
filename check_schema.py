import os
import re
import json
import glob

base = r'c:\Users\m\Documents\iceymods'
html_files = sorted(glob.glob(os.path.join(base, '*.html')) + glob.glob(os.path.join(base, 'app', '*.html')))

schema_issues = []

for hf in html_files:
    rel = os.path.relpath(hf, base).replace('\\', '/')
    with open(hf, 'r', encoding='utf-8') as f:
        c = f.read()
    
    matches = re.findall(r'<script\s+type=[\"\']application/ld\+json[\"\']>(.*?)</script>', c, re.DOTALL | re.IGNORECASE)
    if not matches:
        schema_issues.append((rel, "NO_JSON_LD"))
        continue
    
    for m in matches:
        try:
            data = json.loads(m.strip())
            # Check fields
            # Check @graph or direct object
            items = data.get('@graph', [data])
            types = [it.get('@type') for it in items]
            
            has_org = any(it.get('@type') == 'Organization' for it in items)
            has_faq = any(it.get('@type') == 'FAQPage' for it in items)
            has_software = any(it.get('@type') == 'SoftwareApplication' for it in items)
            has_date = any('datePublished' in it or 'dateModified' in it for it in items)
            
            # check sameAs in org
            has_same_as = False
            for it in items:
                if 'sameAs' in it or (isinstance(it.get('publisher'), dict) and 'sameAs' in it.get('publisher', {})):
                    has_same_as = True
            
            print(f"[{rel}] types: {types} | date: {has_date} | sameAs: {has_same_as} | FAQ: {has_faq}")
        except Exception as e:
            schema_issues.append((rel, f"PARSE_ERROR: {e}"))

print(f"Schema issues: {schema_issues}")
