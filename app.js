// IceyMods Clone — Interactive Application Logic

(function () {
  const state = {
    view: "home", // 'home' | 'games' | 'apps'
    category: "all",
    theme: localStorage.getItem("iceymods-theme") || "light",
    modalItemId: null,
    downloading: false,
    downloadProgress: 0,
    downloadTimer: null,
    searchTimer: null
  };

  // --- SVG Icon Library ---
  const CATEGORY_ICONS = {
    gamepad: `<svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 12h4m-2-2v4m7-3h.01M17 13h.01M7.5 6h9A4.5 4.5 0 0121 10.5v2.25a4.75 4.75 0 01-8.32 3.12L11.5 14.5h-1l-1.18 1.37A4.75 4.75 0 013 12.75V10.5A4.5 4.5 0 017.5 6z"/></svg>`,
    sword: `<svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M14.5 17.5L3 6V3h3l11.5 11.5M13 19l6-6m-3 3l4 4m-1 1l2-2"/></svg>`,
    run: `<svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="13" cy="5" r="2"/><path stroke-linecap="round" stroke-linejoin="round" d="M7 21l3-6 2 2 1 4m-5-9l3-3 4 1 3-2"/></svg>`,
    smile: `<svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path stroke-linecap="round" stroke-linejoin="round" d="M9 10h.01M15 10h.01M8.5 14.5a4 4 0 007 0"/></svg>`,
    cards: `<svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="6" y="4" width="10" height="14" rx="2"/><path stroke-linecap="round" stroke-linejoin="round" d="M16 7h1a2 2 0 012 2v10a2 2 0 01-2 2H9a2 2 0 01-2-2v-1"/></svg>`,
    ball: `<svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path stroke-linecap="round" stroke-linejoin="round" d="M3.6 9h16.8M3.6 15h16.8M12 3a14.5 14.5 0 010 18M12 3a14.5 14.5 0 000 18"/></svg>`,
    sim: `<svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="3"/><path stroke-linecap="round" stroke-linejoin="round" d="M7 12h4m-2-2v4m7-2h.01"/></svg>`,
    chess: `<svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8 20h8m-7-3h6l-1-6 2-3-2-2-2 1-2-1-2 2 2 3-1 6z"/></svg>`
  };

  const SUN_SVG = `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path stroke-linecap="round" d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"/></svg>`;
  const MOON_SVG = `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>`;

  // --- Theme Management ---
  function applyTheme(theme) {
    state.theme = theme;
    document.body.classList.remove("light-mode", "dark-mode");
    document.body.classList.add(theme === "dark" ? "dark-mode" : "light-mode");
    localStorage.setItem("iceymods-theme", theme);

    document.querySelectorAll(".theme-toggle-btn").forEach((btn) => {
      btn.innerHTML = theme === "dark" ? MOON_SVG : SUN_SVG;
      btn.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
    });
  }

  function toggleTheme() {
    applyTheme(state.theme === "dark" ? "light" : "dark");
  }

  // --- Render Featured Carousel ---
  function renderFeatured() {
    const track = document.getElementById("featuredTrack");
    if (!track) return;

    track.innerHTML = FEATURED_SLIDES.map((slide) => `
      <div
        class="swiper-slide featured-card relative h-44 rounded-2xl overflow-hidden shadow-lg bg-cover bg-center cursor-pointer select-none flex-shrink-0"
        style="background-image: url('${slide.bgImage}');"
        data-open-modal="${slide.appId}"
      >
        <div class="absolute inset-0 ${slide.overlayClass}"></div>
        <div class="relative z-10 h-full flex flex-col justify-end p-4">
          <div class="font-bold uppercase leading-tight text-base tracking-tight text-white drop-shadow-sm mb-2.5">
            <div>
              <span class="${slide.highlightClass}">${slide.highlightWord}</span>${slide.restLine1 ? ` ${slide.restLine1}` : ""}
            </div>
            <div>${slide.line2}</div>
          </div>
          <div>
            <button
              type="button"
              class="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1.5 rounded-lg shadow ${slide.btnClass} hover:opacity-95 transition"
              data-open-modal="${slide.appId}"
            >
              <span>View</span>
              <svg class="w-3 h-3" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
            </button>
          </div>
        </div>
      </div>
    `).join("");
  }

  // --- Render Category Bar (used in both Home & All Games views) ---
  function renderCategoryBar(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = GAME_CATEGORIES.map((cat) => {
      const isActive = state.category === cat.id;
      const borderStyle = isActive
        ? `border-color: ${cat.activeBorder};`
        : `border-color: var(--border-color);`;

      return `
        <button
          type="button"
          class="category-pill snap-start flex items-center gap-3 min-w-[10.5rem] px-3.5 py-2 rounded-xl border-2 theme-bg-secondary shadow-sm cursor-pointer flex-shrink-0 text-left"
          style="${borderStyle}"
          data-category="${cat.id}"
        >
          <span class="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${cat.badgeClass} shadow-sm">
            ${CATEGORY_ICONS[cat.icon]}
          </span>
          <span class="text-sm font-medium theme-text-primary whitespace-nowrap">${cat.label}</span>
        </button>
      `;
    }).join("");
  }

  // --- Render Game Card ---
  function gameCardHTML(game) {
    return `
      <div
        class="game-card theme-bg-secondary border theme-border rounded-2xl p-4 theme-card-shadow flex flex-col items-center text-center cursor-pointer transition-all duration-200 hover:-translate-y-0.5"
        data-open-modal="${game.id}"
      >
        <div class="w-24 h-24 sm:w-28 sm:h-28 mb-3 rounded-xl overflow-hidden bg-black/5 flex-shrink-0">
          <img
            src="${game.icon}"
            alt="${game.name} - Verified Game Package"
            loading="lazy"
            class="game-card-icon w-full h-full object-cover rounded-xl"
          />
        </div>
        <h3 class="text-sm font-semibold theme-text-primary leading-snug line-clamp-2 min-h-[2.5rem] flex items-center justify-center">
          <a href="app/${game.slug}.html" class="hover:theme-accent-text transition" onclick="event.stopPropagation()">${game.name}</a>
        </h3>
        <span class="text-xs font-medium theme-accent-text mt-1 mb-3">${game.categoryLabel}</span>
        <div class="w-full grid grid-cols-2 items-center pt-2 border-t theme-border text-xs theme-text-secondary">
          <div class="flex flex-col items-center gap-0.5 border-r theme-border pr-1">
            <svg class="w-4 h-4 theme-text-secondary" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/></svg>
            <span class="font-medium">${game.rating}</span>
          </div>
          <div class="flex flex-col items-center gap-0.5 pl-1">
            <svg class="w-4 h-4 theme-text-secondary" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10"/></svg>
            <span class="font-medium whitespace-nowrap">${game.size}</span>
          </div>
        </div>
      </div>
    `;
  }

  // --- Render App Row Card ---
  function appCardHTML(app) {
    return `
      <div
        class="app-card theme-bg-secondary border theme-border rounded-2xl p-3.5 theme-card-shadow flex items-center gap-3.5 cursor-pointer transition-all duration-200 hover:-translate-y-0.5"
        data-open-modal="${app.id}"
      >
        <img
          src="${app.icon}"
          alt="${app.name} - Verified Application Package"
          loading="lazy"
          class="w-16 h-16 rounded-xl object-cover flex-shrink-0"
        />
        <div class="flex-1 min-w-0">
          <h3 class="text-sm font-semibold theme-text-primary leading-snug truncate">
            <a href="app/${app.slug}.html" class="hover:theme-accent-text transition" onclick="event.stopPropagation()">${app.name}</a>
          </h3>
          <div class="text-xs font-medium theme-accent-text mt-0.5">${app.categoryLabel}</div>
          <div class="flex items-center gap-3 mt-1.5 text-xs theme-text-secondary">
            <span class="inline-flex items-center gap-1">
              <svg class="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
              ${app.rating}
            </span>
            <span class="inline-flex items-center gap-1">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10"/></svg>
              ${app.size}
            </span>
          </div>
        </div>
        <button
          type="button"
          class="w-9 h-9 rounded-full border-2 theme-accent-border theme-accent-text flex items-center justify-center flex-shrink-0 hover:bg-[#14d46b] hover:text-white transition"
          aria-label="Open ${app.name}"
          data-open-modal="${app.id}"
        >
          <svg class="w-4 h-4 ml-0.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8 5v14l11-7z"/></svg>
        </button>
      </div>
    `;
  }

  // --- Filtered Games Helper ---
  function getFilteredGames() {
    if (state.category === "all") return GAMES_DATA;
    return GAMES_DATA.filter((g) => g.categories.includes(state.category));
  }

  // --- Render Grids ---
  function renderGamesGrids() {
    const games = getFilteredGames();
    const emptyHTML = `
      <div class="col-span-full py-12 text-center theme-text-secondary text-sm">
        No games found in this category.
      </div>
    `;

    const homeGrid = document.getElementById("popularGamesGrid");
    if (homeGrid) {
      homeGrid.innerHTML = games.length ? games.map(gameCardHTML).join("") : emptyHTML;
    }

    const allGamesGrid = document.getElementById("allGamesGrid");
    if (allGamesGrid) {
      allGamesGrid.innerHTML = games.length ? games.map(gameCardHTML).join("") : emptyHTML;
    }
  }

  function renderAppsGrids() {
    const popularAppsGrid = document.getElementById("popularAppsGrid");
    if (popularAppsGrid) {
      popularAppsGrid.innerHTML = APPS_DATA.slice(0, 11).map(appCardHTML).join("");
    }

    const allAppsGrid = document.getElementById("allAppsGrid");
    if (allAppsGrid) {
      allAppsGrid.innerHTML = APPS_DATA.map(appCardHTML).join("");
    }
  }

  // --- View Switching ---
  function setView(viewName, scrollTop = true) {
    state.view = viewName;

    document.getElementById("view-home").classList.toggle("hidden", viewName !== "home");
    document.getElementById("view-games").classList.toggle("hidden", viewName !== "games");
    document.getElementById("view-apps").classList.toggle("hidden", viewName !== "apps");

    // Update desktop sidebar & mobile bottom nav active states
    document.querySelectorAll("[data-nav-view]").forEach((el) => {
      const active = el.getAttribute("data-nav-view") === viewName;
      el.classList.toggle("active", active);
      if (el.classList.contains("mobile-nav-btn")) {
        el.classList.toggle("theme-accent-text", active);
        el.classList.toggle("theme-text-secondary", !active);
      }
    });

    renderCategoryBar("homeCategories");
    renderCategoryBar("gamesCategories");
    renderGamesGrids();

    if (scrollTop) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function setCategory(catId) {
    state.category = catId;
    renderCategoryBar("homeCategories");
    renderCategoryBar("gamesCategories");
    renderGamesGrids();
  }

  // --- Search Logic with International Measures, Single-Letter & Typo Tolerance ---
  function handleSearchInput(query, resultsContainerId, dropdownId) {
    const dropdown = document.getElementById(dropdownId);
    const resultsEl = document.getElementById(resultsContainerId);
    if (!dropdown || !resultsEl) return;

    const trimmed = (query || "").trim();
    clearTimeout(state.searchTimer);

    if (trimmed.length < 1) {
      dropdown.classList.add("hidden");
      resultsEl.innerHTML = "";
      return;
    }

    dropdown.classList.remove("hidden");

    // Instant or ultra-low debounce (0ms for 1 char, 35ms for typing)
    const delay = trimmed.length === 1 ? 0 : 35;

    state.searchTimer = setTimeout(() => {
      let matches = [];
      if (window.IceySearch && typeof window.IceySearch.query === "function") {
        matches = window.IceySearch.query(trimmed);
      } else {
        const norm = (str) => (str || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, " ").trim();
        const qNorm = norm(trimmed);
        matches = ALL_ITEMS.filter((item) => {
          const nName = norm(item.name);
          const nCat = norm(item.categoryLabel);
          return nName.includes(qNorm) || nCat.includes(qNorm) || (qNorm.length === 1 && nName.startsWith(qNorm));
        });
      }

      if (!matches.length) {
        resultsEl.innerHTML = `
          <div class="px-5 py-7 text-center">
            <div class="w-10 h-10 mx-auto mb-2 rounded-full theme-bg-tertiary flex items-center justify-center text-gray-400">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path stroke-linecap="round" d="M20 20l-3.5-3.5"/></svg>
            </div>
            <div class="text-sm font-semibold theme-text-primary mb-1">No matching games or apps</div>
            <p class="text-xs theme-text-secondary max-w-xs mx-auto">Try typing a title, category, or initials (e.g. <strong>Pokemon, GTA, COD, Subway, DLS, Roblox</strong>).</p>
          </div>
        `;
        return;
      }

      resultsEl.innerHTML = matches
        .slice(0, 8)
        .map(
          (item, idx) => `
          <button
            type="button"
            class="search-result-btn search-result-entry w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-black/5 dark:hover:bg-white/5 transition cursor-pointer ${idx === 0 ? 'bg-black/[0.02] dark:bg-white/[0.02]' : ''}"
            data-open-modal="${item.id}"
            data-close-search="true"
            data-index="${idx}"
          >
            <img src="${item.icon}" alt="${item.name} - Verified App Icon" class="w-11 h-11 rounded-xl object-cover flex-shrink-0 shadow-sm" loading="lazy" />
            <div class="flex-1 min-w-0">
              <div class="text-sm font-semibold theme-text-primary truncate flex items-center gap-1.5">
                <span>${item.name}</span>
                <span class="inline-block text-[9px] font-bold px-1.5 py-0.2 rounded-md ${item.type === 'game' ? 'bg-emerald-500/10 text-[#14d46b]' : 'bg-blue-500/10 text-blue-500'} uppercase tracking-wider">${item.type}</span>
              </div>
              <div class="text-xs theme-accent-text truncate flex items-center gap-1 mt-0.5">
                <span>${item.categoryLabel}</span>
                <span>&bull;</span>
                <span class="theme-text-secondary">${item.size}</span>
              </div>
            </div>
            <div class="flex items-center gap-1 text-xs font-semibold theme-text-secondary flex-shrink-0">
              <svg class="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
              <span>${item.rating}</span>
            </div>
          </button>
        `
        )
        .join("");
    }, delay);
  }

  // --- App Detail Modal ---
  function openModal(appId) {
    const item = ALL_ITEMS.find((x) => x.id === Number(appId));
    if (!item) return;

    resetDownloadState();
    state.modalItemId = item.id;

    const modal = document.getElementById("appModal");
    const banner = document.getElementById("modalBanner");
    const title = document.getElementById("modalTitle");
    const category = document.getElementById("modalCategory");
    const rating = document.getElementById("modalRating");
    const downloads = document.getElementById("modalDownloads");
    const age = document.getElementById("modalAge");
    const size = document.getElementById("modalSize");
    const os = document.getElementById("modalOS");
    const desc = document.getElementById("modalDescription");
    const reviewBig = document.getElementById("modalReviewBig");
    const reviewCount = document.getElementById("modalReviewCount");
    const similarEl = document.getElementById("modalSimilar");

    banner.style.backgroundImage = `url('${item.icon}'), ${item.bannerGradient}`;
    title.textContent = item.name;
    category.textContent = item.categoryLabel;
    var dirLink = document.getElementById("modalDirectLink"); if (dirLink) dirLink.href = "app/" + item.slug + ".html";
    rating.textContent = item.rating;
    downloads.textContent = item.downloads;
    age.textContent = item.ageRating;
    size.textContent = item.size;
    os.textContent = item.os;
    desc.textContent = item.description;
    reviewBig.textContent = item.rating;
    reviewCount.textContent = `${item.reviewsCount} reviews`;

    // Similar items (4-6 other games/apps)
    const pool = item.type === "game" ? GAMES_DATA : APPS_DATA;
    const similar = pool.filter((x) => x.id !== item.id).slice(0, 6);
    similarEl.innerHTML = similar
      .map(
        (sim) => `
        <div
          class="w-36 flex-shrink-0 theme-bg-secondary border theme-border rounded-2xl p-3 flex flex-col items-center text-center cursor-pointer hover:-translate-y-0.5 transition"
          data-open-modal="${sim.id}"
        >
          <img src="${sim.icon}" alt="${sim.name} - Related App Icon" class="w-20 h-20 rounded-xl object-cover mb-2" />
          <div class="text-xs font-medium theme-text-primary line-clamp-2">${sim.name}</div>
        </div>
      `
      )
      .join("");

    modal.classList.remove("hidden");
    modal.classList.add("flex");
    document.body.style.overflow = "hidden";
    const scrollArea = document.getElementById("modalScrollArea");
    if (scrollArea) scrollArea.scrollTop = 0;
  }

  function closeModal() {
    resetDownloadState();
    state.modalItemId = null;
    const modal = document.getElementById("appModal");
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.body.style.overflow = "";
  }

  function resetDownloadState() {
    clearInterval(state.downloadTimer);
    state.downloading = false;
    state.downloadProgress = 0;

    const btn = document.getElementById("modalInstallBtn");
    const progressWrap = document.getElementById("modalDownloadProgress");
    const progressBar = document.getElementById("modalProgressBar");
    const progressText = document.getElementById("modalProgressText");

    if (btn) {
      btn.classList.remove("hidden");
      btn.textContent = "Install";
    }
    if (progressWrap) progressWrap.classList.add("hidden");
    if (progressBar) progressBar.style.width = "0%";
    if (progressText) progressText.textContent = "Preparing package... 0%";
  }

  function startInstallSimulation() {
    if (state.downloading) return;
    state.downloading = true;
    state.downloadProgress = 0;

    const btn = document.getElementById("modalInstallBtn");
    const progressWrap = document.getElementById("modalDownloadProgress");
    const progressBar = document.getElementById("modalProgressBar");
    const progressText = document.getElementById("modalProgressText");

    btn.classList.add("hidden");
    progressWrap.classList.remove("hidden");

    const stages = [
      "Connecting to server...",
      "Verifying device compatibility...",
      "Downloading mod package...",
      "Unpacking resources...",
      "Ready to install!"
    ];

    state.downloadTimer = setInterval(() => {
      state.downloadProgress = Math.min(100, state.downloadProgress + Math.floor(Math.random() * 14) + 8);
      progressBar.style.width = `${state.downloadProgress}%`;

      let stageIdx = 0;
      if (state.downloadProgress >= 100) stageIdx = 4;
      else if (state.downloadProgress >= 75) stageIdx = 3;
      else if (state.downloadProgress >= 45) stageIdx = 2;
      else if (state.downloadProgress >= 20) stageIdx = 1;

      progressText.textContent =
        state.downloadProgress >= 100
          ? `${stages[4]} (100%)`
          : `${stages[stageIdx]} ${state.downloadProgress}%`;

      if (state.downloadProgress >= 100) {
        clearInterval(state.downloadTimer);
        state.downloading = false;
        setTimeout(() => {
          const item = ALL_ITEMS.find((x) => x.id === state.modalItemId);
          if (window.openContentLocker) {
            window.openContentLocker(item ? item.name : 'IceyMods Package');
          }
        }, 350);
      }
    }, 240);
  }

  // --- Mobile Search Modal ---
  function openMobileSearch() {
    const overlay = document.getElementById("mobileSearchOverlay");
    if (!overlay) return;
    overlay.classList.remove("hidden");
    overlay.classList.add("flex");
    const input = document.getElementById("mobileSearchInput");
    if (input) setTimeout(() => input.focus(), 50);
  }

  function closeMobileSearch() {
    const overlay = document.getElementById("mobileSearchOverlay");
    if (!overlay) return;
    overlay.classList.add("hidden");
    overlay.classList.remove("flex");
  }

  // --- Event Listeners ---
  function bindEvents() {
    // Delegated clicks
    document.addEventListener("click", (e) => {
      const openModalEl = e.target.closest("[data-open-modal]");
      if (openModalEl) {
        if (openModalEl.hasAttribute("data-close-search")) {
          document.getElementById("desktopSearchDropdown")?.classList.add("hidden");
          closeMobileSearch();
        }
        openModal(openModalEl.getAttribute("data-open-modal"));
        return;
      }

      const catEl = e.target.closest("[data-category]");
      if (catEl) {
        const catId = catEl.getAttribute("data-category");
        setCategory(catId);
        if (catEl.hasAttribute("data-footer-category") && state.view === "apps") {
          setView("games");
        }
        return;
      }

      const navEl = e.target.closest("[data-nav-view]");
      if (navEl) {
        const targetView = navEl.getAttribute("data-nav-view");
        if (targetView === "search") {
          openMobileSearch();
        } else {
          setView(targetView);
        }
        return;
      }

      const themeBtn = e.target.closest(".theme-toggle-btn");
      if (themeBtn) {
        toggleTheme();
        return;
      }

      // Category horizontal scroll arrows
      const scrollBtn = e.target.closest("[data-scroll-target]");
      if (scrollBtn) {
        const target = document.getElementById(scrollBtn.getAttribute("data-scroll-target"));
        const dir = Number(scrollBtn.getAttribute("data-scroll-dir") || 1);
        if (target) {
          target.scrollBy({ left: dir * 280, behavior: "smooth" });
        }
        return;
      }

      // Close desktop search dropdown when clicking outside
      if (!e.target.closest("#desktopSearchWrap")) {
        document.getElementById("desktopSearchDropdown")?.classList.add("hidden");
      }
    });

    // Expose openModal globally
    window.openModal = openModal;
    window.closeModal = closeModal;

    // Desktop search input
    const desktopInput = document.getElementById("desktopSearchInput");
    if (desktopInput) {
      desktopInput.addEventListener("input", (e) => {
        handleSearchInput(e.target.value, "desktopSearchResults", "desktopSearchDropdown");
      });
      desktopInput.addEventListener("focus", (e) => {
        if (e.target.value.trim().length >= 1) {
          handleSearchInput(e.target.value, "desktopSearchResults", "desktopSearchDropdown");
          document.getElementById("desktopSearchDropdown")?.classList.remove("hidden");
        }
      });
      desktopInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          const firstResult = document.querySelector("#desktopSearchResults [data-open-modal]");
          if (firstResult) {
            document.getElementById("desktopSearchDropdown")?.classList.add("hidden");
            openModal(firstResult.getAttribute("data-open-modal"));
          }
        }
      });
    }

    // Mobile search input
    const mobileInput = document.getElementById("mobileSearchInput");
    if (mobileInput) {
      mobileInput.addEventListener("input", (e) => {
        handleSearchInput(e.target.value, "mobileSearchResults", "mobileSearchResultsWrap");
      });
      mobileInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          const firstResult = document.querySelector("#mobileSearchResults [data-open-modal]");
          if (firstResult) {
            closeMobileSearch();
            openModal(firstResult.getAttribute("data-open-modal"));
          }
        }
      });
    }
    document.getElementById("mobileSearchTrigger")?.addEventListener("click", openMobileSearch);
    document.getElementById("closeMobileSearch")?.addEventListener("click", closeMobileSearch);

    // Modal controls
    document.getElementById("modalBackBtn")?.addEventListener("click", closeModal);
    document.getElementById("appModal")?.addEventListener("click", (e) => {
      if (e.target.id === "appModal") closeModal();
    });
    document.getElementById("modalInstallBtn")?.addEventListener("click", startInstallSimulation);

    // Escape key closes modal or mobile search
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (state.modalItemId !== null) closeModal();
        closeMobileSearch();
      }
    });

    // Floating scroll-to-top button
    const scrollTopBtn = document.getElementById("scrollToTop");
    if (scrollTopBtn) {
      window.addEventListener("scroll", () => {
        const show = window.scrollY > 240;
        scrollTopBtn.classList.toggle("opacity-0", !show);
        scrollTopBtn.classList.toggle("pointer-events-none", !show);
      });
      scrollTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  // --- Init ---
  function init() {
    applyTheme(state.theme);
        renderFeatured();
    if (typeof Swiper !== "undefined") {
      new Swiper(".swiper-container", {
        slidesPerView: 1.2,
        spaceBetween: 16,
        loop: true,
        autoplay: {
          delay: 3500,
          disableOnInteraction: false,
        },
        breakpoints: {
          640: { slidesPerView: 2.2, spaceBetween: 20 },
          1024: { slidesPerView: 3.2, spaceBetween: 20 },
          1280: { slidesPerView: 4, spaceBetween: 20 },
        },
      });
    }
    renderCategoryBar("homeCategories");
    renderCategoryBar("gamesCategories");
    renderGamesGrids();
    renderAppsGrids();
    bindEvents();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
