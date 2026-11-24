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
      aliases: ["pokemon", "pokémon", "poke", "pogo", "spoofer", "spof", "pgsharp", "ipogo", "gps", "joystick", "teleport", "niantic", "ar game"]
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
      aliases: ["cod", "codm", "call of duty", "call of duty mobile", "warzone", "aimbot", "wallhack", "shooter", "fps", "cp"]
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
      aliases: ["altstore", "alt store", "ipa", "sideload", "installer", "ios", "jailbreak", "trollstore"]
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
      downloads: "680K+",
      icon: "https://iceymods.org/uploads/1767381898_icon_215a3df69d30005ca7ff1b17e4bb0f88.jpg",
      description: "Unlimited Coins, Diamonds, All Player Cards Unlocked, Frozen AI & Dumb Bot Features!",
      aliases: ["dls", "dls 26", "dls26", "dream league", "dream league soccer", "soccer", "football", "fifa", "pes", "fc mobile"]
    },
    {
      id: 1,
      slug: "free-fire-mod",
      name: "Free Fire Mod",
      categoryLabel: "Action",
      categories: ["action"],
      type: "game",
      rating: "4.9",
      size: "140 MB",
      downloads: "950K+",
      icon: "https://iceymods.org/uploads/1762801452_icon_dffdsf.png",
      description: "Auto Headshot, Wallhack ESP, Unlimited Diamonds, Speed Hack & Ghost Mode Unlocked!",
      aliases: ["free fire", "freefire", "ff", "ff mod", "garena", "battle royale", "headshot", "diamonds"]
    },
    {
      id: 5,
      slug: "zooba-mod",
      name: "Zooba Mod",
      categoryLabel: "Action",
      categories: ["action"],
      type: "game",
      rating: "4.7",
      size: "135 MB",
      downloads: "420K+",
      icon: "https://iceymods.org/uploads/1762802131_icon_unnamed.png",
      description: "Unlimited Gems, All Battle Characters Unlocked, Instant Skill Cooldowns & Mod Menu!",
      aliases: ["zooba", "zoo battle", "animals", "battle arena", "gems", "zooba mod"]
    },
    {
      id: 7,
      slug: "match-master-mod",
      name: "Match Master Mod",
      categoryLabel: "Casual",
      categories: ["casual"],
      type: "game",
      rating: "4.7",
      size: "135 MB",
      downloads: "310K+",
      icon: "https://iceymods.org/uploads/1762802347_icon_32323.png",
      description: "Unlimited Boosters, Infinite Coins, All Perks Unlocked & Guaranteed Win Match Helper!",
      aliases: ["match master", "match masters", "match3", "puzzle", "boosters", "coins"]
    },
    {
      id: 9,
      slug: "truck-simulator-ultimate-mod",
      name: "Truck Simulator Ultimate Mod",
      categoryLabel: "Racing",
      categories: ["racing"],
      type: "game",
      rating: "4.8",
      size: "145 MB",
      downloads: "510K+",
      icon: "https://iceymods.org/uploads/1762802488_icon_dsfsdf.jpg",
      description: "Unlimited Money, All Luxury Trucks Unlocked, Maximum Company Level & Ad-Free Pro!",
      aliases: ["truck simulator", "truck sim", "trucks", "euro truck", "driving", "simulator"]
    },
    {
      id: 26,
      slug: "grand-theft-auto-vi",
      name: "Grand Theft Auto VI",
      categoryLabel: "Action",
      categories: ["action"],
      type: "game",
      rating: "5.0",
      size: "2.4 GB",
      downloads: "1.2M+",
      icon: "https://iceymods.org/uploads/1795235854_icon_gta_vi_desktop_icon_by_jolu42_dgj6whz-fullview.png",
      description: "Full Mobile Port, Ultra Graphics, Unlimited Money, All Vehicles & Weapons Unlocked!",
      aliases: ["gta", "gta6", "gta 6", "gta vi", "gtavi", "grand theft auto", "rockstar", "vice city", "open world"]
    },
    {
      id: 3,
      slug: "bitlife-mod",
      name: "BitLife Mod",
      categoryLabel: "Simulation",
      categories: ["simulation"],
      type: "app",
      rating: "4.9",
      size: "140 MB",
      downloads: "610K+",
      icon: "https://iceymods.org/uploads/1762802008_icon_fdsfsd.png",
      description: "God Mode, Bitizenship Unlocked, Boss Mode, Infinite Money & All Career Packs Active!",
      aliases: ["bitlife", "bit life", "life simulator", "god mode", "bitizen", "boss mode"]
    },
    {
      id: 4,
      slug: "happymod",
      name: "HappyMod",
      categoryLabel: "Tools",
      categories: ["tools"],
      type: "app",
      rating: "4.8",
      size: "12 MB",
      downloads: "1.5M+",
      icon: "https://iceymods.org/uploads/1762802079_icon_rewrewr.png",
      description: "Download 100% Working Tested Modded APKs, Community Ratings & Fast Multi-Thread Downloads!",
      aliases: ["happymod", "happy mod", "mod store", "apk market", "apk store", "mods"]
    },
    {
      id: 6,
      slug: "delta-executor",
      name: "Delta Executor",
      categoryLabel: "Tools",
      categories: ["tools"],
      type: "app",
      rating: "4.6",
      size: "145 MB",
      downloads: "830K+",
      icon: "https://iceymods.org/uploads/1762802194_icon_rwerwer.png",
      description: "Execute Lua Scripts on Mobile with High Ban Resistance, Fast Injection & Custom Key API!",
      aliases: ["delta", "delta executor", "executor", "roblox executor", "lua", "scripts", "exploit", "injector"]
    },
    {
      id: 12,
      slug: "baseball-9-mod",
      name: "Baseball 9 Mod",
      categoryLabel: "Sports",
      categories: ["sports"],
      type: "app",
      rating: "4.8",
      size: "175 MB",
      downloads: "340K+",
      icon: "https://iceymods.org/uploads/1767382029_icon_714VFXz13kL.png",
      description: "Infinite Gems, Unlimited Coins, All Platinum Badges, Max Stamina & Easy Homeruns!",
      aliases: ["baseball 9", "baseball9", "baseball", "homerun", "sports", "mlb"]
    },
    {
      id: 13,
      slug: "subway-surfers-mod",
      name: "Subway Surfers Mod",
      categoryLabel: "Arcade",
      categories: ["arcade"],
      type: "app",
      rating: "4.9",
      size: "165 MB",
      downloads: "1.1M+",
      icon: "https://iceymods.org/uploads/1767382103_icon_subway-surfers.png",
      description: "Unlimited Coins, Infinite Keys, All Characters & Boards Unlocked with Double Jump Hack!",
      aliases: ["subway surfers", "subway", "surfers", "runner", "hoverboard", "coins", "keys"]
    },
    {
      id: 14,
      slug: "tomodachi-life-living-the-dream",
      name: "Tomodachi Life Living the Dream",
      categoryLabel: "Adventure",
      categories: ["adventure"],
      type: "app",
      rating: "4.7",
      size: "450 MB",
      downloads: "280K+",
      icon: "https://iceymods.org/uploads/1767382215_icon_Tomodachi_Life_Living_The_Dream_logo.png",
      description: "Enhanced Fan Edition, All Islands Accessible, Infinite Food & Unlocked Custom Outfits!",
      aliases: ["tomodachi", "tomodachi life", "living the dream", "mii", "nintendo", "life sim"]
    },
    {
      id: 15,
      slug: "geode",
      name: "Geode",
      categoryLabel: "Utilities",
      categories: ["utilities"],
      type: "app",
      rating: "4.9",
      size: "45 MB",
      downloads: "490K+",
      icon: "https://iceymods.org/uploads/1767382404_icon_channels4_profile.jpg",
      description: "Ultimate Mod Loader & Mod Directory with Instant In-Game Installer & Custom Texture Packs!",
      aliases: ["geode", "geometry dash", "gd", "gd mods", "robtop", "mod loader"]
    },
    {
      id: 16,
      slug: "roblox-mod-menu",
      name: "Roblox Mod Menu",
      categoryLabel: "Adventure",
      categories: ["adventure"],
      type: "app",
      rating: "4.9",
      size: "160 MB",
      downloads: "1.4M+",
      icon: "https://iceymods.org/uploads/1767382531_icon_icon_1753733221_roblox_icon_rounded.png",
      description: "Fly Hack, Wallhack, Teleport, Super Speed, Jump Boost & Anti-Cheat Bypass Tools!",
      aliases: ["roblox", "rbx", "roblox mod", "mod menu", "blox", "robux", "fly hack"]
    },
    {
      id: 17,
      slug: "fnf-mobile-mods",
      name: "FNF Mobile Mods",
      categoryLabel: "Music",
      categories: ["music"],
      type: "app",
      rating: "4.7",
      size: "220 MB",
      downloads: "360K+",
      icon: "https://iceymods.org/uploads/1767382626_icon_394331-friday-night-funkin-android-front-cover.png",
      description: "All Custom Weeks, Full Engine Support, Low-Latency Touch Controls & Chart Editor!",
      aliases: ["fnf", "fnf mobile", "friday night funkin", "music", "rhythm", "boyfriend", "fnf mod"]
    },
    {
      id: 18,
      slug: "block-blast-mod",
      name: "Block Blast Mod",
      categoryLabel: "Casual",
      categories: ["casual"],
      type: "app",
      rating: "4.8",
      size: "95 MB",
      downloads: "780K+",
      icon: "https://iceymods.org/uploads/1767382747_icon_block-blast-adventure-master.png",
      description: "Unlimited Undos, Infinite Revives, Auto-Solver Assistant & Ad-Free Premium Gameplay!",
      aliases: ["block blast", "blockblast", "tetris", "puzzle", "blocks", "wood block"]
    },
    {
      id: 20,
      slug: "subway-surfers-city-mod",
      name: "Subway Surfers City Mod",
      categoryLabel: "Action",
      categories: ["action"],
      type: "app",
      rating: "4.8",
      size: "185 MB",
      downloads: "540K+",
      icon: "https://iceymods.org/uploads/1784157954_icon_city.jpg",
      description: "Latest City Edition, Unlimited Currency, Exclusive World Tour Costumes & Super Hoverboards!",
      aliases: ["subway surfers city", "subway city", "surfers city", "subway city mod"]
    },
    {
      id: 22,
      slug: "nulls-brawl",
      name: "Nulls Brawl",
      categoryLabel: "Action",
      categories: ["action"],
      type: "app",
      rating: "4.9",
      size: "340 MB",
      downloads: "990K+",
      icon: "https://iceymods.org/uploads/1789846061_icon_nulls.png",
      description: "Private Server, Unlimited Gems, Gold, All Brawlers, Custom Skins & Instant Max Levels!",
      aliases: ["nulls brawl", "nulls", "null's brawl", "brawl stars", "brawl", "supercell", "gems", "brawlers"]
    },
    {
      id: 24,
      slug: "coin-master-mods",
      name: "Coin Master Mods",
      categoryLabel: "Entertainment",
      categories: ["entertainment"],
      type: "app",
      rating: "4.9",
      size: "180 MB",
      downloads: "620K+",
      icon: "https://iceymods.org/uploads/1790635905_icon_images.jfif",
      description: "Unlimited Spins, Infinite Coins, Free Cards & Instant Village Upgrades!",
      aliases: ["coin master", "coinmaster", "spins", "coins", "village", "moon active"]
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
      aliases: ["projector", "projector app", "screen mirror", "cast", "airplay", "chromecast", "mirroring", "display"]
    },
    {
      id: 21,
      slug: "stardew-valley-mods",
      name: "Stardew Valley Mods",
      categoryLabel: "Social",
      categories: ["social"],
      type: "app",
      rating: "4.9",
      size: "192 MB",
      downloads: "570K+",
      icon: "https://iceymods.org/uploads/1784158326_icon_erew.jpg",
      description: "SMAPI Mod Pack, Unlimited Gold, Item Spawner, Instant Growth & Expanded Map Support!",
      aliases: ["stardew valley", "stardew", "smapi", "farming", "farm", "rpg", "concernedape"]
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
