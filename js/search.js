/**
 * IceyMods Universal Intelligent Search Engine
 * Features:
 * - Single-letter instantaneous prefix & keyword matching
 * - Multi-word & full query search
 * - Typo-tolerance & fuzzy matching (Levenshtein distance & n-grams)
 * - International measures (Unicode normalization, diacritic stripping, symbol stripping)
 * - Acronyms, abbreviations & domain-specific aliases (e.g. COD, GTA, DLS, FNF, POGO, SMAPI)
 * - Keyboard navigation (Up/Down arrows, Enter to open, Esc to close)
 * - Synchronous grid filtering & live dropdown suggestions
 */

(function () {
  'use strict';

  // 1. Full Catalog Data with Rich Aliases & Metadata
  const CATALOG = [
    {
      id: 23,
      slug: "pokemon-go-spoofer",
      name: "Pokemon Go Spoofer",
      categoryLabel: "Strategy",
      categories: ["strategy"],
      type: "game",
      rating: "4.9",
      size: "150 MB",
      downloads: "920K+",
      icon: "https://iceymods.org/uploads/1789846380_icon_for%20poke.jfif",
      description: "GPS Joystick, Teleport Anywhere, Auto-Walk, Enhanced Throw, Shiny Scanner & Cooldown Timer!",
      aliases: ["pokemon", "pok\u00e9mon", "poke", "pogo", "spoofer", "spof", "pgsharp", "ipogo", "gps", "joystick", "teleport"]
    },
    {
      id: 2,
      slug: "summertime-saga",
      name: "Summertime Saga",
      categoryLabel: "Adventure",
      categories: ["adventure"],
      type: "game",
      rating: "4.6",
      size: "145 MB",
      downloads: "740K+",
      icon: "https://iceymods.org/uploads/1762801975_icon_rewrewr.png",
      description: "Full Unlocked Storylines, Unlimited Money, Max Stats, Instant Unlocks & All Gallery Scenes!",
      aliases: ["summertime", "summer", "saga", "dating sim", "visual novel", "story"]
    },
    {
      id: 10,
      slug: "cod-mobile-mod-menu",
      name: "Cod Mobile Mod Menu",
      categoryLabel: "RPG",
      categories: ["rpg"],
      type: "game",
      rating: "4.8",
      size: "150 MB",
      downloads: "590K+",
      icon: "https://iceymods.org/uploads/1767381588_icon_hd-call-of-duty-mobile-codm-game-official-logo-png-7017516947877289uky0ombog.png",
      description: "Mod Menu -- Aimbot, ESP Wallhack, No Recoil, Unlimited CP & All Legendary Skins Unlocked!",
      aliases: ["cod", "codm", "call of duty", "call of duty mobile", "aimbot", "wallhack", "esp", "cp"]
    },
    {
      id: 8,
      slug: "altstore",
      name: "Altstore",
      categoryLabel: "Casual",
      categories: ["casual"],
      type: "game",
      rating: "4.2",
      size: "165 MB",
      downloads: "430K+",
      icon: "https://iceymods.org/uploads/1762802420_icon_dsfsdf.png",
      description: "Sideload IPA Apps Directly on iOS with Auto-Refresh, Custom Sources & No Jailbreak Needed!",
      aliases: ["altstore", "alt store", "sideload", "ipa", "ios sideload", "no jailbreak", "sidestore"]
    },
    {
      id: 11,
      slug: "dls-26-mod-menu",
      name: "DLS 26 Mod Menu",
      categoryLabel: "Sports",
      categories: ["sports"],
      type: "game",
      rating: "4.9",
      size: "89 MB",
      downloads: "610K+",
      icon: "https://iceymods.org/uploads/1767382057_icon_maxresdefault.jpg",
      description: "Unlimited Coins & Gems, Maxed Legendary Players, Custom Kits, Freeze AI & Unlocked Stadiums!",
      aliases: ["dls", "dls 26", "dream league soccer", "soccer", "football", "dls mod", "coins"]
    },
    {
      id: 14,
      slug: "free-fire-mod",
      name: "Free Fire Mod",
      categoryLabel: "RPG",
      categories: ["rpg"],
      type: "game",
      rating: "4.7",
      size: "138 MB",
      downloads: "850K+",
      icon: "https://iceymods.org/uploads/1767840476_icon_400x400ia-75.webp",
      description: "Mod Menu -- Auto Aim, Auto Headshot, Aim When See, Diamond Hack & ESP Antenna!",
      aliases: ["free fire", "ff", "garena free fire", "headshot", "auto aim", "diamonds", "ff mod"]
    },
    {
      id: 3,
      slug: "zooba-mod",
      name: "Zooba Mod",
      categoryLabel: "Action",
      categories: ["action"],
      type: "game",
      rating: "5.0",
      size: "130 MB",
      downloads: "510K+",
      icon: "https://iceymods.org/uploads/1762802045_icon_wewrew.png",
      description: "Unlimited Gems & Coins, All Characters Unlocked, No Skill Cooldown & Map Radar Vision!",
      aliases: ["zooba", "battle royale", "zoo", "gems", "animals", "zooba mod", "radar"]
    },
    {
      id: 4,
      slug: "match-master-mod",
      name: "Match Master Mod",
      categoryLabel: "Action",
      categories: ["action"],
      type: "game",
      rating: "4.5",
      size: "150 MB",
      downloads: "380K+",
      icon: "https://iceymods.org/uploads/1762802121_icon_ertertre.png",
      description: "Unlimited Boosters, Infinite Coins, Extra Moves & Legendary Perks Unlocked!",
      aliases: ["match master", "match masters", "boosters", "coins", "perks", "match 3"]
    },
    {
      id: 12,
      slug: "truck-simulator-ultimate-mod",
      name: "Truck Simulator Ultimate Mod",
      categoryLabel: "Simulation",
      categories: ["simulation"],
      type: "game",
      rating: "4.5",
      size: "150 MB",
      downloads: "490K+",
      icon: "https://iceymods.org/uploads/1767392428_icon_unnamed.png",
      description: "Unlimited Money & Gold, All Trucks Unlocked, No Fuel Consumption & Custom Skins!",
      aliases: ["truck simulator", "truck simulator ultimate", "truck", "zuuks", "driving", "money"]
    },
    {
      id: 26,
      slug: "grand-theft-auto-vi",
      name: "Grand Theft Auto VI",
      categoryLabel: "Adventure",
      categories: ["adventure", "action"],
      type: "game",
      rating: "4.9",
      size: "1.2 GB",
      downloads: "1.4M+",
      icon: "https://iceymods.org/uploads/1795235854_icon_gta_vi_desktop_icon_by_jolu42_dgj6whz-fullview.png",
      description: "Mobile Edition Preview -- Vice City Open World, Full Mod Menu, God Mode, All Vehicles & Unlimited Cash!",
      aliases: ["gta 6", "gta vi", "grand theft auto 6", "grand theft auto vi", "rockstar", "vice city", "lucia", "jason"]
    },
    {
      id: 1,
      slug: "bitlife-mod",
      name: "BitLife Mod",
      categoryLabel: "Productivity",
      categories: ["productivity"],
      type: "app",
      rating: "4.8",
      size: "130 MB",
      downloads: "780K+",
      icon: "https://iceymods.org/uploads/1762801890_icon_eterte.png",
      description: "Bitizenship + God Mode Unlocked, Boss Mode, Job Packs & Unlimited Money!",
      aliases: ["bitlife", "bit life", "god mode", "bitizenship", "boss mode", "simulator"]
    },
    {
      id: 6,
      slug: "happymod",
      name: "HappyMod",
      categoryLabel: "Productivity",
      categories: ["productivity"],
      type: "app",
      rating: "4.9",
      size: "142 MB",
      downloads: "1.1M+",
      icon: "https://iceymods.org/uploads/1762802247_icon_fgdfgfdg.png",
      description: "100% Working Mod Store -- Fast Downloads, Verified APKs & Daily Updated Game Mods!",
      aliases: ["happymod", "happy mod", "mod store", "apk store", "modded apps"]
    },
    {
      id: 25,
      slug: "delta-executor",
      name: "Delta Executor",
      categoryLabel: "Utilities",
      categories: ["utilities"],
      type: "app",
      rating: "4.9",
      size: "160 MB",
      downloads: "890K+",
      icon: "https://iceymods.org/uploads/1793128079_icon_Delta_Executor-_Favicon.webp",
      description: "Keyless Script Executor with Built-in Script Hub, High UNC Support & Anti-Ban Protection!",
      aliases: ["delta", "delta executor", "script executor", "roblox executor", "lua", "unc"]
    },
    {
      id: 5,
      slug: "baseball-9-mod",
      name: "Baseball 9 Mod",
      categoryLabel: "Productivity",
      categories: ["productivity"],
      type: "app",
      rating: "4.7",
      size: "128 MB",
      downloads: "460K+",
      icon: "https://iceymods.org/uploads/1762802180_icon_rtwerew.png",
      description: "Unlimited Gems, Infinite Coins, Max Energy, Recruit Tokens & All Stadiums Unlocked!",
      aliases: ["baseball 9", "baseball", "gems", "coins", "stadiums", "sports"]
    },
    {
      id: 7,
      slug: "subway-surfers-mod",
      name: "Subway Surfers Mod",
      categoryLabel: "Social",
      categories: ["social"],
      type: "app",
      rating: "4.9",
      size: "150 MB",
      downloads: "950K+",
      icon: "https://iceymods.org/uploads/1762802355_icon_ewrewrewr.jpg",
      description: "Mod Menu -- Unlimited Coins & Keys, All Characters & Hoverboards, Infinite Jump & No Clip!",
      aliases: ["subway surfers", "subway", "surfers", "coins", "keys", "hoverboard", "endless runner"]
    },
    {
      id: 18,
      slug: "tomodachi-life-living-the-dream",
      name: "Tomodachi Life Living the Dream",
      categoryLabel: "Entertainment",
      categories: ["entertainment"],
      type: "app",
      rating: "5.0",
      size: "150 MB",
      downloads: "520K+",
      icon: "https://iceymods.org/uploads/1776876971_icon_tomodachi-life-living-the-dream_5vvx.jpg",
      description: "Full Mobile Port -- Create Custom Miis, Unlock All Outfits, Unlimited Island Funds & Events!",
      aliases: ["tomodachi life", "tomodachi", "living the dream", "mii", "nintendo", "island simulator"]
    },
    {
      id: 16,
      slug: "geode",
      name: "Geode",
      categoryLabel: "Productivity",
      categories: ["productivity"],
      type: "app",
      rating: "4.8",
      size: "135 MB",
      downloads: "640K+",
      icon: "https://iceymods.org/uploads/1771270844_icon_i-just-got-geode-what-mods-should-i-install-v0-tmkbgkt6k32f1.webp",
      description: "Geometry Dash Mod Loader -- Install Hundreds of Mods, Built-in Index & Instant Updates!",
      aliases: ["geode", "geometry dash mod loader", "gd mods", "robtop", "mod loader"]
    },
    {
      id: 13,
      slug: "roblox-mod-menu",
      name: "Roblox Mod Menu",
      categoryLabel: "Productivity",
      categories: ["productivity"],
      type: "app",
      rating: "4.9",
      size: "149 MB",
      downloads: "1.2M+",
      icon: "https://iceymods.org/uploads/1767475865_icon_c4c28132e4907f73ea0430d18d769c06276e39cc.png",
      description: "70+ Features Mod Menu -- Fly, Wallhack, God Mode, Speed Hack, Teleport & Night Mode!",
      aliases: ["roblox", "roblox mod", "roblox mod menu", "fly hack", "wallhack", "speed hack", "bloxfruits"]
    },
    {
      id: 22,
      slug: "fnf-mobile-mods",
      name: "FNF Mobile Mods",
      categoryLabel: "Social",
      categories: ["social"],
      type: "app",
      rating: "4.8",
      size: "231 MB",
      downloads: "410K+",
      icon: "https://iceymods.org/uploads/1784158638_icon_erfwe.webp",
      description: "All Weeks Unlocked, Custom Mod Packs, Botplay Mode, Smooth 60 FPS & Touch Controls!",
      aliases: ["fnf", "friday night funkin", "rhythm", "fnf mobile", "botplay", "whitty", "tricky"]
    },
    {
      id: 20,
      slug: "block-blast-mod",
      name: "Block Blast Mod",
      categoryLabel: "Utilities",
      categories: ["utilities"],
      type: "app",
      rating: "5.0",
      size: "156 MB",
      downloads: "670K+",
      icon: "https://iceymods.org/uploads/1778537852_icon_unnamed.jpg",
      description: "No Ads, Unlimited Revives, Score Multiplier, Smart Hint Overlay & Custom Block Themes!",
      aliases: ["block blast", "block", "puzzle", "tetris", "no ads", "multiplier"]
    },
    {
      id: 17,
      slug: "subway-surfers-city-mod",
      name: "Subway Surfers City Mod",
      categoryLabel: "Entertainment",
      categories: ["entertainment"],
      type: "app",
      rating: "4.9",
      size: "149 MB",
      downloads: "530K+",
      icon: "https://iceymods.org/uploads/1776207921_icon_maxresdefault.jpg",
      description: "Unlimited Coins & Gems, All City Districts Unlocked, Maxed Boards & Speed Multiplier!",
      aliases: ["subway surfers city", "subway city", "city mod", "hoverboards", "districts"]
    },
    {
      id: 15,
      slug: "nulls-brawl",
      name: "Nulls Brawl",
      categoryLabel: "Entertainment",
      categories: ["entertainment"],
      type: "app",
      rating: "4.9",
      size: "141 MB",
      downloads: "980K+",
      icon: "https://iceymods.org/uploads/1770072919_icon_JXnDbKWe_400x400.jpg",
      description: "Private Server with All Brawlers Maxed, Unlimited Gems & Gold, All Skins & Hypercharges!",
      aliases: ["nulls brawl", "null's brawl", "nulls", "brawl private server", "brawl stars server"]
    },
    {
      id: 24,
      slug: "coin-master-mods",
      name: "Coin Master Mods",
      categoryLabel: "Entertainment",
      categories: ["entertainment"],
      type: "app",
      rating: "4.9",
      size: "180MB",
      downloads: "620K+",
      icon: "https://iceymods.org/uploads/1790635905_icon_images.jfif",
      description: "Unlimited Spins, Infinite Coins, Free Cards & Instant Village Upgrades!",
      aliases: ["coin master", "coin master spins", "free spins", "coins", "village", "cards"]
    },
    {
      id: 19,
      slug: "projector-app",
      name: "Projector App",
      categoryLabel: "Productivity",
      categories: ["productivity"],
      type: "app",
      rating: "5.0",
      size: "189 MB",
      downloads: "390K+",
      icon: "https://iceymods.org/uploads/1777416740_icon_ChatGPT%20Image%20Apr%2028,%202026,%2003_50_49%20PM.png",
      description: "HD Wireless Screen Mirroring, Low-Latency Casting, Pro Features Unlocked & Ad-Free!",
      aliases: ["projector", "projector app", "screen mirror", "cast", "airplay", "chromecast"]
    },
    {
      id: 21,
      slug: "stardew-valley-mods",
      name: "Stardew Valley Mods",
      categoryLabel: "Social",
      categories: ["social"],
      type: "app",
      rating: "4.9",
      size: "192MB",
      downloads: "570K+",
      icon: "https://iceymods.org/uploads/1784158326_icon_erew.jpg",
      description: "SMAPI Mod Pack, Unlimited Gold, Item Spawner, Instant Growth & Expanded Map Support!",
      aliases: ["stardew valley", "stardew", "smapi", "farm simulator", "stardew mods", "gold"]
    },
    {
      id: 27,
      slug: "minecraft-mod-menu",
      name: "Minecraft Mod Menu",
      categoryLabel: "Adventure",
      categories: ["adventure"],
      type: "game",
      rating: "4.9",
      size: "180 MB",
      downloads: "2.1M+",
      icon: "https://iceymods.org/uploads/1762802045_icon_wewrew.png",
      description: "God Mode, Flight, Unlocked All Skins, Texture Packs, Infinite Items, X-Ray Vision & Instant Mine!",
      aliases: ["minecraft", "mcpe", "bedrock", "craft", "mine", "block", "mojang", "survival", "sandbox", "shaders", "texture pack"]
    },
    {
      id: 28,
      slug: "brawl-stars-mod",
      name: "Brawl Stars Mod",
      categoryLabel: "Action",
      categories: ["action"],
      type: "game",
      rating: "4.9",
      size: "240 MB",
      downloads: "1.8M+",
      icon: "https://iceymods.org/uploads/1770072919_icon_JXnDbKWe_400x400.jpg",
      description: "Private Server, Unlimited Gems, All 80+ Brawlers Unlocked, Hypercharges, Custom Maps & Instant Max Level!",
      aliases: ["brawl stars", "brawl", "brawlers", "nulls brawl", "supercell", "gems", "star powers", "hypercharge", "moe", "kenji"]
    },
    {
      id: 29,
      slug: "carx-street-mod",
      name: "CarX Street Mod",
      categoryLabel: "Simulation",
      categories: ["simulation"],
      type: "game",
      rating: "4.8",
      size: "1.1 GB",
      downloads: "940K+",
      icon: "https://iceymods.org/uploads/1767392428_icon_unnamed.png",
      description: "Unlimited Money, All Supercars Unlocked, Max Engine Tuning, Unlimited Nitro & Sunset City Open Map!",
      aliases: ["carx", "carx street", "drift", "racing", "supercars", "tuning", "sunset city", "open world racing"]
    },
    {
      id: 30,
      slug: "fc-mobile-26-mod",
      name: "FC Mobile 26 Mod",
      categoryLabel: "Sports",
      categories: ["sports"],
      type: "game",
      rating: "4.9",
      size: "160 MB",
      downloads: "1.3M+",
      icon: "https://iceymods.org/uploads/1767382057_icon_maxresdefault.jpg",
      description: "Unlimited FC Points, Infinite Coins, 99 OVR Max Player Stats, Freeze AI, Auto Win & All Kits Unlocked!",
      aliases: ["fc mobile", "fifa", "fifa mobile", "fcm", "ea sports fc", "football", "soccer", "fifa 26", "fc 26", "coins"]
    },
    {
      id: 31,
      slug: "genshin-impact-mod",
      name: "Genshin Impact Mod",
      categoryLabel: "RPG",
      categories: ["rpg"],
      type: "game",
      rating: "4.9",
      size: "420 MB",
      downloads: "1.5M+",
      icon: "https://iceymods.org/uploads/1767840476_icon_400x400ia-75.webp",
      description: "God Mode, Infinite Primogems, Unlimited Stamina, Skill Cooldown Bypass, 120 FPS Unlock & Auto Loot!",
      aliases: ["genshin", "genshin impact", "hoyoverse", "primogems", "anime rpg", "teyvat", "wishes", "resin"]
    },
    {
      id: 32,
      slug: "monopoly-go-mod",
      name: "Monopoly GO Mod",
      categoryLabel: "Casual",
      categories: ["casual"],
      type: "game",
      rating: "4.8",
      size: "148 MB",
      downloads: "1.7M+",
      icon: "https://iceymods.org/uploads/1762802420_icon_dsfsdf.png",
      description: "Unlimited Free Dice Rolls, Airplane Mode Helper, Auto High Roller, Gold Stickers & Infinite Cash!",
      aliases: ["monopoly", "monopoly go", "mogo", "dice", "free dice", "airplane mode", "stickers", "board game", "scopely"]
    },
    {
      id: 33,
      slug: "clash-of-clans-mod",
      name: "Clash of Clans Mod",
      categoryLabel: "Strategy",
      categories: ["strategy"],
      type: "game",
      rating: "4.9",
      size: "175 MB",
      downloads: "2.4M+",
      icon: "https://iceymods.org/uploads/1789846380_icon_for%20poke.jfif",
      description: "Private Server (Nulls Clash) -- Unlimited Gems, Gold, Elixir, Town Hall 17 Max Buildings & Custom Heroes!",
      aliases: ["clash of clans", "coc", "clash", "supercell", "nulls clash", "town hall 17", "unlimited gems", "troops", "private server"]
    },
    {
      id: 34,
      slug: "geometry-dash-mod",
      name: "Geometry Dash Mod",
      categoryLabel: "Action",
      categories: ["action"],
      type: "game",
      rating: "4.9",
      size: "98 MB",
      downloads: "1.1M+",
      icon: "https://iceymods.org/uploads/1771270844_icon_i-just-got-geode-what-mods-should-i-install-v0-tmkbgkt6k32f1.webp",
      description: "Full 2.2 Version Unlocked, Practice Music Hack, All Icons & Colors Unlocked, Noclip Mode & Speedhack!",
      aliases: ["geometry dash", "gd", "geometry", "robtop", "full version", "gd 2.2", "noclip", "speedhack", "levels"]
    },
    {
      id: 35,
      slug: "survivor-io-mod",
      name: "Survivor.io Mod",
      categoryLabel: "RPG",
      categories: ["rpg"],
      type: "game",
      rating: "4.8",
      size: "185 MB",
      downloads: "820K+",
      icon: "https://iceymods.org/uploads/1767840476_icon_400x400ia-75.webp",
      description: "God Mode, High Damage, Unlimited Gems, Infinite Energy, Instant Evos & Auto Kill All Waves!",
      aliases: ["survivor", "survivor.io", "habby", "zombie", "roguelike", "gems", "energy", "evos", "instant kill"]
    },
    {
      id: 36,
      slug: "among-us-mod-menu",
      name: "Among Us Mod Menu",
      categoryLabel: "Casual",
      categories: ["casual"],
      type: "game",
      rating: "4.7",
      size: "160 MB",
      downloads: "1.6M+",
      icon: "https://iceymods.org/uploads/1762802247_icon_fgdfgfdg.png",
      description: "Always Impostor, No Kill Cooldown, Wallhack, Speed Boost, All Hats, Pets & Skins Unlocked!",
      aliases: ["among us", "among", "impostor", "crewmate", "innersloth", "mod menu", "skins", "pets", "wallhack"]
    },
    {
      id: 37,
      slug: "pubg-mobile-mod-menu",
      name: "PUBG Mobile Mod Menu",
      categoryLabel: "Action",
      categories: ["action"],
      type: "game",
      rating: "4.8",
      size: "195 MB",
      downloads: "1.9M+",
      icon: "https://iceymods.org/uploads/1767381588_icon_hd-call-of-duty-mobile-codm-game-official-logo-png-7017516947877289uky0ombog.png",
      description: "ESP Wallhack, Aimbot, Zero Recoil, 90/120 FPS Unlock, Magic Bullet, Anti-Ban Host Protection!",
      aliases: ["pubg", "pubgm", "pubg mobile", "battlegrounds", "krafton", "tencent", "aimbot", "esp", "wallhack", "no recoil", "uc"]
    },
    {
      id: 38,
      slug: "asphalt-legends-unite-mod",
      name: "Asphalt Legends Unite Mod",
      categoryLabel: "Simulation",
      categories: ["simulation"],
      type: "game",
      rating: "4.8",
      size: "180 MB",
      downloads: "750K+",
      icon: "https://iceymods.org/uploads/1767392428_icon_unnamed.png",
      description: "Unlimited Tokens & Credits, Infinite Nitro, Ghost Mode, All S-Class Hypercars Unlocked & Max Stars!",
      aliases: ["asphalt", "asphalt 9", "asphalt legends", "unite", "gameloft", "racing", "nitro", "hypercars", "tokens"]
    }
  ];

  // 2. Unicode Normalization & International Measures
  function normalizeText(str) {
    if (!str) return "";
    return str
      .toString()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "") // Strip accents: é->e, ñ->n, ü->u, etc.
      .toLowerCase()
      .replace(/['’"`]/g, "") // Strip quotes & apostrophes: null's -> nulls
      .replace(/[^a-z0-9\s]/g, " ") // Convert punctuation to spaces
      .replace(/\s+/g, " ")
      .trim();
  }

  // 3. Fast Levenshtein Distance
  function levenshtein(a, b) {
    if (a === b) return 0;
    if (!a.length) return b.length;
    if (!b.length) return a.length;
    const dp = [];
    for (let i = 0; i <= b.length; i++) dp[i] = i;
    for (let i = 1; i <= a.length; i++) {
      let prev = i;
      for (let j = 1; j <= b.length; j++) {
        let val;
        if (a[i - 1] === b[j - 1]) {
          val = dp[j - 1];
        } else {
          val = 1 + Math.min(dp[j - 1], prev, dp[j]);
        }
        dp[j - 1] = prev;
        prev = val;
      }
      dp[b.length] = prev;
    }
    return dp[b.length];
  }

  // 4. Precompute Normalized Index
  const SEARCH_INDEX = CATALOG.map(item => {
    const normName = normalizeText(item.name);
    const normCat = normalizeText(item.categoryLabel);
    const normDesc = normalizeText(item.description);
    const nameWords = normName.split(" ").filter(Boolean);
    const normAliases = (item.aliases || []).map(normalizeText).filter(Boolean);

    return {
      ...item,
      normName,
      normCat,
      normDesc,
      nameWords,
      normAliases
    };
  });

  // 5. Intelligent Multi-Tier Search & Ranking
  function queryCatalog(rawQuery) {
    const q = normalizeText(rawQuery);
    if (!q) return [];

    const isSingleChar = (q.length === 1);
    const qWords = q.split(" ").filter(Boolean);
    const results = [];

    for (let i = 0; i < SEARCH_INDEX.length; i++) {
      const item = SEARCH_INDEX[i];
      let score = 0;

      if (isSingleChar) {
        // Single letter matching:
        // Priority: Name starts with -> Word in name starts with -> Alias starts with -> Substring in name
        if (item.normName.startsWith(q)) {
          score += 1000;
        } else if (item.nameWords.some(w => w.startsWith(q))) {
          score += 750;
        } else if (item.normAliases.some(a => a.startsWith(q))) {
          score += 600;
        } else if (item.normName.includes(q)) {
          score += 350;
        } else if (item.normCat.startsWith(q)) {
          score += 250;
        } else if (item.normDesc.includes(" " + q) || item.normDesc.startsWith(q)) {
          score += 100;
        }
      } else {
        // Multi-character / Word / Typo search
        // 1. Exact full name match
        if (item.normName === q) {
          score += 2000;
        }
        // 2. Full name starts with query
        else if (item.normName.startsWith(q)) {
          score += 1200;
        }
        // 3. Word in name starts with query
        else if (item.nameWords.some(w => w.startsWith(q))) {
          score += 850;
        }
        // 4. Exact alias match
        else if (item.normAliases.some(a => a === q)) {
          score += 1000;
        }
        // 5. Alias starts with query
        else if (item.normAliases.some(a => a.startsWith(q))) {
          score += 700;
        }
        // 6. Name contains query substring
        else if (item.normName.includes(q)) {
          score += 550;
        }
        // 7. Alias contains query substring
        else if (item.normAliases.some(a => a.includes(q))) {
          score += 450;
        }
        // 8. Category match
        else if (item.normCat.startsWith(q)) {
          score += 300;
        } else if (item.normCat.includes(q)) {
          score += 200;
        }
        // 9. Description match
        else if (item.normDesc.includes(q)) {
          score += 120;
        }

        // 10. Word-by-word and Typo / Fuzzy scoring
        let tokenBonus = 0;
        let matchedTokens = 0;

        for (let j = 0; j < qWords.length; j++) {
          const qw = qWords[j];
          let bestForQw = 0;

          // Check against words in name
          for (let k = 0; k < item.nameWords.length; k++) {
            const tw = item.nameWords[k];
            if (tw === qw) {
              bestForQw = Math.max(bestForQw, 250);
            } else if (tw.startsWith(qw)) {
              bestForQw = Math.max(bestForQw, 180);
            } else if (tw.includes(qw)) {
              bestForQw = Math.max(bestForQw, 120);
            } else if (qw.length >= 3 && Math.abs(qw.length - tw.length) <= 2) {
              const d = levenshtein(qw, tw);
              if (d === 1) {
                bestForQw = Math.max(bestForQw, 200); // 1 typo (e.g. pokmon -> pokemon)
              } else if (qw.length >= 5 && d === 2) {
                bestForQw = Math.max(bestForQw, 140); // 2 typos on longer words
              }
            }
          }

          // Check against aliases
          for (let k = 0; k < item.normAliases.length; k++) {
            const al = item.normAliases[k];
            if (al === qw) {
              bestForQw = Math.max(bestForQw, 220);
            } else if (al.startsWith(qw)) {
              bestForQw = Math.max(bestForQw, 160);
            } else if (qw.length >= 3 && Math.abs(qw.length - al.length) <= 2) {
              const d = levenshtein(qw, al);
              if (d === 1) {
                bestForQw = Math.max(bestForQw, 180);
              } else if (qw.length >= 5 && d === 2) {
                bestForQw = Math.max(bestForQw, 120);
              }
            }
          }

          // Check against description
          if (bestForQw === 0 && item.normDesc.includes(qw)) {
            bestForQw = 60;
          }

          if (bestForQw > 0) {
            tokenBonus += bestForQw;
            matchedTokens++;
          }
        }

        // If multi-word query, reward items matching all tokens
        if (qWords.length > 1 && matchedTokens === qWords.length) {
          tokenBonus += 300;
        }

        score += tokenBonus;
      }

      if (score > 0) {
        results.push({ item, score });
      }
    }

    results.sort((a, b) => b.score - a.score);
    return results.map(r => r.item);
  }

  // 6. Highlight Query Helper
  function escapeHTML(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  // 7. Render Search Dropdown Results
  function renderDropdownResults(items, query, currentPathPrefix) {
    if (!items.length) {
      return `
        <div class="px-5 py-7 text-center">
          <div class="w-10 h-10 mx-auto mb-2 rounded-full theme-bg-tertiary flex items-center justify-center text-gray-400">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path stroke-linecap="round" d="M20 20l-3.5-3.5"/></svg>
          </div>
          <div class="text-sm font-semibold theme-text-primary mb-1">No matching games or apps</div>
          <p class="text-xs theme-text-secondary max-w-xs mx-auto">Try typing a title, category, or initials (e.g. <strong>Pokemon, GTA, COD, Subway, DLS, Roblox</strong>).</p>
        </div>
      `;
    }

    const prefix = currentPathPrefix || "";

    return items.slice(0, 8).map((item, idx) => `
      <button
        type="button"
        class="search-result-entry search-result-btn w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-black/5 dark:hover:bg-white/5 transition cursor-pointer ${idx === 0 ? 'bg-black/[0.02] dark:bg-white/[0.02]' : ''}"
        data-open-modal="${item.id}"
        data-close-search="true"
        data-slug="${item.slug}"
        data-href="${prefix}app/${item.slug}.html"
        data-index="${idx}"
      >
        <img
          src="${item.icon}"
          alt="${escapeHTML(item.name)} - Verified App Icon"
          class="w-11 h-11 rounded-xl object-cover flex-shrink-0 shadow-sm"
          loading="lazy"
        />
        <div class="flex-1 min-w-0">
          <div class="text-sm font-semibold theme-text-primary truncate flex items-center gap-1.5">
            <span>${escapeHTML(item.name)}</span>
            <span class="inline-block text-[9px] font-bold px-1.5 py-0.2 rounded-md ${item.type === 'game' ? 'bg-emerald-500/10 text-[#14d46b]' : 'bg-blue-500/10 text-blue-500'} uppercase tracking-wider">${item.type}</span>
          </div>
          <div class="text-xs theme-accent-text truncate flex items-center gap-1 mt-0.5">
            <span>${escapeHTML(item.categoryLabel)}</span>
            <span>&bull;</span>
            <span class="theme-text-secondary">${item.size}</span>
          </div>
        </div>
        <div class="flex items-center gap-1 text-xs font-semibold theme-text-secondary flex-shrink-0">
          <svg class="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          <span>${item.rating}</span>
        </div>
      </button>
    `).join("");
  }

  // 8. Attach Controller to any Search Bar Instance
  function attachSearchBar(opts) {
    const input = document.getElementById(opts.inputId);
    const dropdown = document.getElementById(opts.dropdownId);
    const resultsContainer = document.getElementById(opts.resultsContainerId);
    if (!input) return;

    let debounceTimer = null;
    let selectedIndex = -1;
    let currentResults = [];

    function updateActiveItem() {
      if (!resultsContainer) return;
      const entries = resultsContainer.querySelectorAll(".search-result-entry");
      entries.forEach((el, idx) => {
        if (idx === selectedIndex) {
          el.classList.add("bg-[#14d46b]/10", "ring-1", "ring-[#14d46b]");
          el.scrollIntoView({ block: "nearest" });
        } else {
          el.classList.remove("bg-[#14d46b]/10", "ring-1", "ring-[#14d46b]");
        }
      });
    }

    function executeItemSelection(entry) {
      if (!entry) return;
      const appId = entry.getAttribute("data-open-modal");
      const href = entry.getAttribute("data-href");

      if (opts.closeOnSelect) {
        if (dropdown) dropdown.classList.add("hidden");
        if (opts.onClose) opts.onClose();
      }

      // If page has modal handler (e.g. index.html)
      if (typeof window.openModal === "function" && appId) {
        window.openModal(appId);
      } else if (href) {
        window.location.href = href;
      }
    }

    function doSearch(val) {
      const trimmed = val.trim();
      if (!trimmed) {
        if (dropdown) dropdown.classList.add("hidden");
        if (resultsContainer) resultsContainer.innerHTML = "";
        currentResults = [];
        selectedIndex = -1;
        if (opts.onFilterGrid) opts.onFilterGrid("", []);
        return;
      }

      currentResults = queryCatalog(trimmed);
      selectedIndex = currentResults.length > 0 ? 0 : -1;

      if (dropdown && resultsContainer) {
        dropdown.classList.remove("hidden");
        resultsContainer.innerHTML = renderDropdownResults(currentResults, trimmed, opts.pathPrefix);
        updateActiveItem();
      }

      if (opts.onFilterGrid) {
        opts.onFilterGrid(trimmed, currentResults);
      }
    }

    // Input event - prompt execution
    input.addEventListener("input", function (e) {
      clearTimeout(debounceTimer);
      const val = e.target.value;
      // Instant execution on first keystroke, short debounce on fast typing
      const delay = val.trim().length <= 2 ? 0 : 35;
      debounceTimer = setTimeout(() => doSearch(val), delay);
    });

    // Focus event
    input.addEventListener("focus", function (e) {
      if (e.target.value.trim().length >= 1) {
        doSearch(e.target.value);
      }
    });

    // Keyboard navigation (Arrows, Enter, Escape)
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (currentResults.length > 0) {
          selectedIndex = (selectedIndex + 1) % Math.min(currentResults.length, 8);
          updateActiveItem();
        }
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (currentResults.length > 0) {
          selectedIndex = (selectedIndex - 1 + Math.min(currentResults.length, 8)) % Math.min(currentResults.length, 8);
          updateActiveItem();
        }
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (currentResults.length > 0 && resultsContainer) {
          const entries = resultsContainer.querySelectorAll(".search-result-entry");
          const target = (selectedIndex >= 0 && entries[selectedIndex]) ? entries[selectedIndex] : entries[0];
          executeItemSelection(target);
        } else if (opts.onEnter) {
          opts.onEnter(input.value);
        }
      } else if (e.key === "Escape") {
        if (dropdown) dropdown.classList.add("hidden");
        if (opts.onClose) opts.onClose();
      }
    });

    // Delegate click on search results
    if (resultsContainer) {
      resultsContainer.addEventListener("click", function (e) {
        const entry = e.target.closest(".search-result-entry");
        if (entry) {
          executeItemSelection(entry);
        }
      });
    }
  }

  // 9. Attach Keyword Landing Page Search Engine
  function initKeywordPageSearch() {
    const kwInput = document.getElementById("kwSearchInput");
    if (!kwInput) return;

    // Check if dropdown container exists; if not, create clean dropdown wrapper
    let kwDropdown = document.getElementById("kwSearchDropdown");
    let kwResults = document.getElementById("kwSearchResults");
    if (!kwDropdown) {
      const parentWrap = kwInput.parentElement;
      if (parentWrap) {
        parentWrap.classList.add("relative");
        kwDropdown = document.createElement("div");
        kwDropdown.id = "kwSearchDropdown";
        kwDropdown.className = "hidden absolute left-0 right-0 mt-2 theme-bg-secondary border theme-border rounded-2xl shadow-2xl overflow-hidden z-50";
        kwResults = document.createElement("div");
        kwResults.id = "kwSearchResults";
        kwResults.className = "divide-y theme-divide max-h-96 overflow-y-auto custom-scrollbar";
        kwDropdown.appendChild(kwResults);
        parentWrap.appendChild(kwDropdown);
      }
    }

    // Grid filtering logic for keyword pages
    function filterKeywordGrid(query, matchedItems) {
      const cards = document.querySelectorAll("#kwGamesContainer > div, #kwAppsContainer > div");
      if (!cards.length) return;

      if (!query) {
        cards.forEach(card => card.style.display = "");
        const noResMsg = document.getElementById("kwNoResultsMessage");
        if (noResMsg) noResMsg.remove();
        return;
      }

      const matchedSlugs = new Set(matchedItems.map(item => item.slug));
      let visibleCount = 0;

      cards.forEach(card => {
        const link = card.querySelector("a[href*='app/']");
        let slug = "";
        if (link) {
          const href = link.getAttribute("href");
          const match = href.match(/app\/([^.]+)\.html/);
          if (match) slug = match[1];
        }

        if (slug && matchedSlugs.has(slug)) {
          card.style.display = "";
          visibleCount++;
        } else {
          card.style.display = "none";
        }
      });

      // Show/remove no-results message in catalog
      let noResMsg = document.getElementById("kwNoResultsMessage");
      const parentSection = document.querySelector("#kwGamesContainer")?.parentElement;
      if (visibleCount === 0 && parentSection) {
        if (!noResMsg) {
          noResMsg = document.createElement("div");
          noResMsg.id = "kwNoResultsMessage";
          noResMsg.className = "p-8 text-center theme-bg-secondary border theme-border rounded-2xl shadow-sm my-6";
          noResMsg.innerHTML = `
            <div class="text-base font-bold theme-text-primary mb-1">No matching packages found</div>
            <p class="text-xs theme-text-secondary mb-4">No results for "${escapeHTML(query)}". Try another search term or check spelling.</p>
            <button type="button" id="kwResetSearchBtn" class="px-4 py-2 rounded-xl theme-accent-bg text-white text-xs font-semibold hover:opacity-90 transition cursor-pointer">
              Show All Applications
            </button>
          `;
          parentSection.insertBefore(noResMsg, parentSection.firstChild);
          document.getElementById("kwResetSearchBtn")?.addEventListener("click", () => {
            kwInput.value = "";
            filterKeywordGrid("", []);
            if (kwDropdown) kwDropdown.classList.add("hidden");
          });
        }
      } else if (noResMsg) {
        noResMsg.remove();
      }
    }

    attachSearchBar({
      inputId: "kwSearchInput",
      dropdownId: "kwSearchDropdown",
      resultsContainerId: "kwSearchResults",
      pathPrefix: "",
      closeOnSelect: true,
      onFilterGrid: filterKeywordGrid
    });

    // Close dropdown on click outside
    document.addEventListener("click", function (e) {
      if (!e.target.closest("#kwSearchInput") && !e.target.closest("#kwSearchDropdown")) {
        if (kwDropdown) kwDropdown.classList.add("hidden");
      }
    });
  }

  // 10. Attach Homepage Desktop & Mobile Search
  function initHomepageSearch() {
    const desktopInput = document.getElementById("desktopSearchInput");
    const mobileInput = document.getElementById("mobileSearchInput");

    if (desktopInput) {
      attachSearchBar({
        inputId: "desktopSearchInput",
        dropdownId: "desktopSearchDropdown",
        resultsContainerId: "desktopSearchResults",
        pathPrefix: "",
        closeOnSelect: true
      });

      document.addEventListener("click", function (e) {
        if (!e.target.closest("#desktopSearchWrap")) {
          document.getElementById("desktopSearchDropdown")?.classList.add("hidden");
        }
      });
    }

    if (mobileInput) {
      attachSearchBar({
        inputId: "mobileSearchInput",
        dropdownId: "mobileSearchResultsWrap",
        resultsContainerId: "mobileSearchResults",
        pathPrefix: "",
        closeOnSelect: true,
        onClose: function () {
          document.getElementById("mobileSearchOverlay")?.classList.add("hidden");
          document.getElementById("mobileSearchOverlay")?.classList.remove("flex");
        }
      });
    }
  }

  // 11. Self-Initialization on DOMContentLoaded
  function init() {
    initHomepageSearch();
    initKeywordPageSearch();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  // Expose Global API
  window.IceySearch = {
    query: queryCatalog,
    normalize: normalizeText,
    CATALOG: CATALOG,
    init: init
  };

  // Expose filterKwCatalog globally for backward compatibility
  window.filterKwCatalog = function (val) {
    const kwInput = document.getElementById("kwSearchInput");
    if (kwInput && kwInput.value !== val) kwInput.value = val;
    const items = queryCatalog(val);
    const cards = document.querySelectorAll("#kwGamesContainer > div, #kwAppsContainer > div");
    if (!val.trim()) {
      cards.forEach(c => c.style.display = "");
      return;
    }
    const slugs = new Set(items.map(x => x.slug));
    cards.forEach(card => {
      const link = card.querySelector("a[href*='app/']");
      let slug = "";
      if (link) {
        const m = link.getAttribute("href").match(/app\/([^.]+)\.html/);
        if (m) slug = m[1];
      }
      card.style.display = (slug && slugs.has(slug)) ? "" : "none";
    });
  };

})();
