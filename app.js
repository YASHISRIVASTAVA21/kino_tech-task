/* ==========================================================
   KINO — Frontend SPA Logic
   Simple, clean, zero-dependency JavaScript
   ========================================================== */

const STORAGE_KEYS = {
  users: 'kino_users',
  session: 'kino_session',
  ratings: 'kino_ratings'
};

const ALL_GENRES = [
  'All',
  ...Array.from(new Set(MEDIA_CATALOG.flatMap((item) => item.genres))).sort()
];

const HERO_ITEMS = MEDIA_CATALOG.filter((item) => item.featured);

/* -------------------- App State -------------------- */
const state = {
  route: 'explore',
  unknownHash: '',
  selectedGenre: 'All',
  sortBy: 'rating-desc',
  searchQuery: '',
  page: 1,
  pageSize: 6,
  heroIndex: 0,
  authTab: 'login',
  wlTypeFilter: 'all',
  activeModalId: null
};

/* -------------------- Storage Helpers -------------------- */
function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in restricted modes
  }
}

function getCurrentUser() {
  return readJSON(STORAGE_KEYS.session, null);
}

function getWatchlistKey() {
  const user = getCurrentUser();
  return user ? `kino_watchlist_${user.email}` : 'kino_watchlist_guest';
}

function getWatchlist() {
  return readJSON(getWatchlistKey(), []);
}

function setWatchlist(ids) {
  writeJSON(getWatchlistKey(), ids);
  updateWatchlistBadge();
}

function isInWatchlist(id) {
  return getWatchlist().includes(id);
}

function toggleWatchlist(id) {
  const item = MEDIA_CATALOG.find((m) => m.id === id);
  if (!item) return;
  const list = getWatchlist();
  const exists = list.includes(id);
  const next = exists ? list.filter((x) => x !== id) : [id, ...list];
  setWatchlist(next);
  showToast(
    exists ? `Removed "${item.title}" from Watchlist` : `Added "${item.title}" to Watchlist`,
    exists ? 'remove' : 'default'
  );
  return !exists;
}

function getUserRatings() {
  return readJSON(STORAGE_KEYS.ratings, {});
}

function setUserRating(id, stars) {
  const ratings = getUserRatings();
  ratings[id] = stars;
  writeJSON(STORAGE_KEYS.ratings, ratings);
  showToast(`Saved your ${stars}★ rating`, 'info');
}

/* -------------------- Toast Notifications -------------------- */
function showToast(message, variant = 'default') {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = `toast ${variant}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(8px)';
    toast.style.transition = 'all 0.25s ease';
    setTimeout(() => toast.remove(), 260);
  }, 2400);
}

/* -------------------- Navbar & Auth UI -------------------- */
function updateWatchlistBadge() {
  const badge = document.getElementById('watchlistBadge');
  if (badge) badge.textContent = String(getWatchlist().length);
}

function renderAuthNav() {
  const slot = document.getElementById('authNavSlot');
  if (!slot) return;
  const user = getCurrentUser();

  if (!user) {
    slot.innerHTML = `<a href="#/auth" class="btn btn-primary btn-sm">Sign In</a>`;
    return;
  }

  const initial = (user.name || user.email).trim().charAt(0).toUpperCase();
  slot.innerHTML = `
    <div class="user-menu">
      <button class="user-chip" id="userChipBtn" aria-expanded="false">
        <span class="avatar">${escapeHTML(initial)}</span>
        <span>${escapeHTML(user.name.split(' ')[0])}</span>
      </button>
      <div class="user-dropdown" id="userDropdown">
        <div class="user-dropdown-header">
          <strong>${escapeHTML(user.name)}</strong>
          <span>${escapeHTML(user.email)}</span>
        </div>
        <button class="dropdown-item" data-nav="#/watchlist">
          <span>My Watchlist</span>
          <span>${getWatchlist().length}</span>
        </button>
        <button class="dropdown-item danger" id="logoutBtn">Sign Out</button>
      </div>
    </div>
  `;

  const chip = document.getElementById('userChipBtn');
  const dropdown = document.getElementById('userDropdown');
  chip?.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = dropdown.classList.toggle('open');
    chip.setAttribute('aria-expanded', String(isOpen));
  });

  dropdown?.querySelector('[data-nav]')?.addEventListener('click', () => {
    dropdown.classList.remove('open');
    location.hash = '#/watchlist';
  });

  document.getElementById('logoutBtn')?.addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEYS.session);
    updateWatchlistBadge();
    renderAuthNav();
    showToast('Signed out successfully', 'info');
    renderCurrentRoute();
  });
}

function escapeHTML(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

/* -------------------- Routing -------------------- */
function parseRoute() {
  const raw = location.hash.replace(/^#/, '') || '/';
  const clean = raw.startsWith('/') ? raw : `/${raw}`;

  if (clean === '/' || clean === '/explore') return { route: 'explore' };
  if (clean === '/movies') return { route: 'movies' };
  if (clean === '/series') return { route: 'series' };
  if (clean === '/anime') return { route: 'anime' };
  if (clean === '/watchlist') return { route: 'watchlist' };
  if (clean === '/auth' || clean === '/login' || clean === '/signup') {
    state.authTab = clean === '/signup' ? 'signup' : state.authTab;
    return { route: 'auth' };
  }
  return { route: '404', unknownHash: `#${clean}` };
}

function updateActiveNav() {
  document.querySelectorAll('.nav-link').forEach((link) => {
    link.classList.toggle('active', link.dataset.route === state.route);
  });
  // Close mobile menu after navigation
  document.getElementById('navLinks')?.classList.remove('open');
  document.getElementById('mobileMenuBtn')?.setAttribute('aria-expanded', 'false');
}

function renderCurrentRoute() {
  const app = document.getElementById('app');
  if (!app) return;

  updateActiveNav();
  updateWatchlistBadge();

  if (['explore', 'movies', 'series', 'anime'].includes(state.route)) {
    renderCatalogView(app);
  } else if (state.route === 'watchlist') {
    renderWatchlistView(app);
  } else if (state.route === 'auth') {
    renderAuthView(app);
  } else {
    renderErrorView(app, state.unknownHash || location.hash || '#/404');
  }
}

/* -------------------- Catalog Filtering & Sorting -------------------- */
function getFilteredItems() {
  const query = state.searchQuery.trim().toLowerCase();

  let list = MEDIA_CATALOG.filter((item) => {
    const matchesRoute =
      state.route === 'explore' ||
      (state.route === 'movies' && item.type === 'movie') ||
      (state.route === 'series' && item.type === 'series') ||
      (state.route === 'anime' && item.type === 'anime');

    const matchesGenre =
      state.selectedGenre === 'All' || item.genres.includes(state.selectedGenre);

    const matchesQuery =
      !query ||
      item.title.toLowerCase().includes(query) ||
      item.creator.toLowerCase().includes(query) ||
      item.type.toLowerCase().includes(query) ||
      item.genres.some((g) => g.toLowerCase().includes(query)) ||
      String(item.year).includes(query);

    return matchesRoute && matchesGenre && matchesQuery;
  });

  switch (state.sortBy) {
    case 'rating-asc':
      list.sort((a, b) => a.rating - b.rating);
      break;
    case 'year-desc':
      list.sort((a, b) => b.year - a.year || b.rating - a.rating);
      break;
    case 'title-asc':
      list.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case 'rating-desc':
    default:
      list.sort((a, b) => b.rating - a.rating);
      break;
  }

  return list;
}

/* -------------------- Shared Card Renderer -------------------- */
function createCardHTML(item) {
  const saved = isInWatchlist(item.id);
  return `
    <article class="card" data-open-id="${item.id}" tabindex="0" role="button" aria-label="View details for ${escapeHTML(item.title)}">
      <div class="card-poster">
        ${renderArtworkHTML(item)}
        <div class="card-badges">
          <span class="type-badge ${item.type}">${item.type}</span>
          <span class="score-badge">★ ${item.rating.toFixed(1)}</span>
        </div>
      </div>
      <div class="card-body">
        <div class="card-title-row">
          <h3 class="card-title">${escapeHTML(item.title)}</h3>
          <span class="card-year">${item.year}</span>
        </div>
        <div class="card-genres">
          ${item.genres.slice(0, 3).map((g) => `<span class="genre-tag">${escapeHTML(g)}</span>`).join('')}
        </div>
        <p class="card-synopsis">${escapeHTML(item.synopsis)}</p>
        <div class="card-footer">
          <span class="card-meta-text">${escapeHTML(item.duration)}</span>
          <button
            class="wl-toggle-btn ${saved ? 'saved' : ''}"
            data-wl-id="${item.id}"
            type="button"
            aria-label="${saved ? 'Remove from watchlist' : 'Add to watchlist'}"
          >
            ${saved ? '✓ Saved' : '+ Watchlist'}
          </button>
        </div>
      </div>
    </article>
  `;
}

function bindCardEvents(container) {
  container.querySelectorAll('[data-open-id]').forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('[data-wl-id]')) return;
      openDetailModal(card.dataset.openId);
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openDetailModal(card.dataset.openId);
      }
    });
  });

  container.querySelectorAll('[data-wl-id]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.dataset.wlId;
      toggleWatchlist(id);
      if (state.route === 'watchlist') {
        renderWatchlistView(document.getElementById('app'));
      } else {
        const nowSaved = isInWatchlist(id);
        btn.classList.toggle('saved', nowSaved);
        btn.textContent = nowSaved ? '✓ Saved' : '+ Watchlist';
        // Sync hero button if visible
        const heroBtn = document.getElementById('heroWatchlistBtn');
        if (heroBtn && heroBtn.dataset.heroId === id) {
          heroBtn.textContent = nowSaved ? '✓ In Watchlist' : '+ Add to Watchlist';
        }
      }
    });
  });
}

/* -------------------- Hero Spotlight -------------------- */
function buildHeroHTML() {
  const item = HERO_ITEMS[state.heroIndex % HERO_ITEMS.length];
  const saved = isInWatchlist(item.id);
  const bgStyle = item.image
    ? `background-image: url('${item.image}')`
    : `background: radial-gradient(circle at 75% 35%, ${item.palette[1]}66, transparent 55%), linear-gradient(135deg, ${item.palette[0]}, #080a0f)`;

  return `
    <section class="hero" aria-label="Featured spotlight">
      <div class="hero-bg" style="${bgStyle}"></div>
      <div class="hero-overlay"></div>
      <div class="container">
        <div class="hero-content">
          <span class="hero-kicker">Featured ${item.type}</span>
          <h1 class="hero-title">${escapeHTML(item.title)}</h1>
          <div class="hero-meta">
            <span class="rating-pill">★ ${item.rating.toFixed(1)}</span>
            <span class="meta-pill">${item.year}</span>
            <span class="meta-pill">${escapeHTML(item.duration)}</span>
            <span class="meta-pill">${escapeHTML(item.genres.join(' · '))}</span>
          </div>
          <p class="hero-desc">${escapeHTML(item.synopsis)}</p>
          <div class="hero-actions">
            <button class="btn btn-primary" id="heroDetailsBtn">View Details</button>
            <button class="btn btn-secondary" id="heroWatchlistBtn" data-hero-id="${item.id}">
              ${saved ? '✓ In Watchlist' : '+ Add to Watchlist'}
            </button>
          </div>
        </div>
      </div>
      <div class="hero-dots" aria-label="Switch featured title">
        ${HERO_ITEMS.map(
          (h, idx) =>
            `<button class="hero-dot ${idx === state.heroIndex ? 'active' : ''}" data-hero-idx="${idx}" aria-label="Show ${escapeHTML(h.title)}"></button>`
        ).join('')}
      </div>
    </section>
  `;
}

/* -------------------- Catalog View -------------------- */
function renderCatalogView(app) {
  const filtered = getFilteredItems();
  const totalPages = Math.max(1, Math.ceil(filtered.length / state.pageSize));
  if (state.page > totalPages) state.page = totalPages;

  const startIdx = (state.page - 1) * state.pageSize;
  const pageItems = filtered.slice(startIdx, startIdx + state.pageSize);

  const headingMap = {
    explore: { title: 'Discover Everything', sub: 'Handpicked movies, series, and anime — filter, sort, and save your favorites.' },
    movies: { title: 'Movies', sub: 'Feature films across sci-fi, drama, thrillers, romance, and comedy.' },
    series: { title: 'TV Series', sub: 'Binge-worthy seasons crafted with sharp writing and atmosphere.' },
    anime: { title: 'Anime', sub: 'Stunning animated worlds from glowing sky sanctuaries to neon Kyoto nights.' }
  };

  const heading = headingMap[state.route];

  app.innerHTML = `
    ${state.route === 'explore' && !state.searchQuery ? buildHeroHTML() : ''}

    <section class="catalog-section" id="catalogTop">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 class="section-title">${heading.title}</h2>
            <p class="section-sub">${heading.sub}</p>
          </div>
          <span class="section-sub">
            Showing ${filtered.length === 0 ? 0 : startIdx + 1}–${Math.min(startIdx + state.pageSize, filtered.length)} of ${filtered.length} titles
          </span>
        </div>

        <div class="controls-bar">
          <input
            type="search"
            class="mobile-search"
            id="mobileSearchInput"
            placeholder="Search movies, series, anime…"
            value="${escapeHTML(state.searchQuery)}"
            aria-label="Search titles"
          />
          <div class="controls-top">
            <div class="genre-chips" role="group" aria-label="Filter by genre">
              ${ALL_GENRES.map(
                (genre) =>
                  `<button class="chip ${state.selectedGenre === genre ? 'active' : ''}" data-genre="${escapeHTML(genre)}">${escapeHTML(genre)}</button>`
              ).join('')}
            </div>

            <div class="sort-controls">
              <label class="select-wrap">
                <span>Sort:</span>
                <select id="sortSelect" class="select" aria-label="Sort titles">
                  <option value="rating-desc" ${state.sortBy === 'rating-desc' ? 'selected' : ''}>Highest Rated</option>
                  <option value="rating-asc" ${state.sortBy === 'rating-asc' ? 'selected' : ''}>Lowest Rated</option>
                  <option value="year-desc" ${state.sortBy === 'year-desc' ? 'selected' : ''}>Newest First</option>
                  <option value="title-asc" ${state.sortBy === 'title-asc' ? 'selected' : ''}>Title A–Z</option>
                </select>
              </label>

              ${
                state.selectedGenre !== 'All' || state.searchQuery
                  ? `<button class="btn btn-ghost btn-sm" id="clearFiltersBtn">Reset Filters</button>`
                  : ''
              }
            </div>
          </div>
        </div>

        ${
          pageItems.length === 0
            ? `
              <div class="empty-state">
                <div class="empty-icon">🎬</div>
                <h3>No matching titles</h3>
                <p>Try picking a different genre or clearing your search query.</p>
                <button class="btn btn-primary" id="emptyResetBtn">Clear Filters</button>
              </div>
            `
            : `
              <div class="media-grid">
                ${pageItems.map(createCardHTML).join('')}
              </div>

              <nav class="pagination-bar" aria-label="Pagination">
                <div class="pagination-info">
                  Page <strong>${state.page}</strong> of <strong>${totalPages}</strong> ·
                  <label>
                    <select id="pageSizeSelect" class="select" aria-label="Titles per page">
                      <option value="6" ${state.pageSize === 6 ? 'selected' : ''}>6 / page</option>
                      <option value="9" ${state.pageSize === 9 ? 'selected' : ''}>9 / page</option>
                      <option value="12" ${state.pageSize === 12 ? 'selected' : ''}>12 / page</option>
                    </select>
                  </label>
                </div>

                <div class="pagination-controls">
                  <button class="page-btn" id="prevPageBtn" ${state.page === 1 ? 'disabled' : ''}>← Prev</button>
                  ${Array.from({ length: totalPages }, (_, i) => i + 1)
                    .map(
                      (p) =>
                        `<button class="page-btn ${p === state.page ? 'active' : ''}" data-page="${p}" aria-current="${p === state.page ? 'page' : 'false'}">${p}</button>`
                    )
                    .join('')}
                  <button class="page-btn" id="nextPageBtn" ${state.page === totalPages ? 'disabled' : ''}>Next →</button>
                </div>
              </nav>
            `
        }
      </div>
    </section>
  `;

  // Hero bindings
  const heroItem = HERO_ITEMS[state.heroIndex % HERO_ITEMS.length];
  document.getElementById('heroDetailsBtn')?.addEventListener('click', () => openDetailModal(heroItem.id));
  document.getElementById('heroWatchlistBtn')?.addEventListener('click', (e) => {
    const savedNow = toggleWatchlist(heroItem.id);
    e.currentTarget.textContent = savedNow ? '✓ In Watchlist' : '+ Add to Watchlist';
    renderCatalogView(app);
  });
  app.querySelectorAll('[data-hero-idx]').forEach((dot) => {
    dot.addEventListener('click', () => {
      state.heroIndex = Number(dot.dataset.heroIdx);
      renderCatalogView(app);
    });
  });

  // Mobile search input
  const mobileSearch = document.getElementById('mobileSearchInput');
  mobileSearch?.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    state.page = 1;
    const desktopSearch = document.getElementById('searchInput');
    if (desktopSearch) desktopSearch.value = state.searchQuery;
    renderCatalogView(app);
    const refocused = document.getElementById('mobileSearchInput');
    if (refocused) {
      refocused.focus();
      const len = refocused.value.length;
      refocused.setSelectionRange(len, len);
    }
  });

  // Genre chips
  app.querySelectorAll('[data-genre]').forEach((chip) => {
    chip.addEventListener('click', () => {
      state.selectedGenre = chip.dataset.genre;
      state.page = 1;
      renderCatalogView(app);
    });
  });

  // Sort dropdown
  document.getElementById('sortSelect')?.addEventListener('change', (e) => {
    state.sortBy = e.target.value;
    state.page = 1;
    renderCatalogView(app);
  });

  // Reset filters
  const resetAll = () => {
    state.selectedGenre = 'All';
    state.sortBy = 'rating-desc';
    state.searchQuery = '';
    state.page = 1;
    const searchInput = document.getElementById('searchInput');
    if (searchInput) searchInput.value = '';
    renderCatalogView(app);
  };
  document.getElementById('clearFiltersBtn')?.addEventListener('click', resetAll);
  document.getElementById('emptyResetBtn')?.addEventListener('click', resetAll);

  // Pagination events
  const scrollToCatalog = () => {
    const el = document.getElementById('catalogTop');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  document.getElementById('prevPageBtn')?.addEventListener('click', () => {
    if (state.page > 1) {
      state.page -= 1;
      renderCatalogView(app);
      scrollToCatalog();
    }
  });
  document.getElementById('nextPageBtn')?.addEventListener('click', () => {
    if (state.page < totalPages) {
      state.page += 1;
      renderCatalogView(app);
      scrollToCatalog();
    }
  });
  app.querySelectorAll('[data-page]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.page = Number(btn.dataset.page);
      renderCatalogView(app);
      scrollToCatalog();
    });
  });
  document.getElementById('pageSizeSelect')?.addEventListener('change', (e) => {
    state.pageSize = Number(e.target.value);
    state.page = 1;
    renderCatalogView(app);
  });

  bindCardEvents(app);
}

/* -------------------- Watchlist View -------------------- */
function renderWatchlistView(app) {
  const savedIds = getWatchlist();
  const savedItems = savedIds
    .map((id) => MEDIA_CATALOG.find((m) => m.id === id))
    .filter(Boolean);

  const filtered =
    state.wlTypeFilter === 'all'
      ? savedItems
      : savedItems.filter((item) => item.type === state.wlTypeFilter);

  const moviesCount = savedItems.filter((i) => i.type === 'movie').length;
  const seriesCount = savedItems.filter((i) => i.type === 'series').length;
  const animeCount = savedItems.filter((i) => i.type === 'anime').length;
  const avgRating =
    savedItems.length > 0
      ? (savedItems.reduce((sum, i) => sum + i.rating, 0) / savedItems.length).toFixed(1)
      : '—';

  app.innerHTML = `
    <section class="page-header">
      <div class="container">
        <div class="section-header" style="margin-bottom:0">
          <div>
            <h1 class="section-title">My Watchlist</h1>
            <p class="section-sub">
              ${
                getCurrentUser()
                  ? `Saved to ${escapeHTML(getCurrentUser().email)}'s local profile.`
                  : 'Saved on this device. Sign in to keep a personal watchlist.'
              }
            </p>
          </div>
          ${
            savedItems.length > 0
              ? `<button class="btn btn-danger btn-sm" id="clearWatchlistBtn">Clear Watchlist</button>`
              : ''
          }
        </div>
        <div class="stats-row">
          <div class="stat-pill"><strong>${savedItems.length}</strong>Saved</div>
          <div class="stat-pill"><strong>${moviesCount}</strong>Movies</div>
          <div class="stat-pill"><strong>${seriesCount}</strong>Series</div>
          <div class="stat-pill"><strong>${animeCount}</strong>Anime</div>
          <div class="stat-pill"><strong>★ ${avgRating}</strong>Avg Rating</div>
        </div>
      </div>
    </section>

    <section class="catalog-section">
      <div class="container">
        ${
          savedItems.length === 0
            ? `
              <div class="empty-state">
                <div class="empty-icon">🍿</div>
                <h3>Your watchlist is empty</h3>
                <p>Explore movies, series, and anime and hit <strong>+ Watchlist</strong> on anything you want to watch later.</p>
                <a href="#/" class="btn btn-primary">Explore Titles</a>
              </div>
            `
            : `
              <div class="controls-bar" style="margin-bottom:1.5rem">
                <div class="genre-chips">
                  ${[
                    ['all', 'All Saved'],
                    ['movie', 'Movies'],
                    ['series', 'Series'],
                    ['anime', 'Anime']
                  ]
                    .map(
                      ([val, label]) =>
                        `<button class="chip ${state.wlTypeFilter === val ? 'active' : ''}" data-wl-filter="${val}">${label}</button>`
                    )
                    .join('')}
                </div>
              </div>

              ${
                filtered.length === 0
                  ? `
                    <div class="empty-state">
                      <div class="empty-icon">🔍</div>
                      <h3>Nothing in this category yet</h3>
                      <p>Switch back to "All Saved" or add more titles from Explore.</p>
                      <button class="btn btn-secondary" id="showAllWlBtn">Show All Saved</button>
                    </div>
                  `
                  : `<div class="media-grid">${filtered.map(createCardHTML).join('')}</div>`
              }
            `
        }
      </div>
    </section>
  `;

  app.querySelectorAll('[data-wl-filter]').forEach((chip) => {
    chip.addEventListener('click', () => {
      state.wlTypeFilter = chip.dataset.wlFilter;
      renderWatchlistView(app);
    });
  });

  document.getElementById('showAllWlBtn')?.addEventListener('click', () => {
    state.wlTypeFilter = 'all';
    renderWatchlistView(app);
  });

  document.getElementById('clearWatchlistBtn')?.addEventListener('click', () => {
    setWatchlist([]);
    showToast('Watchlist cleared', 'remove');
    renderWatchlistView(app);
  });

  bindCardEvents(app);
}

/* -------------------- Detail Modal -------------------- */
function openDetailModal(id) {
  const item = MEDIA_CATALOG.find((m) => m.id === id);
  if (!item) return;

  state.activeModalId = id;
  const modal = document.getElementById('detailModal');
  const body = document.getElementById('modalBody');
  const saved = isInWatchlist(item.id);
  const myRating = getUserRatings()[item.id] || 0;

  body.innerHTML = `
    <div class="modal-hero">
      ${renderArtworkHTML(item)}
      <div class="modal-hero-info">
        <span class="type-badge ${item.type}">${item.type}</span>
        <h2 class="modal-title" id="modalTitle">${escapeHTML(item.title)}</h2>
        <p class="modal-tagline">“${escapeHTML(item.tagline)}”</p>
      </div>
    </div>

    <div class="modal-body-pad">
      <div class="modal-meta-row">
        <span class="rating-pill">★ ${item.rating.toFixed(1)} / 10</span>
        <span>${item.year}</span>
        <span>•</span>
        <span>${escapeHTML(item.duration)}</span>
        <span>•</span>
        <span>${escapeHTML(item.maturity)}</span>
        <span>•</span>
        <span>${escapeHTML(item.status)}</span>
      </div>

      <div class="card-genres" style="margin-bottom:1rem">
        ${item.genres.map((g) => `<span class="genre-tag">${escapeHTML(g)}</span>`).join('')}
      </div>

      <p class="modal-synopsis">${escapeHTML(item.synopsis)}</p>

      <div class="modal-details-grid">
        <div class="detail-item">
          <label>Creator / Director</label>
          <span>${escapeHTML(item.creator)}</span>
        </div>
        <div class="detail-item">
          <label>Language</label>
          <span>${escapeHTML(item.language)}</span>
        </div>
        <div class="detail-item" style="grid-column: 1 / -1">
          <label>Cast</label>
          <span>${escapeHTML(item.cast.join(', '))}</span>
        </div>
      </div>

      <div class="modal-actions">
        <button class="btn ${saved ? 'btn-secondary' : 'btn-primary'}" id="modalWatchlistBtn">
          ${saved ? '✓ Remove from Watchlist' : '+ Add to Watchlist'}
        </button>

        <div class="star-picker" aria-label="Rate this title">
          <span class="star-picker-label">${myRating ? `Your rating: ${myRating}/5` : 'Rate:'}</span>
          ${[1, 2, 3, 4, 5]
            .map(
              (s) =>
                `<button class="star-btn ${s <= myRating ? 'filled' : ''}" data-star="${s}" aria-label="Rate ${s} stars">★</button>`
            )
            .join('')}
        </div>
      </div>
    </div>
  `;

  modal.hidden = false;
  document.body.style.overflow = 'hidden';

  document.getElementById('modalWatchlistBtn')?.addEventListener('click', (e) => {
    const nowSaved = toggleWatchlist(item.id);
    e.currentTarget.className = `btn ${nowSaved ? 'btn-secondary' : 'btn-primary'}`;
    e.currentTarget.textContent = nowSaved ? '✓ Remove from Watchlist' : '+ Add to Watchlist';
    renderCurrentRoute();
  });

  body.querySelectorAll('[data-star]').forEach((starBtn) => {
    starBtn.addEventListener('click', () => {
      const value = Number(starBtn.dataset.star);
      setUserRating(item.id, value);
      body.querySelectorAll('[data-star]').forEach((b) => {
        b.classList.toggle('filled', Number(b.dataset.star) <= value);
      });
      const label = body.querySelector('.star-picker-label');
      if (label) label.textContent = `Your rating: ${value}/5`;
    });
  });

  document.getElementById('modalCloseBtn')?.focus();
}

function closeDetailModal() {
  const modal = document.getElementById('detailModal');
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  state.activeModalId = null;
  document.body.style.overflow = '';
}

/* -------------------- Login / Sign-Up View -------------------- */
function renderAuthView(app) {
  const isLogin = state.authTab === 'login';
  const current = getCurrentUser();

  if (current) {
    app.innerHTML = `
      <section class="auth-page">
        <div class="container">
          <div class="empty-state">
            <div class="empty-icon">👋</div>
            <h3>You’re signed in as ${escapeHTML(current.name)}</h3>
            <p>${escapeHTML(current.email)}</p>
            <div class="error-actions">
              <a href="#/watchlist" class="btn btn-primary">Go to Watchlist</a>
              <button class="btn btn-secondary" id="alreadyAuthSignOut">Sign Out</button>
            </div>
          </div>
        </div>
      </section>
    `;
    document.getElementById('alreadyAuthSignOut')?.addEventListener('click', () => {
      localStorage.removeItem(STORAGE_KEYS.session);
      renderAuthNav();
      updateWatchlistBadge();
      showToast('Signed out', 'info');
      renderAuthView(app);
    });
    return;
  }

  app.innerHTML = `
    <section class="auth-page">
      <div class="container" style="display:flex;justify-content:center">
        <div class="auth-shell">
          <div class="auth-visual" style="background-image:url('assets/hero-kyoto.jpg')">
            <div class="auth-visual-content">
              <h2>Your personal cinema shelf.</h2>
              <p>Sign in or create a free demo account to save movies, series, and anime to your own watchlist.</p>
            </div>
          </div>

          <div class="auth-form-panel">
            <div class="auth-tabs" role="tablist">
              <button class="auth-tab ${isLogin ? 'active' : ''}" data-auth-tab="login" role="tab">Sign In</button>
              <button class="auth-tab ${!isLogin ? 'active' : ''}" data-auth-tab="signup" role="tab">Sign Up</button>
            </div>

            <div id="authError" class="form-error" hidden></div>

            <form id="authForm" novalidate>
              ${
                !isLogin
                  ? `
                <div class="field">
                  <label for="authName">Full Name</label>
                  <input type="text" id="authName" placeholder="Alex Rivera" autocomplete="name" required />
                </div>
              `
                  : ''
              }

              <div class="field">
                <label for="authEmail">Email Address</label>
                <input type="email" id="authEmail" placeholder="you@example.com" autocomplete="email" required />
              </div>

              <div class="field">
                <label for="authPassword">Password</label>
                <div class="input-wrap">
                  <input
                    type="password"
                    id="authPassword"
                    placeholder="${isLogin ? 'Enter your password' : 'At least 6 characters'}"
                    autocomplete="${isLogin ? 'current-password' : 'new-password'}"
                    required
                  />
                  <button type="button" class="pw-toggle" id="pwToggleBtn">Show</button>
                </div>
              </div>

              ${
                !isLogin
                  ? `
                <div class="field">
                  <label for="authConfirm">Confirm Password</label>
                  <input type="password" id="authConfirm" placeholder="Repeat your password" autocomplete="new-password" required />
                </div>
              `
                  : ''
              }

              <button type="submit" class="btn btn-primary" style="width:100%;margin-top:0.5rem">
                ${isLogin ? 'Sign In to KINO' : 'Create Account'}
              </button>
            </form>

            <div class="auth-demo-note">
              Frontend-only demo auth ·
              <button type="button" id="demoLoginBtn">Quick fill demo account</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;

  app.querySelectorAll('[data-auth-tab]').forEach((tab) => {
    tab.addEventListener('click', () => {
      state.authTab = tab.dataset.authTab;
      renderAuthView(app);
    });
  });

  document.getElementById('pwToggleBtn')?.addEventListener('click', (e) => {
    const pw = document.getElementById('authPassword');
    const showing = pw.type === 'text';
    pw.type = showing ? 'password' : 'text';
    e.currentTarget.textContent = showing ? 'Show' : 'Hide';
  });

  document.getElementById('demoLoginBtn')?.addEventListener('click', () => {
    if (!isLogin) {
      state.authTab = 'login';
      renderAuthView(app);
    }
    const emailEl = document.getElementById('authEmail');
    const pwEl = document.getElementById('authPassword');
    if (emailEl && pwEl) {
      emailEl.value = 'demo@kino.app';
      pwEl.value = 'kino2026';
    }
  });

  document.getElementById('authForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const errEl = document.getElementById('authError');
    const showErr = (msg) => {
      errEl.textContent = msg;
      errEl.hidden = false;
    };

    const email = document.getElementById('authEmail').value.trim().toLowerCase();
    const password = document.getElementById('authPassword').value;
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!emailValid) return showErr('Please enter a valid email address.');
    if (password.length < 6) return showErr('Password must be at least 6 characters.');

    const users = readJSON(STORAGE_KEYS.users, []);

    if (isLogin) {
      // Allow demo account automatically
      if (email === 'demo@kino.app' && password === 'kino2026') {
        writeJSON(STORAGE_KEYS.session, { name: 'Demo Viewer', email });
        renderAuthNav();
        updateWatchlistBadge();
        showToast('Welcome back, Demo Viewer!');
        location.hash = '#/';
        return;
      }

      const found = users.find((u) => u.email === email && u.password === password);
      if (!found) {
        return showErr('Account not found or wrong password. Try Sign Up or Quick fill demo.');
      }
      writeJSON(STORAGE_KEYS.session, { name: found.name, email: found.email });
      renderAuthNav();
      updateWatchlistBadge();
      showToast(`Welcome back, ${found.name}!`);
      location.hash = '#/';
    } else {
      const name = document.getElementById('authName').value.trim();
      const confirm = document.getElementById('authConfirm').value;

      if (name.length < 2) return showErr('Please enter your name.');
      if (password !== confirm) return showErr('Passwords do not match.');
      if (users.some((u) => u.email === email)) {
        return showErr('An account with this email already exists. Please Sign In.');
      }

      users.push({ name, email, password });
      writeJSON(STORAGE_KEYS.users, users);
      writeJSON(STORAGE_KEYS.session, { name, email });
      renderAuthNav();
      updateWatchlistBadge();
      showToast(`Welcome to KINO, ${name}!`);
      location.hash = '#/';
    }
  });
}

/* -------------------- 404 Error Page -------------------- */
function renderErrorView(app, badRoute) {
  app.innerHTML = `
    <section class="error-page">
      <p class="error-code">404</p>
      <h2>Scene Not Found</h2>
      <p>
        We couldn’t find the page <span class="error-route-pill">${escapeHTML(badRoute)}</span>.
        It may have been moved, cut in the edit, or never existed.
      </p>
      <div class="error-actions">
        <a href="#/" class="btn btn-primary">Back to Home</a>
        <button class="btn btn-secondary" id="goBackBtn">Go Back</button>
      </div>
    </section>
  `;

  document.getElementById('goBackBtn')?.addEventListener('click', () => {
    if (history.length > 1) history.back();
    else location.hash = '#/';
  });
}

/* -------------------- Initialization -------------------- */
function init() {
  // Initial route
  const initial = parseRoute();
  state.route = initial.route;
  state.unknownHash = initial.unknownHash || '';
  renderAuthNav();
  renderCurrentRoute();

  // Hash navigation
  window.addEventListener('hashchange', () => {
    const parsed = parseRoute();
    state.route = parsed.route;
    state.unknownHash = parsed.unknownHash || '';
    state.page = 1;
    renderCurrentRoute();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Search input
  const searchInput = document.getElementById('searchInput');
  searchInput?.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    state.page = 1;
    if (!['explore', 'movies', 'series', 'anime'].includes(state.route)) {
      location.hash = '#/';
      return;
    }
    renderCatalogView(document.getElementById('app'));
  });

  // Keyboard shortcuts ('/' to search, 'Escape' to close modal)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDetailModal();
      document.getElementById('userDropdown')?.classList.remove('open');
    }
    if (
      e.key === '/' &&
      document.activeElement?.tagName !== 'INPUT' &&
      document.activeElement?.tagName !== 'TEXTAREA'
    ) {
      e.preventDefault();
      searchInput?.focus();
    }
  });

  // Close dropdown on outside click
  document.addEventListener('click', () => {
    document.getElementById('userDropdown')?.classList.remove('open');
  });

  // Modal close handlers
  document.getElementById('modalCloseBtn')?.addEventListener('click', closeDetailModal);
  document.getElementById('detailModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'detailModal') closeDetailModal();
  });

  // Mobile menu toggle
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');
  mobileBtn?.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    mobileBtn.setAttribute('aria-expanded', String(isOpen));
  });

  // Navbar scroll styling
  window.addEventListener('scroll', () => {
    document.getElementById('navbar')?.classList.toggle('scrolled', window.scrollY > 24);
  });

  // Auto-advance hero carousel softly every 7s when on Explore
  setInterval(() => {
    if (state.route === 'explore' && !state.searchQuery && !state.activeModalId) {
      state.heroIndex = (state.heroIndex + 1) % HERO_ITEMS.length;
      const hero = document.querySelector('.hero');
      if (hero) {
        const wrapper = document.createElement('div');
        wrapper.innerHTML = buildHeroHTML();
        const nextHero = wrapper.firstElementChild;
        hero.replaceWith(nextHero);
        // Re-bind hero buttons on refreshed element
        const item = HERO_ITEMS[state.heroIndex % HERO_ITEMS.length];
        document.getElementById('heroDetailsBtn')?.addEventListener('click', () => openDetailModal(item.id));
        document.getElementById('heroWatchlistBtn')?.addEventListener('click', (ev) => {
          const savedNow = toggleWatchlist(item.id);
          ev.currentTarget.textContent = savedNow ? '✓ In Watchlist' : '+ Add to Watchlist';
          const cardBtn = document.querySelector(`[data-wl-id="${item.id}"]`);
          if (cardBtn) {
            cardBtn.classList.toggle('saved', savedNow);
            cardBtn.textContent = savedNow ? '✓ Saved' : '+ Watchlist';
          }
        });
        nextHero.querySelectorAll('[data-hero-idx]').forEach((dot) => {
          dot.addEventListener('click', () => {
            state.heroIndex = Number(dot.dataset.heroIdx);
            renderCatalogView(document.getElementById('app'));
          });
        });
      }
    }
  }, 7000);
}

init();
