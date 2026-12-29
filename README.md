# KINO — Movies, Series & Anime

A clean, responsive, zero-dependency frontend web application for discovering **Movies**, **Series**, and **Anime**. Built with plain HTML, CSS, and vanilla JavaScript — no build tools or frameworks required.

![KINO Preview](assets/hero-lanterns.jpg)

## Features

- **Hero Spotlight Carousel** — Auto-rotating widescreen showcase highlighting featured Movies, Series, and Anime with custom backdrop artwork.
- **Browse by Category** — Dedicated views for **Explore**, **Movies**, **Series**, and **Anime** using hash-based routing (`#/`, `#/movies`, `#/series`, `#/anime`).
- **Genre Filtering & Live Search** — Filter titles by genre chips, search across titles, creators, genres, or years (`/` keyboard shortcut on desktop; inline search bar on mobile).
- **Sorting** — Sort results by **Highest Rated**, **Lowest Rated**, **Newest First**, or **Title A–Z**.
- **Frontend-Only Pagination** — Navigate pages with `Prev` / numbered pages / `Next` controls and switch between **6, 9, or 12 titles per page**.
- **Detailed Title Modal** — Click any card to view its backdrop, tagline, synopsis, genre tags, creator/director, cast, language, status, **Watchlist toggle**, and **5-star personal rating**.
- **Personal Watchlist (`#/watchlist`)** — Add or remove titles from cards, the hero banner, or the detail modal; filter saved titles by media type; view summary stats (total, breakdown, average rating); and clear the list in one click.
- **Login & Sign-Up (`#/auth`)** — Tabbed authentication page with client-side validation, password show/hide toggle, and a **Quick fill demo account** button (`demo@kino.app` / `kino2026`).
  > **Note:** Authentication and watchlists are **frontend-only** and stored in the browser's `localStorage` for demo purposes.
- **404 Error Page (`#/404`)** — Any unknown route (or the footer `404 Page` link) renders a custom cinema-themed **404 — Scene Not Found** screen with `Back to Home` and `Go Back` actions.
- **Responsive Design** — Adapts smoothly across desktop, tablet, and mobile viewports with a mobile hamburger menu and dark-mode controls.

## Tech Stack

- **HTML5** — Semantic markup and accessible modal/navigation roles
- **CSS3** — CSS custom properties, Flexbox/Grid, backdrop blur, dark-cinema theme, responsive breakpoints
- **Vanilla JavaScript (ES6+)** — Hash routing, filtering, sorting, pagination, `localStorage` state persistence, and minimalist SVG poster generation

## Project Structure

```text
kino/
├── index.html      # App shell, sticky navbar, modal, footer, toast container
├── styles.css      # Dark-cinema theme, responsive grid & mobile menu styles
├── data.js         # 18 curated titles + minimalist SVG poster generator
├── app.js          # Routing, filtering, sorting, pagination, auth & watchlist logic
├── assets/         # Generated 16:9 hero backdrop artwork
│   ├── hero-harbor.jpg
│   ├── hero-kyoto.jpg
│   ├── hero-lanterns.jpg
│   └── hero-solaris.jpg
└── README.md
```

## Getting Started

No installation or build step is required.

### Option 1: Open directly
Open `index.html` in any modern web browser.

### Option 2: Run with a local static server (recommended)
```bash
# Using Python
python -m http.server 4173

# Or using Node
npx serve .
```
Then visit `http://localhost:4173/`.

## Demo Account

On the **Sign In** page (`#/auth`), click **Quick fill demo account** or enter:
- **Email:** `demo@kino.app`
- **Password:** `kino2026`

You can also create your own local account on the **Sign Up** tab. Each signed-in user gets a separate `localStorage` watchlist key.

## Routes

| Route | View |
| --- | --- |
| `#/` | Explore all titles + Hero spotlight |
| `#/movies` | Movies catalog |
| `#/series` | TV Series catalog |
| `#/anime` | Anime catalog |
| `#/watchlist` | Saved watchlist & stats |
| `#/auth` | Login / Sign-Up |
| `#/404` *(or any invalid route)* | 404 Error page |

## Deployment

This is a static site and deploys cleanly to **GitHub Pages**, **Vercel**, **Netlify**, or **Cloudflare Pages** with no build command and the project root (`.`) as the publish directory.

- **GitHub Repository:** https://github.com/YASHISRIVASTAVA21/kino_tech-task
- **Live Demo (GitHub Pages):** https://yashisrivastava21.github.io/kino_tech-task/

## License

MIT
