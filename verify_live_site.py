import urllib.request
import re
import ssl

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

urls = [
    'https://iceymods-4hf.pages.dev/',
    'https://iceymods-4hf.pages.dev/faq.html',
    'https://iceymods-4hf.pages.dev/about.html',
    'https://iceymods-4hf.pages.dev/sitemap.xml',
    'https://iceymods-4hf.pages.dev/robots.txt',
    'https://iceymods-4hf.pages.dev/app/pokemon-go-spoofer.html',
    'https://iceymods-4hf.pages.dev/app/monopoly-go-mod.html',
    'https://iceymods-4hf.pages.dev/https-iceymods-com.html',
    'https://iceymods.comee.online/',
    'https://iceymods.comee.online/faq.html',
    'https://iceymods.comee.online/app/pokemon-go-spoofer.html'
]

print("=== Complete Verification on Cloudflare Account (elmehdi.connect@gmail.com) ===")
for u in urls:
    try:
        req = urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req, context=ctx, timeout=10) as resp:
            content = resp.read().decode('utf-8', errors='ignore')
            title = re.search(r'<title>(.*?)</title>', content, re.I | re.S)
            t_txt = title.group(1).strip() if title else 'N/A'
            print(f"[OK 200] {u} (bytes: {len(content)}, title: {t_txt[:40]})")
    except Exception as e:
        print(f"[FAIL] {u}: {e}")
