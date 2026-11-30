import urllib.request
import re
import ssl

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

# 1. Test live homepage content & keywords
print("=== VERIFYING LIVE HOMEPAGE CONTENT & KEYWORDS ===")
urls_to_test = [
    'https://iceymods.comdi.shop/',
    'https://iceymods-4hf.pages.dev/',
    'https://iceymods.comee.online/'
]

for u in urls_to_test:
    req = urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0'})
    try:
        with urllib.request.urlopen(req, context=ctx, timeout=10) as resp:
            content = resp.read().decode('utf-8', errors='ignore')
            print(f"\n[OK {resp.status}] {u} (bytes: {len(content)})")
            
            # Strip tags for visible text count
            vt = re.sub(r'<script[^>]*>.*?</script>', ' ', content, flags=re.DOTALL | re.I)
            vt = re.sub(r'<style[^>]*>.*?</style>', ' ', vt, flags=re.DOTALL | re.I)
            vt = re.sub(r'<[^>]+>', ' ', vt)
            
            # Check main kw
            main_cnt = len(re.findall(r'(?<!https\s)(?<!https\.\/\/)\biceymods\b(?!\sorg)(?!\.org)(?!\scom)(?!\.com)', vt, re.I))
            print(f"  Main Keyword 'iceymods' (standalone): {main_cnt} occurrences (target: 15)")
            
            # Check secondary kws
            kws = [
                ("https.//iceymods.org", r'https\.\/\/iceymods\.org'),
                ("https iceymods org", r'\bhttps iceymods org\b'),
                ("iceymods org", r'\biceymods org\b'),
                ("https iceymods com", r'\bhttps iceymods com\b'),
                ("https://iceymods.com", r'https:\/\/iceymods\.com'),
                ("iceymod", r'\biceymod\b')
            ]
            for name, pat in kws:
                cnt = len(re.findall(pat, vt, re.I))
                print(f"  Secondary Keyword '{name}': {cnt} occurrences (target: >= 11)")
    except Exception as e:
        print(f"[FAIL] {u}: {e}")

# 2. Verify deleted copied pages return 404
print("\n=== VERIFYING DELETED COPIED PAGES ARE GONE (EXPECT 404) ===")
deleted_pages = [
    'https://iceymods-4hf.pages.dev/https-iceymods-com.html',
    'https://iceymods-4hf.pages.dev/https-iceymods-org.html',
    'https://iceymods-4hf.pages.dev/https-iceymods-org-portal.html',
    'https://iceymods-4hf.pages.dev/iceymod.html',
    'https://iceymods-4hf.pages.dev/iceymods-com.html',
    'https://iceymods-4hf.pages.dev/iceymods-org.html'
]

for dp in deleted_pages:
    req = urllib.request.Request(dp, headers={'User-Agent': 'Mozilla/5.0'})
    try:
        with urllib.request.urlopen(req, context=ctx, timeout=10) as resp:
            print(f"[UNEXPECTED {resp.status}] {dp} is still accessible!")
    except urllib.error.HTTPError as e:
        if e.code == 404:
            print(f"[CONFIRMED 404] {dp} is successfully deleted.")
        else:
            print(f"[HTTP {e.code}] {dp}")
    except Exception as e:
        print(f"[ERROR] {dp}: {e}")

# 3. Verify key core pages
print("\n=== VERIFYING CORE PAGES & SITEMAP ===")
core_pages = [
    'https://iceymods-4hf.pages.dev/about.html',
    'https://iceymods-4hf.pages.dev/faq.html',
    'https://iceymods-4hf.pages.dev/security.html',
    'https://iceymods-4hf.pages.dev/sitemap.xml',
    'https://iceymods-4hf.pages.dev/app/pokemon-go-spoofer.html'
]
for cp in core_pages:
    req = urllib.request.Request(cp, headers={'User-Agent': 'Mozilla/5.0'})
    try:
        with urllib.request.urlopen(req, context=ctx, timeout=10) as resp:
            print(f"[OK {resp.status}] {cp}")
    except Exception as e:
        print(f"[FAIL] {cp}: {e}")
