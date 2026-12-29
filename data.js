/* ==========================================================
   KINO — Curated Catalog (Movies, Series & Anime)
   18 titles = 6 Movies, 6 Series, 6 Anime
   ========================================================== */

const MEDIA_CATALOG = [
  // -------------------- ANIME (Featured Hero Artwork!) --------------------
  {
    id: 'lanterns-above-the-rift',
    title: 'Lanterns Above the Rift',
    tagline: 'Every sky carries a memory waiting to be found.',
    type: 'anime',
    year: 2025,
    rating: 9.4,
    duration: '24 Episodes',
    maturity: 'TV-14',
    genres: ['Fantasy', 'Adventure', 'Drama'],
    creator: 'Hana Takahashi',
    cast: ['Yui Sato', 'Renji Mori', 'Aoi Nakamura'],
    language: 'Japanese',
    status: 'Completed',
    featured: true,
    image: 'assets/hero-lanterns.jpg',
    palette: ['#131b3a', '#e88b3a', '#ffd166'],
    motif: 'lanterns',
    synopsis:
      'High above a sea of clouds, a young cartographer boards a drifting lantern barge to chart a vanished sky sanctuary—and uncovers a centuries-old promise binding two worlds.'
  },
  {
    id: 'neon-rain-in-kyoto',
    title: 'Neon Rain in Kyoto',
    tagline: 'Beneath wooden eaves, ghosts speak in cyan light.',
    type: 'anime',
    year: 2026,
    rating: 9.1,
    duration: '12 Episodes',
    maturity: 'TV-MA',
    genres: ['Sci-Fi', 'Action', 'Mystery'],
    creator: 'Kento Fujimoto',
    cast: ['Haru Watanabe', 'Mina Kudo', 'Daiki Ishida'],
    language: 'Japanese',
    status: 'Ongoing',
    featured: true,
    image: 'assets/hero-kyoto.jpg',
    palette: ['#091522', '#06b6d4', '#f43f5e'],
    motif: 'neon',
    synopsis:
      'In a rain-drenched future Kyoto where neon holograms tangle with ancient shrines, an umbrella-carrying courier stumbles onto an encrypted memory chip that rewrites the city’s past.'
  },
  {
    id: 'midnight-platform-7',
    title: 'Midnight Platform 7',
    tagline: 'The last train never stops where you expect.',
    type: 'anime',
    year: 2025,
    rating: 8.9,
    duration: '13 Episodes',
    maturity: 'TV-14',
    genres: ['Mystery', 'Romance', 'Drama'],
    creator: 'Sora Mizuno',
    cast: ['Emi Hayashi', 'Koji Tanaka', 'Nana Endo'],
    language: 'Japanese',
    status: 'Completed',
    featured: false,
    image: null,
    palette: ['#10182f', '#818cf8', '#f59e0b'],
    motif: 'train',
    synopsis:
      'Two insomniac commuters cross paths on an unlisted midnight platform that only appears after rainstorms, trading clues about the letters left behind on empty seats.'
  },
  {
    id: 'echo-of-broken-blades',
    title: 'Echo of Broken Blades',
    tagline: 'Steel remembers what legends forget.',
    type: 'anime',
    year: 2023,
    rating: 8.8,
    duration: '26 Episodes',
    maturity: 'TV-MA',
    genres: ['Action', 'Fantasy'],
    creator: 'Riku Shimizu',
    cast: ['Toma Abe', 'Sakura Ito', 'Shinji Oda'],
    language: 'Japanese',
    status: 'Completed',
    featured: false,
    image: null,
    palette: ['#1f1116', '#dc2626', '#fbbf24'],
    motif: 'blade',
    synopsis:
      'A disgraced swordsmith travels across warring mountain provinces gathering shattered relic blades, each whispering the final battle of the warrior who once carried it.'
  },
  {
    id: 'matcha-rainy-sundays',
    title: 'Matcha & Rainy Sundays',
    tagline: 'Warm tea, soft vinyl, and nowhere else to be.',
    type: 'anime',
    year: 2024,
    rating: 8.6,
    duration: '12 Episodes',
    maturity: 'TV-PG',
    genres: ['Comedy', 'Romance', 'Drama'],
    creator: 'Mei Kobayashi',
    cast: ['Hina Morita', 'Yuto Arai', 'Kana Fuji'],
    language: 'Japanese',
    status: 'Completed',
    featured: false,
    image: null,
    palette: ['#142822', '#34d399', '#fde68a'],
    motif: 'cafe',
    synopsis:
      'Inside a tiny second-floor café tucked behind a quiet bookshop, four regulars turn soggy Sunday afternoons into small rituals of laughter, baking, and unspoken crushes.'
  },
  {
    id: 'shrine-of-white-moths',
    title: 'Shrine of White Moths',
    tagline: 'Follow the silence, never the wingbeats.',
    type: 'anime',
    year: 2023,
    rating: 8.2,
    duration: '11 Episodes',
    maturity: 'TV-MA',
    genres: ['Horror', 'Mystery'],
    creator: 'Nozomi Hara',
    cast: ['Rei Saito', 'Jiro Kondo', 'Ayaka Ueno'],
    language: 'Japanese',
    status: 'Completed',
    featured: false,
    image: null,
    palette: ['#0f172a', '#64748b', '#e2e8f0'],
    motif: 'moon',
    synopsis:
      'When a rural folklore club spends a summer recording ghost stories near a sealed cedar shrine, pale moths begin appearing inside every photograph they develop.'
  },

  // -------------------- MOVIES --------------------
  {
    id: 'solaris-drift',
    title: 'Solaris Drift',
    tagline: 'Silence is loudest two billion miles from home.',
    type: 'movie',
    year: 2025,
    rating: 9.2,
    duration: '2h 28m',
    maturity: 'PG-13',
    genres: ['Sci-Fi', 'Drama', 'Adventure'],
    creator: 'Elena Vance',
    cast: ['Marcus Reid', 'Nadia Okafor', 'Daniel Cho'],
    language: 'English',
    status: 'Released',
    featured: true,
    image: 'assets/hero-solaris.jpg',
    palette: ['#0b1024', '#d97706', '#fde68a'],
    motif: 'planet',
    synopsis:
      'Stranded in the amber orbit of a ringed exoplanet, a lone orbital engineer decodes a slow radio lullaby echoing from her own station—seven hours in the future.'
  },
  {
    id: 'iron-meridian',
    title: 'Iron Meridian',
    tagline: 'One line across the desert. No second chances.',
    type: 'movie',
    year: 2026,
    rating: 8.9,
    duration: '2h 19m',
    maturity: 'PG-13',
    genres: ['Action', 'Adventure', 'Sci-Fi'],
    creator: 'Tomas Herrera',
    cast: ['Diego Alvarez', 'Priya Nair', 'Liam Brooks'],
    language: 'English',
    status: 'Released',
    featured: false,
    image: null,
    palette: ['#23120b', '#ea580c', '#fbbf24'],
    motif: 'canyon',
    synopsis:
      'A reluctant convoy navigator boards the last armored freight train crossing the glass deserts, tasked with protecting a medicine crate hunted by rival sky-raiders.'
  },
  {
    id: 'velvet-nocturne',
    title: 'Velvet Nocturne',
    tagline: 'Every note played after midnight hides an alibi.',
    type: 'movie',
    year: 2024,
    rating: 8.7,
    duration: '2h 04m',
    maturity: 'R',
    genres: ['Thriller', 'Mystery'],
    creator: 'Arthur Bellamy',
    cast: ['Claire Laurent', 'Victor Hale', 'Sonia Patel'],
    language: 'English',
    status: 'Released',
    featured: false,
    image: null,
    palette: ['#180b18', '#be123c', '#f59e0b'],
    motif: 'noir',
    synopsis:
      'When a renowned jazz trumpeter disappears mid-solo during a blackout, a night-shift audio archivist pieces together the crime from the club’s reel-to-reel recordings.'
  },
  {
    id: 'salt-and-ash',
    title: 'Salt & Ash',
    tagline: 'Storms fade. Secrets surface.',
    type: 'movie',
    year: 2025,
    rating: 8.5,
    duration: '2h 11m',
    maturity: 'R',
    genres: ['Drama', 'Thriller'],
    creator: 'Freya Lindholm',
    cast: ['Jonas Berg', 'Maya Holm', 'Gavin Shaw'],
    language: 'English',
    status: 'Released',
    featured: false,
    image: null,
    palette: ['#0f171c', '#475569', '#f97316'],
    motif: 'waves',
    synopsis:
      'After an emergency flare lights up a volcanic coastline, two estranged brothers are forced to shelter overnight in a weather station holding their father’s final logbook.'
  },
  {
    id: 'letters-amber-coast',
    title: 'Letters from Amber Coast',
    tagline: 'One summer was never meant to fit inside an envelope.',
    type: 'movie',
    year: 2023,
    rating: 8.4,
    duration: '1h 52m',
    maturity: 'PG-13',
    genres: ['Romance', 'Drama'],
    creator: 'Sofia Conti',
    cast: ['Marco Bellini', 'Hannah Grey', 'Leo Martin'],
    language: 'Italian / English',
    status: 'Released',
    featured: false,
    image: null,
    palette: ['#24140e', '#e11d48', '#fcd34d'],
    motif: 'sun',
    synopsis:
      'A book illustrator renting a cliffside villa discovers a bundle of postcards from 1994—and sets off along the Mediterranean coast to return the final undelivered note.'
  },
  {
    id: 'sunday-corner-kiosk',
    title: 'Sunday at the Corner Kiosk',
    tagline: 'Small towns, loud neighbors, unforgettable mornings.',
    type: 'movie',
    year: 2024,
    rating: 8.1,
    duration: '1h 44m',
    maturity: 'PG',
    genres: ['Comedy', 'Drama'],
    creator: 'Samira Khan',
    cast: ['Omar Farooq', 'Tessa Bloom', 'Ben Carter'],
    language: 'English',
    status: 'Released',
    featured: false,
    image: null,
    palette: ['#13201b', '#f59e0b', '#34d399'],
    motif: 'kiosk',
    synopsis:
      'To save his grandfather’s beloved street-corner newsstand from redevelopment, an anxious baker rallies an eccentric cast of dawn regulars for a wildly chaotic block festival.'
  },

  // -------------------- SERIES --------------------
  {
    id: 'obsidian-harbor',
    title: 'Obsidian Harbor',
    tagline: 'The tide always brings back what the town buried.',
    type: 'series',
    year: 2025,
    rating: 9.2,
    duration: '2 Seasons · 16 Eps',
    maturity: 'TV-MA',
    genres: ['Mystery', 'Thriller', 'Drama'],
    creator: 'Henrik Lind',
    cast: ['Astrid Nyman', 'Owen Mercer', 'Klara Voss'],
    language: 'English',
    status: 'Ongoing',
    featured: true,
    image: 'assets/hero-harbor.jpg',
    palette: ['#0a1622', '#0284c7', '#f59e0b'],
    motif: 'lighthouse',
    synopsis:
      'When an unmanned trawler drifts into a foggy northern harbor carrying only a working lighthouse lens, a detective returning home realizes the town’s silence is deliberate.'
  },
  {
    id: 'zero-signal',
    title: 'Zero Signal',
    tagline: 'Trust the static. Question the silence.',
    type: 'series',
    year: 2026,
    rating: 9.0,
    duration: '1 Season · 10 Eps',
    maturity: 'TV-MA',
    genres: ['Sci-Fi', 'Action', 'Thriller'],
    creator: 'Devon Park',
    cast: ['Zoe Mercer', 'Tariq Ali', 'Grace Lin'],
    language: 'English',
    status: 'Ongoing',
    featured: false,
    image: null,
    palette: ['#07131a', '#10b981', '#38bdf8'],
    motif: 'signal',
    synopsis:
      'After satellites across the globe blink dark for exactly ninety seconds, a patchwork response crew hunts the rogue frequency broadcasting coordinates from beneath the Arctic ice.'
  },
  {
    id: 'crown-of-cinders',
    title: 'Crown of Cinders',
    tagline: 'Empires burn slowly, then all at once.',
    type: 'series',
    year: 2025,
    rating: 8.9,
    duration: '2 Seasons · 20 Eps',
    maturity: 'TV-MA',
    genres: ['Fantasy', 'Action', 'Drama'],
    creator: 'Rowan Pierce',
    cast: ['Evelyn Cross', 'Caleb Grant', 'Noor Hassan'],
    language: 'English',
    status: 'Ongoing',
    featured: false,
    image: null,
    palette: ['#1d0f0c', '#b91c1c', '#fb923c'],
    motif: 'crown',
    synopsis:
      'In a kingdom powered by dormant volcano glass, three exiled heirs forge an uneasy truce to stop a royal chancellor from igniting the forge beneath the capital.'
  },
  {
    id: 'the-cold-archive',
    title: 'The Cold Archive',
    tagline: 'Every unsolved file has a patient shadow.',
    type: 'series',
    year: 2022,
    rating: 8.5,
    duration: '4 Seasons · 32 Eps',
    maturity: 'TV-14',
    genres: ['Mystery', 'Drama'],
    creator: 'Rachel Monroe',
    cast: ['Isaac Sterling', 'Nina Brooks', 'Theo Ruiz'],
    language: 'English',
    status: 'Completed',
    featured: false,
    image: null,
    palette: ['#0f131f', '#6366f1', '#cbd5e1'],
    motif: 'archive',
    synopsis:
      'Deep in a subterranean library basement, a sharp-eyed restorer and a burned-out journalist reopen forgotten microfiche cases that quietly shaped modern politics.'
  },
  {
    id: 'late-shift-boulevard',
    title: 'Late Shift, Boulevard 9',
    tagline: 'City lights, burnt espresso, great company.',
    type: 'series',
    year: 2024,
    rating: 8.3,
    duration: '2 Seasons · 18 Eps',
    maturity: 'TV-14',
    genres: ['Comedy', 'Romance'],
    creator: 'Camille Moreau',
    cast: ['Lucas Petit', 'Aria Das', 'Chloe Kim'],
    language: 'English / French',
    status: 'Ongoing',
    featured: false,
    image: null,
    palette: ['#1e1526', '#ec4899', '#fbbf24'],
    motif: 'city',
    synopsis:
      'A charming ensemble comedy following the night crew of a 24-hour rooftop bakery as they juggle chaotic dinner rushes, terrible dates, and big dreams.'
  },
  {
    id: 'hollow-orchard',
    title: 'Hollow Orchard',
    tagline: 'The apples bloom only after midnight.',
    type: 'series',
    year: 2023,
    rating: 7.9,
    duration: '2 Seasons · 14 Eps',
    maturity: 'TV-MA',
    genres: ['Horror', 'Mystery', 'Drama'],
    creator: 'Gideon Marsh',
    cast: ['Iris Vance', 'Noah Gallagher', 'Ruth Chen'],
    language: 'English',
    status: 'Completed',
    featured: false,
    image: null,
    palette: ['#0e1a14', '#16a34a', '#a3e635'],
    motif: 'trees',
    synopsis:
      'Inheriting a remote hillside orchard turns eerie when a botanist discovers the trees grow around buried brass bells—and someone still rings them before fog rolls in.'
  }
];

/* Minimalist Mondo-style SVG poster artwork generator */
function buildPosterSVG(item) {
  const [bg, primary, accent] = item.palette || ['#0f172a', '#f5a623', '#38bdf8'];
  const uid = item.id.replace(/[^a-z0-9]/gi, '');

  const motifs = {
    planet: `
      <circle cx="240" cy="148" r="76" fill="url(#glow-${uid})" opacity="0.95"/>
      <ellipse cx="240" cy="152" rx="145" ry="28" fill="none" stroke="${accent}" stroke-width="4" opacity="0.72" transform="rotate(-14 240 152)"/>
      <ellipse cx="240" cy="152" rx="115" ry="18" fill="none" stroke="${primary}" stroke-width="2" opacity="0.5" transform="rotate(-14 240 152)"/>
      <circle cx="110" cy="70" r="2" fill="#fff" opacity="0.7"/>
      <circle cx="380" cy="60" r="2.2" fill="#fff" opacity="0.6"/>
      <circle cx="70" cy="210" r="1.5" fill="#fff" opacity="0.5"/>
      <circle cx="420" cy="230" r="1.8" fill="#fff" opacity="0.55"/>
    `,
    lighthouse: `
      <polygon points="245,98 480,32 480,175" fill="${accent}" opacity="0.22"/>
      <path d="M0 245 Q120 218 240 242 T480 232 L480 300 L0 300 Z" fill="#060c14" opacity="0.92"/>
      <path d="M0 265 Q140 248 260 268 T480 258 L480 300 L0 300 Z" fill="${primary}" opacity="0.22"/>
      <rect x="228" y="96" width="26" height="142" fill="#0d1320"/>
      <polygon points="222,96 241,72 260,96" fill="#090d16"/>
      <circle cx="241" cy="100" r="11" fill="${accent}"/>
    `,
    lanterns: `
      <circle cx="240" cy="115" r="95" fill="${accent}" opacity="0.16"/>
      <rect x="145" y="130" width="22" height="30" rx="6" fill="${accent}" opacity="0.9"/>
      <rect x="215" y="88" width="28" height="38" rx="8" fill="${accent}" opacity="0.95"/>
      <rect x="305" y="120" width="20" height="28" rx="6" fill="${primary}" opacity="0.88"/>
      <rect x="262" y="168" width="16" height="22" rx="5" fill="${accent}" opacity="0.72"/>
      <rect x="108" y="176" width="14" height="20" rx="4" fill="${primary}" opacity="0.65"/>
      <path d="M0 242 Q120 198 240 228 T480 210 L480 300 L0 300 Z" fill="#070a14" opacity="0.9"/>
    `,
    neon: `
      <rect x="85" y="30" width="54" height="220" fill="#060b12" opacity="0.9"/>
      <rect x="340" y="18" width="70" height="235" fill="#060b12" opacity="0.9"/>
      <line x1="150" y1="60" x2="150" y2="260" stroke="${primary}" stroke-width="3" opacity="0.75"/>
      <line x1="322" y1="45" x2="322" y2="265" stroke="${accent}" stroke-width="3" opacity="0.75"/>
      <circle cx="240" cy="175" r="48" fill="${primary}" opacity="0.22"/>
      <path d="M210 175 Q240 132 270 175 Z" fill="#0c1220" stroke="${primary}" stroke-width="2"/>
      <line x1="240" y1="175" x2="240" y2="235" stroke="${accent}" stroke-width="2"/>
    `,
    canyon: `
      <circle cx="240" cy="138" r="78" fill="${accent}" opacity="0.28"/>
      <polygon points="0,240 130,118 220,240" fill="#130905"/>
      <polygon points="260,240 375,102 480,240" fill="#130905"/>
      <rect x="0" y="220" width="480" height="80" fill="#090604"/>
      <line x1="60" y1="226" x2="420" y2="226" stroke="${primary}" stroke-width="4"/>
      <rect x="175" y="206" width="130" height="18" rx="4" fill="${accent}" opacity="0.9"/>
    `,
    noir: `
      <circle cx="240" cy="135" r="88" fill="${primary}" opacity="0.28"/>
      <line x1="120" y1="0" x2="120" y2="300" stroke="${accent}" stroke-width="1" opacity="0.18"/>
      <line x1="360" y1="0" x2="360" y2="300" stroke="${accent}" stroke-width="1" opacity="0.18"/>
      <ellipse cx="240" cy="145" rx="64" ry="11" fill="#080408"/>
      <path d="M205 142 Q240 94 275 142 Z" fill="#080408"/>
      <path d="M180 265 Q240 175 300 265 Z" fill="#080408"/>
      <circle cx="240" cy="240" r="32" fill="${accent}" opacity="0.18"/>
    `,
    waves: `
      <circle cx="330" cy="96" r="14" fill="${accent}"/>
      <path d="M0 198 Q95 162 195 198 T395 194 T480 198 L480 300 L0 300 Z" fill="#18222c" opacity="0.88"/>
      <path d="M0 228 Q120 198 240 228 T480 220 L480 300 L0 300 Z" fill="#0d141c"/>
      <path d="M0 256 Q120 236 240 258 T480 248 L480 300 L0 300 Z" fill="#070a0f"/>
      <line x1="330" y1="112" x2="330" y2="185" stroke="${accent}" stroke-width="2" opacity="0.45" stroke-dasharray="4 6"/>
    `,
    sun: `
      <circle cx="240" cy="150" r="82" fill="url(#glow-${uid})"/>
      <path d="M0 222 Q125 196 250 220 T480 205 L480 300 L0 300 Z" fill="#160c0b" opacity="0.9"/>
      <path d="M0 248 Q160 236 320 252 T480 240 L480 300 L0 300 Z" fill="${accent}" opacity="0.22"/>
    `,
    kiosk: `
      <circle cx="240" cy="165" r="95" fill="${primary}" opacity="0.2"/>
      <rect x="148" y="110" width="184" height="122" rx="10" fill="#0d1612" stroke="${primary}" stroke-width="3"/>
      <rect x="164" y="128" width="152" height="58" rx="6" fill="${primary}" opacity="0.85"/>
      <polygon points="134,112 240,78 346,112" fill="${accent}"/>
      <rect x="0" y="232" width="480" height="68" fill="#070d0a"/>
    `,
    train: `
      <circle cx="240" cy="108" r="68" fill="${accent}" opacity="0.24"/>
      <line x1="0" y1="226" x2="480" y2="226" stroke="${primary}" stroke-width="3" opacity="0.7"/>
      <rect x="75" y="158" width="330" height="62" rx="12" fill="#090e1d" stroke="${primary}" stroke-width="2"/>
      <rect x="102" y="174" width="44" height="24" rx="4" fill="${accent}" opacity="0.92"/>
      <rect x="162" y="174" width="44" height="24" rx="4" fill="${accent}" opacity="0.82"/>
      <rect x="222" y="174" width="44" height="24" rx="4" fill="${accent}" opacity="0.92"/>
      <rect x="282" y="174" width="44" height="24" rx="4" fill="${accent}" opacity="0.65"/>
      <rect x="342" y="174" width="38" height="24" rx="4" fill="${accent}" opacity="0.85"/>
    `,
    blade: `
      <circle cx="240" cy="150" r="88" fill="${primary}" opacity="0.28"/>
      <polygon points="236,36 244,36 254,230 240,256 226,230" fill="${accent}"/>
      <rect x="206" y="190" width="68" height="8" rx="4" fill="#12090c"/>
      <line x1="90" y1="245" x2="390" y2="75" stroke="#fff" stroke-width="1.5" opacity="0.35"/>
    `,
    cafe: `
      <circle cx="240" cy="150" r="88" fill="${primary}" opacity="0.2"/>
      <ellipse cx="240" cy="196" rx="74" ry="18" fill="${accent}" opacity="0.45"/>
      <path d="M196 144 H284 V182 A32 32 0 0 1 252 214 H228 A32 32 0 0 1 196 182 Z" fill="#0d1e18" stroke="${accent}" stroke-width="3"/>
      <path d="M222 126 Q216 108 228 96" fill="none" stroke="${accent}" stroke-width="3" stroke-linecap="round" opacity="0.8"/>
      <path d="M254 126 Q248 108 260 96" fill="none" stroke="${accent}" stroke-width="3" stroke-linecap="round" opacity="0.8"/>
    `,
    moon: `
      <circle cx="240" cy="128" r="68" fill="${accent}" opacity="0.9"/>
      <circle cx="268" cy="112" r="62" fill="${bg}"/>
      <polygon points="0,250 110,175 180,250" fill="#070b14"/>
      <polygon points="285,250 375,162 480,250" fill="#070b14"/>
      <circle cx="150" cy="180" r="4" fill="#fff" opacity="0.75"/>
      <circle cx="320" cy="145" r="3" fill="#fff" opacity="0.65"/>
    `,
    signal: `
      <circle cx="240" cy="150" r="34" fill="none" stroke="${primary}" stroke-width="3" opacity="0.9"/>
      <circle cx="240" cy="150" r="66" fill="none" stroke="${primary}" stroke-width="2.5" opacity="0.58"/>
      <circle cx="240" cy="150" r="98" fill="none" stroke="${accent}" stroke-width="2" opacity="0.34"/>
      <circle cx="240" cy="150" r="10" fill="${accent}"/>
      <line x1="240" y1="150" x2="240" y2="275" stroke="${accent}" stroke-width="3" opacity="0.8"/>
    `,
    crown: `
      <circle cx="240" cy="142" r="88" fill="${primary}" opacity="0.3"/>
      <polygon points="154,195 168,112 208,158 240,94 272,158 312,112 326,195" fill="${accent}" opacity="0.92"/>
      <rect x="150" y="196" width="180" height="16" rx="4" fill="${primary}"/>
    `,
    archive: `
      <rect x="115" y="64" width="250" height="172" rx="10" fill="#0a0e1a" stroke="${primary}" stroke-width="2.5"/>
      <rect x="136" y="88" width="90" height="12" rx="4" fill="${primary}" opacity="0.8"/>
      <rect x="136" y="114" width="208" height="8" rx="4" fill="${accent}" opacity="0.35"/>
      <rect x="136" y="136" width="176" height="8" rx="4" fill="${accent}" opacity="0.3"/>
      <rect x="136" y="158" width="192" height="8" rx="4" fill="${accent}" opacity="0.25"/>
      <circle cx="322" cy="196" r="18" fill="none" stroke="${primary}" stroke-width="3"/>
    `,
    city: `
      <circle cx="240" cy="118" r="72" fill="${primary}" opacity="0.28"/>
      <rect x="64" y="142" width="58" height="158" fill="#0e0a16"/>
      <rect x="132" y="96" width="70" height="204" fill="#130d1d"/>
      <rect x="212" y="124" width="66" height="176" fill="#0d0914"/>
      <rect x="290" y="82" width="72" height="218" fill="#140e1f"/>
      <rect x="372" y="154" width="54" height="146" fill="#0e0a16"/>
      <circle cx="166" cy="126" r="4" fill="${accent}"/>
      <circle cx="324" cy="118" r="4" fill="${accent}"/>
      <circle cx="242" cy="158" r="4" fill="${primary}"/>
    `,
    trees: `
      <circle cx="240" cy="118" r="72" fill="${accent}" opacity="0.22"/>
      <polygon points="88,248 128,118 168,248" fill="#08120c"/>
      <polygon points="184,248 240,86 296,248" fill="#060e09"/>
      <polygon points="306,248 352,126 398,248" fill="#08120c"/>
      <rect x="0" y="242" width="480" height="58" fill="#050a07"/>
    `
  };

  return `
    <svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${item.title} artwork">
      <defs>
        <linearGradient id="bg-${uid}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bg}"/>
          <stop offset="100%" stop-color="#07090f"/>
        </linearGradient>
        <radialGradient id="glow-${uid}" cx="50%" cy="46%" r="54%">
          <stop offset="0%" stop-color="${accent}"/>
          <stop offset="65%" stop-color="${primary}" stop-opacity="0.65"/>
          <stop offset="100%" stop-color="${bg}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="480" height="300" fill="url(#bg-${uid})"/>
      <rect width="480" height="300" fill="url(#glow-${uid})" opacity="0.32"/>
      ${motifs[item.motif] || motifs.planet}
      <rect width="480" height="300" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="2"/>
    </svg>
  `;
}

/* Helper to render card artwork: real image if available, else bespoke SVG */
function renderArtworkHTML(item) {
  if (item.image) {
    return `<img src="${item.image}" alt="${item.title}" loading="lazy" />`;
  }
  return buildPosterSVG(item);
}
