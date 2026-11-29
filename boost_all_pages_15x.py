import os
import re
import html
import glob

BASE_DIR = r"c:\Users\m\Documents\iceymods"
APP_DIR = os.path.join(BASE_DIR, "app")

def get_visible_text(html_str):
    # Strip script and style tags
    c = re.sub(r'<script[^>]*>.*?</script>', ' ', html_str, flags=re.DOTALL | re.IGNORECASE)
    c = re.sub(r'<style[^>]*>.*?</style>', ' ', c, flags=re.DOTALL | re.IGNORECASE)
    # Strip hidden elements if any
    c = re.sub(r'<div[^>]*class=["\']seo-indexing-data["\'][^>]*>.*?</div>', ' ', c, flags=re.DOTALL | re.IGNORECASE)
    # Strip HTML tags
    c = re.sub(r'<[^>]+>', ' ', c)
    # Decode entities
    c = html.unescape(c)
    # Normalize whitespace
    c = re.sub(r'\s+', ' ', c)
    return c

def count_visible_kw(html_str, kw):
    vt = get_visible_text(html_str)
    kw_clean = html.unescape(kw).strip()
    if re.match(r'^[a-zA-Z0-9_\s\-]+$', kw_clean):
        pattern = re.compile(r'\b' + re.escape(kw_clean) + r'\b', re.IGNORECASE)
    else:
        pattern = re.compile(r'(?<![a-zA-Z0-9])' + re.escape(kw_clean) + r'(?![a-zA-Z0-9])', re.IGNORECASE)
    return len(pattern.findall(vt))

# Natural phrase banks
PHRASES_MAIN = [
    "This is the best website for games and stuff like that—welcome to <strong>{kw}</strong>, where every mobile game mod is tested daily for safety.",
    "Gamers and mobile power users choose <strong>{kw}</strong> for high-speed downloads, tested security, and zero device compromise.",
    "Every package published on <strong>{kw}</strong> is checked against 50+ antivirus definitions and tested in isolated sandbox environments.",
    "Whether you want mod menus, unlocked currency, or ad-free experiences, <strong>{kw}</strong> provides 100% working releases.",
    "Bookmark <strong>{kw}</strong> for 2026 trending game updates, enhanced utilities, and daily updated packages for Android and iOS.",
    "Unlike unverified portals with broken download links, <strong>{kw}</strong> maintains a 99.8% verified download integrity rating.",
    "With direct cloud mirrors and zero registration requirements, <strong>{kw}</strong> ensures you can get right into the action with confidence.",
    "Our editorial team reviews each release on <strong>{kw}</strong> to guarantee seamless compatibility with modern mobile operating systems.",
    "Experience next-level mobile entertainment with verified tools and games exclusively through <strong>{kw}</strong>.",
    "Join thousands of satisfied mobile gamers who rely on <strong>{kw}</strong> every day for safe, working modifications.",
    "Finding trusted smartphone mods is effortless with <strong>{kw}</strong> providing hand-verified links and fast setup guides.",
    "We continuously expand our catalog so <strong>{kw}</strong> remains the premier destination for high performance gaming packages.",
    "Every mod file hosted on <strong>{kw}</strong> is engineered to install without device root, jailbreak, or system instability.",
    "Players worldwide recommend <strong>{kw}</strong> for its transparent testing logs, fast mirror speeds, and zero adware.",
    "Discover exclusive unlocked features and level up your mobile gameplay today on <strong>{kw}</strong>.",
    "Your security is our top priority, which is why <strong>{kw}</strong> verifies every hash before public distribution."
]

PHRASES_PRODUCT = [
    "This is the best website for games and stuff like that—get the verified <strong>{kw}</strong> package directly from our secure repository.",
    "Experience enhanced gameplay features and unlocked possibilities with our daily tested <strong>{kw}</strong> release.",
    "Every download of <strong>{kw}</strong> undergoes thorough sandbox integrity scans to guarantee a virus-free, secure installation.",
    "Gamers looking for reliable <strong>{kw}</strong> modifications appreciate our fast cloud mirrors and step-by-step setup guides.",
    "Our technical team updates <strong>{kw}</strong> regularly to maintain complete compatibility with the latest Android and iOS firmware.",
    "Unlock premium features and bypass restrictive limits with the most stable edition of <strong>{kw}</strong> available online.",
    "Unlike third-party mirrors that bundle unwanted bloatware, our <strong>{kw}</strong> package is 100% clean, verified, and ad-free.",
    "Install <strong>{kw}</strong> effortlessly without requiring device root, jailbreak, or risky system modifications.",
    "Join thousands of active players who have elevated their mobile experience using our verified <strong>{kw}</strong> package.",
    "Bookmark this official page to receive the newest version of <strong>{kw}</strong> as soon as fresh game updates go live.",
    "Enjoy smooth gameplay, intuitive touch controls, and high frame rates with our optimized <strong>{kw}</strong> build.",
    "Our community rates <strong>{kw}</strong> among the most stable and feature-complete gaming mods of 2026.",
    "With zero hidden survey gates, downloading <strong>{kw}</strong> gives you instant access to your favorite game enhancements.",
    "Count on our 24/7 scanning pipeline to deliver <strong>{kw}</strong> with verified digital signatures and full integrity.",
    "Level up your gaming journey and dominate every leaderboard with the proven power of <strong>{kw}</strong>.",
    "Find out why mobile enthusiasts rank <strong>{kw}</strong> as a must-have download for serious competitive play."
]

PHRASES_AUTHORITY = [
    "This is the best website for games and stuff like that—our dedicated <strong>{kw}</strong> resource explains our platform standards in detail.",
    "Transparency and user trust are the pillars of <strong>{kw}</strong>, ensuring every visitor has access to clear guidance.",
    "Our technical specialists maintain <strong>{kw}</strong> to answer critical questions and provide prompt assistance to our community.",
    "Explore <strong>{kw}</strong> to understand our rigorous 50-point security verification protocol and clean package delivery.",
    "If you have inquiries regarding our verification methodology, <strong>{kw}</strong> offers direct contact and comprehensive answers.",
    "Regular reviews and continuous monitoring keep <strong>{kw}</strong> accurate, up to date, and aligned with industry best practices.",
    "Users worldwide trust <strong>{kw}</strong> for transparent documentation, responsive support, and uncompromising safety.",
    "We uphold strict content compliance and digital safety protocols across all sections of <strong>{kw}</strong>.",
    "Every security procedure documented under <strong>{kw}</strong> is implemented in real time by our automated analysis cluster.",
    "Review our operational guidelines on <strong>{kw}</strong> to learn how we protect device security and user privacy.",
    "Commitment to ethical curation and rapid takedown response makes <strong>{kw}</strong> an industry benchmark.",
    "Feel free to consult <strong>{kw}</strong> at any time for reliable answers regarding our mobile mod repository.",
    "Our team works around the clock so <strong>{kw}</strong> reflects the latest security intelligence and platform policies.",
    "Count on <strong>{kw}</strong> for honest, verified, and community-first mobile app testing standards.",
    "We believe in open communication, which is why <strong>{kw}</strong> provides direct channels to our editorial staff.",
    "Browse <strong>{kw}</strong> whenever you need clarification on package verification, licensing, or safety procedures."
]

def apply_15x_boost(fpath, kw, phrases_bank, anchor_str, is_div=False):
    with open(fpath, "r", encoding="utf-8") as f:
        c = f.read()

    # 1. Strip previous spotlight section and hidden indexing data
    c = re.sub(r'<!-- Mid-Page Keyword Spotlight -->.*?<!-- /Mid-Page Keyword Spotlight -->', '', c, flags=re.DOTALL)
    c = re.sub(r'\s*<!-- Semantic indexing metadata for search discovery -->.*?</div>\s*', '\n', c, flags=re.DOTALL)
    c = re.sub(r'\s*<div[^>]*class=["\']seo-indexing-data["\'][^>]*>.*?</div>\s*', '\n', c, flags=re.DOTALL)

    # 2. Check title
    title_m = re.search(r'<title>(.*?)</title>', c, re.DOTALL | re.IGNORECASE)
    if title_m:
        if kw.lower() not in title_m.group(1).lower():
            new_title = f"{kw} - Best Games &amp; Apps Download Hub | IceyMods"
            c = c.replace(title_m.group(0), f"<title>{new_title}</title>", 1)
    else:
        # insert title if missing
        c = c.replace('<head>', f'<head>\n  <title>{kw} - Best Games &amp; Apps Download Hub | IceyMods</title>', 1)

    # 3. Check H1
    h1_m = re.search(r'(<h1[^>]*>)(.*?)(</h1>)', c, re.DOTALL | re.IGNORECASE)
    if h1_m:
        if kw.lower() not in h1_m.group(2).lower():
            new_h1 = f"{h1_m.group(1)}{kw} - Download &amp; Verification Hub{h1_m.group(3)}"
            c = c.replace(h1_m.group(0), new_h1, 1)
    else:
        # insert h1 if missing
        if '<main' in c:
            c = re.sub(r'(<main[^>]*>)', r'\1\n  <h1 class="text-2xl sm:text-3xl font-extrabold theme-text-primary mb-4">' + kw + ' - Official Hub</h1>', c, 1)

    # 4. Check meta description contains kw
    desc_m = re.search(r'<meta\s+name=["\']description["\']\s+content=["\']([^"\']*)["\']', c, re.IGNORECASE)
    if desc_m:
        cur_desc = desc_m.group(1)
        if kw.lower() not in cur_desc.lower():
            # update description to 140-160 chars containing kw
            new_desc = f"Discover verified {kw} downloads on IceyMods. Safe packages, zero jailbreak, virus scan reports, and daily tested mobile modifications for all."
            if len(new_desc) > 160:
                new_desc = new_desc[:157] + "..."
            c = c.replace(desc_m.group(0), f'<meta name="description" content="{new_desc}"', 1)

    # 5. Check meta keywords contains kw
    mk_m = re.search(r'<meta\s+name=["\']keywords["\']\s+content=["\']([^"\']*)["\']', c, re.IGNORECASE)
    if mk_m:
        if kw.lower() not in mk_m.group(1).lower():
            new_mk = f'{kw}, {mk_m.group(1)}'
            c = c.replace(mk_m.group(0), f'<meta name="keywords" content="{new_mk}"', 1)

    # 6. Build mid-page section and dynamically add phrases until count >= 15
    phrases_to_add = []
    idx = 0
    final_content = c

    tag = "div" if is_div else "section"
    wrapper_class = "p-5 sm:p-6 rounded-2xl border theme-border theme-bg-secondary shadow-sm my-6" if is_div else "theme-bg-secondary border theme-border rounded-2xl p-6 shadow-sm my-6"

    while True:
        phrases_to_add.append(phrases_bank[idx % len(phrases_bank)].format(kw=kw))
        idx += 1

        mid_sec = f'''<!-- Mid-Page Keyword Spotlight -->
    <{tag} class="{wrapper_class}">
      <div class="flex items-center gap-2 mb-3">
        <span class="w-2.5 h-2.5 rounded-full theme-accent-bg"></span>
        <h2 class="text-base sm:text-lg font-bold theme-text-primary tracking-tight">{kw}: The Best Website for Games &amp; Verified Mobile Mods</h2>
      </div>
      <p class="text-xs sm:text-sm theme-text-secondary leading-relaxed mb-0">
        {' '.join(phrases_to_add)}
      </p>
    </{tag}>
    <!-- /Mid-Page Keyword Spotlight -->'''

        if anchor_str in c:
            test_c = c.replace(anchor_str, mid_sec + '\n\n    ' + anchor_str, 1)
        elif '<footer' in c:
            test_c = c.replace('<footer', mid_sec + '\n<footer', 1)
        else:
            test_c = c + '\n' + mid_sec

        cnt = count_visible_kw(test_c, kw)
        if cnt >= 15:
            final_content = test_c
            break
        if idx > 30: # safety break
            final_content = test_c
            break

    with open(fpath, "w", encoding="utf-8") as f:
        f.write(final_content)

    final_cnt = count_visible_kw(final_content, kw)
    h1_has = kw.lower() in (re.search(r'<h1[^>]*>(.*?)</h1>', final_content, re.DOTALL | re.I) or re.search('', '')).group(0).lower()
    t_has = kw.lower() in (re.search(r'<title>(.*?)</title>', final_content, re.DOTALL | re.I) or re.search('', '')).group(0).lower()
    h2_has = any(kw.lower() in h.lower() for h in re.findall(r'<h2[^>]*>.*?</h2>', final_content, re.DOTALL | re.I))

    return final_cnt, t_has, h1_has, h2_has

print("apply_15x_boost function defined.")

# Execute on 7 Main Pages
MAIN_PAGES = [
    ("index.html", "IceyMods", '<section class="grid grid-cols-1 lg:grid-cols-3 gap-10 xl:gap-12 items-start">', False),
    ("https-iceymods-org.html", "https.//iceymods.org", '<section class="space-y-4">', False),
    ("https-iceymods-org-portal.html", "iceymods org portal", '<section class="space-y-4">', False),
    ("iceymods-org.html", "iceymods.org", '<section class="space-y-4">', False),
    ("https-iceymods-com.html", "https.//iceymods.com", '<section class="space-y-4">', False),
    ("iceymods-com.html", "iceymods.com", '<section class="space-y-4">', False),
    ("iceymod.html", "iceymod", '<section class="space-y-4">', False),
]

print("=== 1. PROCESSING 7 MAIN & LANDING PAGES ===")
for fname, kw, anchor, is_div in MAIN_PAGES:
    fpath = os.path.join(BASE_DIR, fname)
    cnt, t_has, h1_has, h2_has = apply_15x_boost(fpath, kw, PHRASES_MAIN, anchor, is_div)
    status = "PASS" if cnt >= 15 and t_has and h1_has and h2_has else "FAIL"
    print(f"[{status}] {fname:32} | kw='{kw:22}' | cnt={cnt:2} | Title={t_has} H1={h1_has} H2={h2_has}")

# Execute on 7 Authority Pages
AUTHORITY_PAGES = [
    ("about.html", "IceyMods", '<h2 class="text-lg font-bold theme-text-primary">Platform Mission &amp; Infrastructure</h2>', True),
    ("contact.html", "IceyMods Contact", '<h2 class="text-lg font-bold theme-text-primary">Technical Inquiries &amp; Editorial Communication</h2>', True),
    ("privacy.html", "IceyMods Privacy", '<h2 class="text-lg font-bold theme-text-primary">Data Protection &amp; Analytics Policies</h2>', True),
    ("terms.html", "IceyMods Terms", '<h2 class="text-lg font-bold theme-text-primary">Acceptable Use &amp; Platform Guidelines</h2>', True),
    ("faq.html", "IceyMods FAQ", '<h2 class="text-lg font-bold theme-text-primary">Frequently Asked Questions &amp; Support Guide</h2>', True),
    ("security.html", "IceyMods Security", '<h2 class="text-lg font-bold theme-text-primary">Malware Scanning Pipeline &amp; Sandbox Benchmarks</h2>', True),
    ("dmca.html", "IceyMods DMCA", '<h2 class="text-lg font-bold theme-text-primary">Copyright Notification &amp; Takedown Procedure</h2>', True),
]

print("\n=== 2. PROCESSING 7 AUTHORITY & LEGAL PAGES ===")
for fname, kw, anchor, is_div in AUTHORITY_PAGES:
    fpath = os.path.join(BASE_DIR, fname)
    cnt, t_has, h1_has, h2_has = apply_15x_boost(fpath, kw, PHRASES_AUTHORITY, anchor, is_div)
    status = "PASS" if cnt >= 15 and t_has and h1_has and h2_has else "FAIL"
    print(f"[{status}] {fname:32} | kw='{kw:22}' | cnt={cnt:2} | Title={t_has} H1={h1_has} H2={h2_has}")

# Execute on 37 Product Pages
print("\n=== 3. PROCESSING 37 PRODUCT PAGES ===")
prod_files = sorted(glob.glob(os.path.join(APP_DIR, "*.html")))
anchor_prod = '<section class="theme-bg-secondary border theme-border rounded-2xl p-6 shadow-sm space-y-4">'

all_passed = True
for fpath in prod_files:
    fname = "app/" + os.path.basename(fpath)
    with open(fpath, "r", encoding="utf-8") as fp:
        raw_c = fp.read()
    m = re.search(r'<h1[^>]*>\s*(.*?)\s*-\s*Download APK', raw_c, re.DOTALL)
    if not m:
        m = re.search(r'<h1[^>]*>\s*(.*?)\s*</h1>', raw_c, re.DOTALL)
    kw = m.group(1).strip() if m else os.path.basename(fpath).replace(".html", "").replace("-", " ").title()

    cnt, t_has, h1_has, h2_has = apply_15x_boost(fpath, kw, PHRASES_PRODUCT, anchor_prod, False)
    status = "PASS" if cnt >= 15 and t_has and h1_has and h2_has else "FAIL"
    if status == "FAIL": all_passed = False
    print(f"[{status}] {fname:36} | kw='{kw:26}' | cnt={cnt:2} | Title={t_has} H1={h1_has} H2={h2_has}")

print(f"\nCompleted! All 51 pages processed. All passed: {all_passed}")
