const API_KEY = import.meta.env.VITE_RAWG_API_KEY;
if (!API_KEY) {
  console.error("❌ VITE_RAWG_API_KEY belum diset! Buat file .env dan isi dengan API key dari https://rawg.io/apidocs");
}
const BASE_URL = "https://api.rawg.io/api";

export const CATEGORIES = [
  { label: "Semua",      slug: "",                       icon: "🎮", color: "#a855f7" },
  { label: "Action",     slug: "action",                 icon: "⚔️",  color: "#6c1fad" },
  { label: "RPG",        slug: "role-playing-games-rpg", icon: "🧙", color: "#7c3aed" },
  { label: "Puzzle",     slug: "puzzle",                 icon: "🧩", color: "#e65100" },
  { label: "Arcade",     slug: "arcade",                 icon: "🕹️",  color: "#ad1457" },
  { label: "Platformer", slug: "platformer",             icon: "🏃", color: "#ff6f00" },
  { label: "Strategy",   slug: "strategy",               icon: "♟️",  color: "#2e7d32" },
  { label: "Adventure",  slug: "adventure",              icon: "🗺️",  color: "#0288d1" },
  { label: "Casual",     slug: "casual",                 icon: "😄", color: "#c62828" },
  { label: "Racing",     slug: "racing",                 icon: "🏎️",  color: "#0097a7" },
  { label: "Sports",     slug: "sports",                 icon: "⚽", color: "#1565c0" },
];

export const RECOMMENDED = {
  "":                       ["minecraft","shadow-fight-2","subway-surfers","temple-run-2","angry-birds-2","fruit-ninja"],
  action:                   ["shadow-fight-2","mortal-kombat","brawlhalla","injustice-2","dead-cells","doom-2016"],
  "role-playing-games-rpg": ["genshin-impact","stardew-valley","pokemon-go","raid-shadow-legends","elder-scrolls-blades"],
  puzzle:                   ["block-blast-puzzle-master","candy-crush-saga","monument-valley","threes","cut-the-rope-3"],
  arcade:                   ["fruit-ninja","pacman-256","space-invaders","galaga-wars","crossy-road"],
  platformer:               ["super-bear-adventure","temple-run-2","sonic-dash","jetpack-joyride","super-mario-run"],
  strategy:                 ["plants-vs-zombies-2","clash-of-clans","boom-beach","castle-clash","age-of-empires-castle-siege"],
  adventure:                ["minecraft","terraria","alto-s-adventure","limbo","badland"],
  casual:                   ["angry-birds-2","candy-crush-soda-saga","homescapes","gardenscapes","cooking-craze"],
  racing:                   ["asphalt-9-legends","hill-climb-racing-2","beach-buggy-racing-2","road-rush-cars","mini-motor-racing"],
  sports:                   ["fifa-mobile-soccer","nba-2k-mobile-basketball","golf-clash","mini-golf-king","head-ball-2"],
};

export const fetchGameBySlug = async (slug) => {
  const res = await fetch(`${BASE_URL}/games/${slug}?key=${API_KEY}`);
  if (!res.ok) throw new Error(`Gagal mengambil data: ${slug}`);
  return res.json();
};

export const searchGames = async (query = "", genre = "", page = 1, pageSize = 12) => {
  const params = new URLSearchParams({ key: API_KEY, page, page_size: pageSize });
  if (query.trim()) { params.set("search", query.trim()); params.set("search_precise", true); }
  if (genre)        params.set("genres", genre);

  const res = await fetch(`${BASE_URL}/games?${params}`);
  if (!res.ok) throw new Error("Gagal mengambil data game.");
  const data = await res.json();
  return {
    results: (data.results || []).map(normalizeGame).filter(Boolean),
    count:   data.count || 0,
    hasNext: !!data.next,
  };
};

export const fetchRecommended = async (genre = "") => {
  const slugs = RECOMMENDED[genre] || RECOMMENDED[""];
  const results = await Promise.allSettled(slugs.map(fetchGameBySlug));
  return results
    .filter((r) => r.status === "fulfilled" && r.value)
    .map((r) => normalizeGame(r.value))
    .filter(Boolean);
};

export const fetchGameScreenshots = async (gameId) => {
  const res = await fetch(`${BASE_URL}/games/${gameId}/screenshots?key=${API_KEY}`);
  if (!res.ok) return [];
  const data = await res.json();
  return data.results || [];
};

export const normalizeGame = (raw) => {
  // Guard: skip completely broken entries
  if (!raw || !raw.id) return null;

  const genreColorMap = {
    action: "#6c1fad", "role-playing-games-rpg": "#7c3aed", puzzle: "#e65100",
    arcade: "#ad1457", platformer: "#ff6f00", strategy: "#2e7d32",
    adventure: "#0288d1", casual: "#c62828", racing: "#0097a7", sports: "#1565c0",
  };
  const firstGenre = raw.genres?.[0]?.slug || "action";
  const color      = genreColorMap[firstGenre] || "#6c1fad";

  const platforms     = raw.platforms?.map((p) => p.platform?.slug).filter(Boolean) || [];
  const hasAndroid    = platforms.includes("android");
  const hasIos        = platforms.includes("ios");
  const hasPC         = platforms.some((p) => ["pc","playstation4","playstation5","xbox-one","xbox-series-x"].includes(p));
  const platformLabel =
    hasAndroid && hasIos ? "Android / iOS"
    : hasAndroid ? "Android"
    : hasIos     ? "iOS"
    : hasPC      ? "PC / Console"
    : "Multi-platform";

  // Safe name fallback
  const name = raw.name || raw.slug || "Unknown Game";

  return {
    id:          String(raw.id),
    slug:        raw.slug || String(raw.id),
    name,
    category:    raw.genres?.[0]?.name || "Game",
    rating:      raw.rating  || 0,
    ratingCount: raw.ratings_count || 0,
    platform:    platformLabel,
    image:       raw.background_image || "",
    color,
    description: raw.description_raw || raw.description || "Deskripsi tidak tersedia.",
    features: [
      raw.genres?.[0]?.name,
      raw.tags?.find((t) => t.language === "eng")?.name,
      `${raw.playtime || "?"} jam rata-rata`,
      "Offline Mode",
    ].filter(Boolean).slice(0, 4),
    metacritic: raw.metacritic,
    website:    raw.website,
    released:   raw.released,
  };
};
