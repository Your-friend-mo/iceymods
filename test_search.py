import re
import unicodedata

def normalize_text(s):
    if not s:
        return ""
    # NFKD decompose and remove diacritics
    s = unicodedata.normalize('NFKD', s)
    s = ''.join(c for c in s if not unicodedata.combining(c))
    s = s.lower()
    s = re.sub(r"['’\"`]", "", s)
    s = re.sub(r"[^a-z0-9\s]", " ", s)
    s = re.sub(r"\s+", " ", s).strip()
    return s

def levenshtein(a, b):
    if a == b: return 0
    if not a: return len(b)
    if not b: return len(a)
    dp = list(range(len(b) + 1))
    for i, ca in enumerate(a, 1):
        new_dp = [i] + [0] * len(b)
        for j, cb in enumerate(b, 1):
            if ca == cb:
                new_dp[j] = dp[j - 1]
            else:
                new_dp[j] = 1 + min(dp[j - 1], dp[j], new_dp[j - 1])
        dp = new_dp
    return dp[len(b)]

# The 25 products from data.js
PRODUCTS = [
    {"name": "Pokemon Go Spoofer", "slug": "pokemon-go-spoofer", "cat": "Strategy", "desc": "GPS Joystick, Teleport Anywhere, Auto-Walk, Enhanced Throw, Shiny Scanner & Cooldown Timer!"},
    {"name": "Summertime Saga", "slug": "summertime-saga", "cat": "Adventure", "desc": "Full Unlocked Storylines, Unlimited Money, Max Stats, Instant Unlocks & All Gallery Scenes!"},
    {"name": "Cod Mobile Mod Menu", "slug": "cod-mobile-mod-menu", "cat": "RPG", "desc": "Mod Menu -- Aimbot, ESP Wallhack, No Recoil, Unlimited CP & All Legendary Skins Unlocked!"},
    {"name": "Altstore", "slug": "altstore", "cat": "Casual", "desc": "Sideload IPA Apps Directly on iOS with Auto-Refresh, Custom Sources & No Jailbreak Needed!"},
    {"name": "DLS 26 Mod Menu", "slug": "dls-26-mod-menu", "cat": "Sports", "desc": "Unlimited Coins, Diamonds, All Player Cards Unlocked, Frozen AI & Dumb Bot Features!"},
    {"name": "Free Fire Mod", "slug": "free-fire-mod", "cat": "Action", "desc": "Auto Headshot, Wallhack ESP, Unlimited Diamonds, Speed Hack & Ghost Mode Unlocked!"},
    {"name": "Zooba Mod", "slug": "zooba-mod", "cat": "Action", "desc": "Unlimited Gems, All Battle Characters Unlocked, Instant Skill Cooldowns & Mod Menu!"},
    {"name": "Match Master Mod", "slug": "match-master-mod", "cat": "Casual", "desc": "Unlimited Boosters, Infinite Coins, All Perks Unlocked & Guaranteed Win Match Helper!"},
    {"name": "Truck Simulator Ultimate Mod", "slug": "truck-simulator-ultimate-mod", "cat": "Racing", "desc": "Unlimited Money, All Luxury Trucks Unlocked, Maximum Company Level & Ad-Free Pro!"},
    {"name": "Grand Theft Auto VI", "slug": "grand-theft-auto-vi", "cat": "Action", "desc": "Full Mobile Port, Ultra Graphics, Unlimited Money, All Vehicles & Weapons Unlocked!"},
    {"name": "BitLife Mod", "slug": "bitlife-mod", "cat": "Simulation", "desc": "God Mode, Bitizenship Unlocked, Boss Mode, Infinite Money & All Career Packs Active!"},
    {"name": "HappyMod", "slug": "happymod", "cat": "Tools", "desc": "Download 100% Working Tested Modded APKs, Community Ratings & Fast Multi-Thread Downloads!"},
    {"name": "Delta Executor", "slug": "delta-executor", "cat": "Tools", "desc": "Execute Lua Scripts on Mobile with High Ban Resistance, Fast Injection & Custom Key API!"},
    {"name": "Baseball 9 Mod", "slug": "baseball-9-mod", "cat": "Sports", "desc": "Infinite Gems, Unlimited Coins, All Platinum Badges, Max Stamina & Easy Homeruns!"},
    {"name": "Subway Surfers Mod", "slug": "subway-surfers-mod", "cat": "Arcade", "desc": "Unlimited Coins, Infinite Keys, All Characters & Boards Unlocked with Double Jump Hack!"},
    {"name": "Tomodachi Life Living the Dream", "slug": "tomodachi-life-living-the-dream", "cat": "Adventure", "desc": "Enhanced Fan Edition, All Islands Accessible, Infinite Food & Unlocked Custom Outfits!"},
    {"name": "Geode", "slug": "geode", "cat": "Utilities", "desc": "Ultimate Mod Loader & Mod Directory with Instant In-Game Installer & Custom Texture Packs!"},
    {"name": "Roblox Mod Menu", "slug": "roblox-mod-menu", "cat": "Adventure", "desc": "Fly Hack, Wallhack, Teleport, Super Speed, Jump Boost & Anti-Cheat Bypass Tools!"},
    {"name": "FNF Mobile Mods", "slug": "fnf-mobile-mods", "cat": "Music", "desc": "All Custom Weeks, Full Engine Support, Low-Latency Touch Controls & Chart Editor!"},
    {"name": "Block Blast Mod", "slug": "block-blast-mod", "cat": "Casual", "desc": "Unlimited Undos, Infinite Revives, Auto-Solver Assistant & Ad-Free Premium Gameplay!"},
    {"name": "Subway Surfers City Mod", "slug": "subway-surfers-city-mod", "cat": "Action", "desc": "Latest City Edition, Unlimited Currency, Exclusive World Tour Costumes & Super Hoverboards!"},
    {"name": "Nulls Brawl", "slug": "nulls-brawl", "cat": "Action", "desc": "Private Server, Unlimited Gems, Gold, All Brawlers, Custom Skins & Instant Max Levels!"},
    {"name": "Coin Master Mods", "slug": "coin-master-mods", "cat": "Entertainment", "desc": "Unlimited Spins, Infinite Coins, Free Cards & Instant Village Upgrades!"},
    {"name": "Projector App", "slug": "projector-app", "cat": "Productivity", "desc": "HD Wireless Screen Mirroring, Low-Latency Casting, Pro Features Unlocked & Ad-Free!"},
    {"name": "Stardew Valley Mods", "slug": "stardew-valley-mods", "cat": "Social", "desc": "SMAPI Mod Pack, Unlimited Gold, Item Spawner, Instant Growth & Expanded Map Support!"}
]

# ALIASES
ALIASES = {
    "pokemon-go-spoofer": ["pokemon", "poke", "pogo", "spoofer", "pgsharp", "ipogo", "gps", "joystick", "teleport", "niantic"],
    "summertime-saga": ["summertime", "summer", "saga", "dating sim"],
    "cod-mobile-mod-menu": ["cod", "codm", "call of duty", "call of duty mobile", "warzone", "aimbot", "wallhack", "cp"],
    "altstore": ["altstore", "alt store", "ipa", "sideload", "installer", "ios", "jailbreak"],
    "dls-26-mod-menu": ["dls", "dls26", "dls 26", "dream league", "dream league soccer", "soccer", "football", "fifa"],
    "free-fire-mod": ["free fire", "freefire", "ff", "garena", "battle royale", "headshot"],
    "zooba-mod": ["zooba", "zoo battle", "animals", "battle arena"],
    "match-master-mod": ["match master", "match masters", "puzzle", "boosters"],
    "truck-simulator-ultimate-mod": ["truck simulator", "truck sim", "trucks", "euro truck", "driving"],
    "grand-theft-auto-vi": ["gta", "gta6", "gta 6", "gta vi", "gtavi", "grand theft auto", "rockstar", "vice city"],
    "bitlife-mod": ["bitlife", "bit life", "life sim", "god mode", "bitizen"],
    "happymod": ["happymod", "happy mod", "mod store", "apk market", "apk store"],
    "delta-executor": ["delta", "delta executor", "executor", "roblox executor", "lua", "scripts", "exploit"],
    "baseball-9-mod": ["baseball 9", "baseball9", "baseball", "homerun", "sports"],
    "subway-surfers-mod": ["subway surfers", "subway", "surfers", "runner", "hoverboard", "coins"],
    "subway-surfers-city-mod": ["subway surfers city", "subway city", "surfers city"],
    "tomodachi-life-living-the-dream": ["tomodachi", "tomodachi life", "living the dream", "mii", "nintendo"],
    "geode": ["geode", "geometry dash", "gd", "gd mods", "robtop"],
    "roblox-mod-menu": ["roblox", "rbx", "roblox mod", "mod menu", "blox"],
    "fnf-mobile-mods": ["fnf", "fnf mobile", "friday night funkin", "music", "rhythm", "boyfriend"],
    "block-blast-mod": ["block blast", "blockblast", "tetris", "puzzle", "blocks"],
    "nulls-brawl": ["nulls brawl", "nulls", "brawl stars", "brawl", "supercell", "gems"],
    "coin-master-mods": ["coin master", "coinmaster", "spins", "coins", "village"],
    "projector-app": ["projector", "projector app", "screen mirror", "cast", "airplay", "chromecast"],
    "stardew-valley-mods": ["stardew valley", "stardew", "smapi", "farming", "farm", "rpg"]
}

def search(query):
    q = normalize_text(query)
    if not q:
        return []
    
    results = []
    is_single_char = (len(q) == 1)
    q_words = q.split()

    for p in PRODUCTS:
        slug = p["slug"]
        name = p["name"]
        norm_name = normalize_text(name)
        norm_cat = normalize_text(p["cat"])
        norm_desc = normalize_text(p["desc"])
        name_words = norm_name.split()
        aliases = [normalize_text(a) for a in ALIASES.get(slug, [])]

        score = 0

        if is_single_char:
            if norm_name.startswith(q):
                score += 100
            elif any(w.startswith(q) for w in name_words):
                score += 80
            elif any(a.startswith(q) for a in aliases):
                score += 70
            elif q in norm_name:
                score += 50
            elif norm_cat.startswith(q):
                score += 40
            elif any(w.startswith(q) for w in norm_desc.split()):
                score += 30
        else:
            # 1. Exact full name match
            if norm_name == q:
                score += 1000
            # 2. Name starts with full query
            elif norm_name.startswith(q):
                score += 500
            # 3. Any word in name starts with query
            elif any(w.startswith(q) for w in name_words):
                score += 350
            # 4. Alias exact match
            elif any(a == q for a in aliases):
                score += 450
            # 5. Alias starts with query
            elif any(a.startswith(q) for a in aliases):
                score += 300
            # 6. Name contains query
            elif q in norm_name:
                score += 200
            # 7. Alias contains query
            elif any(q in a for a in aliases):
                score += 150
            # 8. Category match
            elif norm_cat.startswith(q):
                score += 120
            elif q in norm_cat:
                score += 90
            # 9. Description contains query
            elif q in norm_desc:
                score += 60

            # 10. Multi-word / Token-level and Fuzzy matching
            token_score = 0
            for qw in q_words:
                best_w_score = 0
                for tw in name_words:
                    if tw == qw:
                        best_w_score = max(best_w_score, 100)
                    elif tw.startswith(qw):
                        best_w_score = max(best_w_score, 70)
                    elif qw in tw:
                        best_w_score = max(best_w_score, 50)
                    elif len(qw) >= 3 and abs(len(qw) - len(tw)) <= 2:
                        d = levenshtein(qw, tw)
                        if d == 1:
                            best_w_score = max(best_w_score, 85)
                        elif len(qw) >= 5 and d == 2:
                            best_w_score = max(best_w_score, 65)

                for al in aliases:
                    if al == qw:
                        best_w_score = max(best_w_score, 90)
                    elif al.startswith(qw):
                        best_w_score = max(best_w_score, 60)
                    elif len(qw) >= 3 and abs(len(qw) - len(al)) <= 2:
                        d = levenshtein(qw, al)
                        if d == 1:
                            best_w_score = max(best_w_score, 75)
                        elif len(qw) >= 5 and d == 2:
                            best_w_score = max(best_w_score, 55)

                token_score += best_w_score

            score += token_score

        if score > 0:
            results.append((score, p))

    results.sort(key=lambda x: x[0], reverse=True)
    return results

test_queries = [
    "p", "g", "c", "r", "s",
    "pokmon", "poké", "pokemom", "subwy", "gta", "gta 6", "cod", "dls", "fnf",
    "roblx", "minecraf", "happymd", "bitlif", "blockblast", "nulls", "brawl stars",
    "stardw", "fifa", "screen mirror", "pokemon go", "delta"
]

print("=== RUNNING SEARCH SIMULATION TESTS ===")
for tq in test_queries:
    res = search(tq)
    top_matches = [f"{p['name']} ({sc})" for sc, p in res[:3]]
    print(f"Query: '{tq}' ({len(res)} matches) -> Top: {', '.join(top_matches)}")
