import os
import re
import glob

base = r'c:\Users\m\Documents\iceymods'
html_files = glob.glob(os.path.join(base, '*.html')) + glob.glob(os.path.join(base, 'app', '*.html'))

print(f"Total HTML files to inspect: {len(html_files)}")

issues = []

for f in html_files:
    rel = os.path.relpath(f, base)
    with open(f, 'r', encoding='utf-8') as fp:
        c = fp.read()
    
    # 1. H1 Check
    h1s = re.findall(r'<h1[^>]*>(.*?)</h1>', c, re.IGNORECASE | re.DOTALL)
    
    # 2. H2 Check
    h2s = re.findall(r'<h2[^>]*>(.*?)</h2>', c, re.IGNORECASE | re.DOTALL)
    
    # 3. H3 Check
    h3s = re.findall(r'<h3[^>]*>(.*?)</h3>', c, re.IGNORECASE | re.DOTALL)
    
    # 4. Images with missing or empty alt text
    all_imgs = re.findall(r'<img[^>]*>', c, re.IGNORECASE)
    imgs_no_alt = [img for img in all_imgs if not re.search(r'\balt=[\"\'][^\"\']+[\"\']', img, re.IGNORECASE)]
    
    # 5. Meta description length
    m_desc = re.findall(r'<meta\s+name=[\"\']description[\"\']\s+content=[\"\'](.*?)[\"\']', c, re.IGNORECASE)
    desc_str = m_desc[0] if m_desc else ""
    desc_len = len(desc_str)
    
    # 6. Schema check
    has_schema = 'application/ld+json' in c
    has_faq_schema = 'FAQPage' in c
    has_author_date = 'datePublished' in c or 'dateModified' in c
    
    print(f"[{rel}] H1: {len(h1s)} | H2: {len(h2s)} | H3: {len(h3s)} | ImgsNoAlt: {len(imgs_no_alt)}/{len(all_imgs)} | DescLen: {desc_len} | FAQSchema: {has_faq_schema}")

