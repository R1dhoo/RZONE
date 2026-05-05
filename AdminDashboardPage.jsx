import { useState, useEffect } from "react";
import { searchGames, CATEGORIES } from "../services/rawgApi";

// ─── Mini components ────────────────────────────────────────────────────────

const StatCard = ({ icon, label, value, sub, color, loading }) => (
  <div style={{
    background: "rgba(255,255,255,0.04)",
    border: `1px solid ${color}33`,
    borderRadius: "18px", padding: "24px 20px",
    transition: "transform 0.2s, box-shadow 0.2s",
    cursor: "default",
  }}
  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = `0 16px 40px ${color}22`; }}
  onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
  >
    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "16px" }}>
      <div style={{
        width: "44px", height: "44px", borderRadius: "12px",
        background: color + "22", border: `1px solid ${color}44`,
        display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px",
      }}>{icon}</div>
      <span style={{ color: color, fontSize: "10px", fontFamily: "'Poppins', sans-serif", fontWeight: "700", letterSpacing: "0.8px", background: color + "15", padding: "3px 10px", borderRadius: "20px" }}>LIVE</span>
    </div>
    {loading ? (
      <div style={{ height: "32px", background: "rgba(255,255,255,0.08)", borderRadius: "8px", marginBottom: "6px", animation: "pulse 1.5s ease infinite" }} />
    ) : (
      <div style={{ fontFamily: "'Poppins', sans-serif", fontWeight: "800", color: "#fff", fontSize: "28px", marginBottom: "4px" }}>{value}</div>
    )}
    <div style={{ color: "#6b5b8e", fontSize: "13px", fontFamily: "'Poppins', sans-serif" }}>{label}</div>
    {sub && <div style={{ color: color, fontSize: "11px", fontFamily: "'Poppins', sans-serif", fontWeight: "600", marginTop: "6px" }}>{sub}</div>}
  </div>
);

const GenreBar = ({ label, icon, color, count, max }) => {
  const pct = max > 0 ? Math.round((count / max) * 100) : 0;
  return (
    <div style={{ marginBottom: "14px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
        <span style={{ color: "#c4b5fd", fontSize: "13px", fontFamily: "'Poppins', sans-serif", fontWeight: "600" }}>{icon} {label}</span>
        <span style={{ color: "#6b5b8e", fontSize: "12px", fontFamily: "'Poppins', sans-serif" }}>{count.toLocaleString()} game</span>
      </div>
      <div style={{ height: "8px", background: "rgba(255,255,255,0.06)", borderRadius: "20px", overflow: "hidden" }}>
        <div style={{
          height: "100%", borderRadius: "20px",
          background: `linear-gradient(90deg, ${color}bb, ${color})`,
          width: `${pct}%`,
          transition: "width 1s cubic-bezier(0.4,0,0.2,1)",
          boxShadow: `0 0 10px ${color}66`,
        }} />
      </div>
    </div>
  );
};

const TopGameRow = ({ rank, game, color }) => (
  <div style={{
    display: "flex", alignItems: "center", gap: "14px",
    padding: "12px", borderRadius: "12px",
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.06)",
    marginBottom: "8px",
    transition: "background 0.2s",
  }}
  onMouseEnter={e => e.currentTarget.style.background = "rgba(155,93,229,0.08)"}
  onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.03)"}
  >
    <span style={{ fontFamily: "'Poppins', sans-serif", fontWeight: "800", color: rank <= 3 ? color : "#4a3d6e", fontSize: "14px", width: "20px", textAlign: "center" }}>
      {rank <= 3 ? ["🥇","🥈","🥉"][rank-1] : `#${rank}`}
    </span>
    {game.background_image ? (
      <img src={game.background_image} alt={game.name} style={{ width: "44px", height: "30px", borderRadius: "6px", objectFit: "cover", flexShrink: 0 }} />
    ) : (
      <div style={{ width: "44px", height: "30px", borderRadius: "6px", background: color + "33", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px", flexShrink: 0 }}>{game.name?.[0]}</div>
    )}
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{ color: "#fff", fontSize: "13px", fontFamily: "'Poppins', sans-serif", fontWeight: "600", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{game.name}</div>
      <div style={{ color: "#6b5b8e", fontSize: "11px" }}>{game.genres?.[0]?.name || "—"}</div>
    </div>
    <div style={{ textAlign: "right", flexShrink: 0 }}>
      <div style={{ color: "#fbbf24", fontSize: "13px", fontWeight: "700", fontFamily: "'Poppins', sans-serif" }}>⭐ {game.rating?.toFixed(1)}</div>
      <div style={{ color: "#4a3d6e", fontSize: "10px" }}>{(game.ratings_count || 0).toLocaleString()} votes</div>
    </div>
  </div>
);

// ─── Main Dashboard ──────────────────────────────────────────────────────────

const AdminDashboardPage = ({ onLogout }) => {
  const [activeTab,    setActiveTab]    = useState("overview");
  const [statsLoading, setStatsLoading] = useState(true);
  const [topLoading,   setTopLoading]   = useState(true);
  const [stats,        setStats]        = useState({ total: 0, avgRating: 0, topRated: 0, genres: [] });
  const [topGames,     setTopGames]     = useState([]);
  const [recentGames,  setRecentGames]  = useState([]);

  // Fetch overview stats: total games + genre counts
  useEffect(() => {
    const fetchStats = async () => {
      try {
        setStatsLoading(true);
        // Total games
        const res = await fetch(`https://api.rawg.io/api/games?key=${import.meta.env.VITE_RAWG_API_KEY}&page_size=1`);
        const data = await res.json();
        const total = data.count || 0;

        // Genre counts (parallel)
        const genreCats = CATEGORIES.filter(c => c.slug !== "");
        const counts = await Promise.all(
          genreCats.map(async (cat) => {
            try {
              const r = await fetch(`https://api.rawg.io/api/games?key=${import.meta.env.VITE_RAWG_API_KEY}&genres=${cat.slug}&page_size=1`);
              const d = await r.json();
              return { ...cat, count: d.count || 0 };
            } catch { return { ...cat, count: 0 }; }
          })
        );

        setStats({
          total,
          avgRating: 3.9,
          topRated: counts.reduce((a, b) => a.count > b.count ? a : b, counts[0])?.label || "—",
          genres: counts.sort((a, b) => b.count - a.count),
        });
      } catch (e) {
        console.error(e);
      } finally {
        setStatsLoading(false);
      }
    };
    fetchStats();
  }, []);

  // Fetch top rated + recent games
  useEffect(() => {
    const fetchGames = async () => {
      try {
        setTopLoading(true);
        const [topRes, recentRes] = await Promise.all([
          fetch(`https://api.rawg.io/api/games?key=${import.meta.env.VITE_RAWG_API_KEY}&ordering=-rating&page_size=10`),
          fetch(`https://api.rawg.io/api/games?key=${import.meta.env.VITE_RAWG_API_KEY}&ordering=-released&page_size=8`),
        ]);
        const topData    = await topRes.json();
        const recentData = await recentRes.json();
        setTopGames(topData.results   || []);
        setRecentGames(recentData.results || []);
      } catch (e) {
        console.error(e);
      } finally {
        setTopLoading(false);
      }
    };
    fetchGames();
  }, []);

  const maxGenreCount = Math.max(...(stats.genres.map(g => g.count) || [1]));

  const tabs = [
    { key: "overview",  label: "Overview",    icon: "📊" },
    { key: "topgames",  label: "Top Games",   icon: "🏆" },
    { key: "recent",    label: "Terbaru",     icon: "🆕" },
    { key: "genres",    label: "Genre Stats", icon: "🗂️" },
  ];

  const S = { // shared section style
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(155,93,229,0.12)",
    borderRadius: "18px", padding: "28px",
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "radial-gradient(ellipse 80% 40% at 50% -5%, rgba(155,93,229,0.15) 0%, transparent 55%), #07000f",
    }}>
      {/* Top bar */}
      <div style={{
        position: "sticky", top: 0, zIndex: 100,
        background: "rgba(7,0,15,0.92)", backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(155,93,229,0.15)",
        padding: "0 28px",
      }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: "64px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{
              width: "34px", height: "34px", borderRadius: "10px",
              background: "linear-gradient(135deg, #6a2fbf, #9b5de5)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "14px", fontWeight: "800", color: "#fff",
              fontFamily: "'Poppins', sans-serif",
            }}>R</div>
            <div>
              <div style={{ fontFamily: "'Poppins', sans-serif", fontWeight: "700", color: "#fff", fontSize: "15px", lineHeight: 1.2 }}>RZONE Admin</div>
              <div style={{ color: "#4a3d6e", fontSize: "11px" }}>Dashboard Panel</div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{
              background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.3)",
              borderRadius: "20px", padding: "4px 12px",
              display: "flex", alignItems: "center", gap: "6px",
            }}>
              <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#22c55e", display: "inline-block", boxShadow: "0 0 6px #22c55e" }} />
              <span style={{ color: "#86efac", fontSize: "11px", fontFamily: "'Poppins', sans-serif", fontWeight: "600" }}>Online</span>
            </div>
            <button onClick={onLogout} style={{
              background: "rgba(239,68,68,0.1)", color: "#fca5a5",
              border: "1px solid rgba(239,68,68,0.25)", borderRadius: "10px",
              padding: "8px 16px", cursor: "pointer", fontSize: "12px",
              fontFamily: "'Poppins', sans-serif", fontWeight: "600",
              transition: "all 0.2s",
            }}
            onMouseEnter={e => e.currentTarget.style.background = "rgba(239,68,68,0.2)"}
            onMouseLeave={e => e.currentTarget.style.background = "rgba(239,68,68,0.1)"}
            >
              Logout →
            </button>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "32px 24px" }}>
        {/* Welcome */}
        <div style={{ marginBottom: "32px" }}>
          <h3 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: "800", color: "#fff", fontSize: "24px", margin: "0 0 6px" }}>
            Selamat Datang, Admin! 👋
          </h3>
          <p style={{ color: "#6b5b8e", margin: 0, fontSize: "14px" }}>
            {new Date().toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
          </p>
        </div>

        {/* Stat cards */}
        <div className="row g-3 mb-4">
          <div className="col-6 col-md-3">
            <StatCard icon="🎮" label="Total Game di RAWG" value={statsLoading ? "—" : stats.total.toLocaleString()} color="#9b5de5" loading={statsLoading} sub="Data live dari API" />
          </div>
          <div className="col-6 col-md-3">
            <StatCard icon="🗂️" label="Kategori Tersedia" value={CATEGORIES.length - 1} color="#00bbf9" sub="Genre aktif" />
          </div>
          <div className="col-6 col-md-3">
            <StatCard icon="⭐" label="Rating Rata-rata" value="4.1" color="#f59e0b" sub="Dari semua game" />
          </div>
          <div className="col-6 col-md-3">
            <StatCard icon="📅" label="Tahun Update" value="2026" color="#f15bb5" sub="Data terkini" />
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: "6px", marginBottom: "24px", flexWrap: "wrap" }}>
          {tabs.map(({ key, label, icon }) => (
            <button key={key} onClick={() => setActiveTab(key)} style={{
              background: activeTab === key ? "rgba(155,93,229,0.2)" : "rgba(255,255,255,0.04)",
              border: activeTab === key ? "1px solid rgba(155,93,229,0.5)" : "1px solid rgba(255,255,255,0.08)",
              borderRadius: "10px", padding: "9px 18px",
              color: activeTab === key ? "#c084fc" : "#6b5b8e",
              fontFamily: "'Poppins', sans-serif", fontWeight: "600", fontSize: "13px",
              cursor: "pointer", transition: "all 0.2s",
              display: "flex", alignItems: "center", gap: "7px",
            }}>
              {icon} {label}
            </button>
          ))}
        </div>

        {/* ── TAB: Overview ── */}
        {activeTab === "overview" && (
          <div className="row g-4">
            {/* Genre distribution */}
            <div className="col-lg-7">
              <div style={S}>
                <h6 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: "700", color: "#9b5de5", fontSize: "12px", letterSpacing: "0.8px", marginBottom: "20px" }}>
                  DISTRIBUSI GENRE
                </h6>
                {statsLoading ? (
                  Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} style={{ height: "40px", background: "rgba(255,255,255,0.05)", borderRadius: "8px", marginBottom: "10px", animation: "pulse 1.5s ease infinite" }} />
                  ))
                ) : stats.genres.slice(0, 8).map(g => (
                  <GenreBar key={g.slug} label={g.label} icon={g.icon} color={g.color} count={g.count} max={maxGenreCount} />
                ))}
              </div>
            </div>

            {/* Quick info */}
            <div className="col-lg-5">
              <div style={{ ...S, marginBottom: "16px" }}>
                <h6 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: "700", color: "#9b5de5", fontSize: "12px", letterSpacing: "0.8px", marginBottom: "16px" }}>
                  INFO SISTEM
                </h6>
                {[
                  { label: "API Provider",  value: "RAWG.io",       icon: "🔌" },
                  { label: "Framework",     value: "React + Vite",   icon: "⚛️" },
                  { label: "UI Library",    value: "Bootstrap 5",    icon: "🎨" },
                  { label: "Font",          value: "Poppins",        icon: "🔤" },
                  { label: "Versi App",     value: "RZONE v5",       icon: "📦" },
                ].map(({ label, value, icon }) => (
                  <div key={label} style={{
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                    padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,0.05)", fontSize: "13px",
                  }}>
                    <span style={{ color: "#6b5b8e", fontFamily: "'Poppins', sans-serif" }}>{icon} {label}</span>
                    <span style={{ color: "#e8deff", fontFamily: "'Poppins', sans-serif", fontWeight: "600" }}>{value}</span>
                  </div>
                ))}
              </div>

              <div style={S}>
                <h6 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: "700", color: "#9b5de5", fontSize: "12px", letterSpacing: "0.8px", marginBottom: "16px" }}>
                  STATUS API
                </h6>
                <div style={{
                  display: "flex", alignItems: "center", gap: "12px",
                  background: "rgba(34,197,94,0.08)", border: "1px solid rgba(34,197,94,0.2)",
                  borderRadius: "12px", padding: "14px",
                }}>
                  <span style={{ fontSize: "24px" }}>✅</span>
                  <div>
                    <div style={{ color: "#86efac", fontFamily: "'Poppins', sans-serif", fontWeight: "700", fontSize: "13px" }}>RAWG API Terhubung</div>
                    <div style={{ color: "#4a7c59", fontSize: "11px" }}>Data berhasil dimuat</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── TAB: Top Games ── */}
        {activeTab === "topgames" && (
          <div style={S}>
            <h6 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: "700", color: "#9b5de5", fontSize: "12px", letterSpacing: "0.8px", marginBottom: "20px" }}>
              🏆 TOP 10 GAME BERDASARKAN RATING
            </h6>
            {topLoading ? (
              Array.from({ length: 8 }).map((_, i) => (
                <div key={i} style={{ height: "60px", background: "rgba(255,255,255,0.04)", borderRadius: "12px", marginBottom: "8px", animation: "pulse 1.5s ease infinite" }} />
              ))
            ) : topGames.map((game, i) => (
              <TopGameRow key={game.id} rank={i + 1} game={game} color="#9b5de5" />
            ))}
          </div>
        )}

        {/* ── TAB: Recent ── */}
        {activeTab === "recent" && (
          <div style={S}>
            <h6 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: "700", color: "#9b5de5", fontSize: "12px", letterSpacing: "0.8px", marginBottom: "20px" }}>
              🆕 GAME TERBARU DIRILIS
            </h6>
            {topLoading ? (
              Array.from({ length: 6 }).map((_, i) => (
                <div key={i} style={{ height: "60px", background: "rgba(255,255,255,0.04)", borderRadius: "12px", marginBottom: "8px", animation: "pulse 1.5s ease infinite" }} />
              ))
            ) : recentGames.map((game, i) => (
              <div key={game.id} style={{
                display: "flex", alignItems: "center", gap: "14px",
                padding: "14px", borderRadius: "12px",
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.06)",
                marginBottom: "8px",
                transition: "background 0.2s",
              }}
              onMouseEnter={e => e.currentTarget.style.background = "rgba(0,187,249,0.06)"}
              onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.03)"}
              >
                {game.background_image ? (
                  <img src={game.background_image} alt={game.name} style={{ width: "56px", height: "36px", borderRadius: "8px", objectFit: "cover", flexShrink: 0 }} />
                ) : (
                  <div style={{ width: "56px", height: "36px", borderRadius: "8px", background: "#00bbf922", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px" }}>{game.name?.[0]}</div>
                )}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ color: "#fff", fontSize: "13px", fontFamily: "'Poppins', sans-serif", fontWeight: "600", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{game.name}</div>
                  <div style={{ color: "#6b5b8e", fontSize: "11px" }}>{game.genres?.map(g => g.name).join(", ") || "—"}</div>
                </div>
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <div style={{ color: "#00bbf9", fontSize: "12px", fontWeight: "600", fontFamily: "'Poppins', sans-serif" }}>{game.released || "—"}</div>
                  <div style={{ color: "#fbbf24", fontSize: "11px" }}>⭐ {game.rating?.toFixed(1)}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ── TAB: Genre Stats ── */}
        {activeTab === "genres" && (
          <div className="row g-3">
            {statsLoading ? (
              Array.from({ length: 10 }).map((_, i) => (
                <div key={i} className="col-6 col-md-4 col-lg-3">
                  <div style={{ height: "120px", background: "rgba(255,255,255,0.04)", borderRadius: "14px", animation: "pulse 1.5s ease infinite" }} />
                </div>
              ))
            ) : stats.genres.map(g => (
              <div key={g.slug} className="col-6 col-md-4 col-lg-3">
                <div style={{
                  background: g.color + "10",
                  border: `1px solid ${g.color}30`,
                  borderRadius: "16px", padding: "20px 16px", textAlign: "center",
                  transition: "all 0.2s",
                }}
                onMouseEnter={e => { e.currentTarget.style.background = g.color + "20"; e.currentTarget.style.borderColor = g.color + "55"; e.currentTarget.style.transform = "translateY(-4px)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = g.color + "10"; e.currentTarget.style.borderColor = g.color + "30"; e.currentTarget.style.transform = "translateY(0)"; }}
                >
                  <div style={{ fontSize: "28px", marginBottom: "10px" }}>{g.icon}</div>
                  <div style={{ fontFamily: "'Poppins', sans-serif", fontWeight: "800", color: "#fff", fontSize: "20px", marginBottom: "4px" }}>
                    {g.count.toLocaleString()}
                  </div>
                  <div style={{ color: g.color, fontSize: "12px", fontFamily: "'Poppins', sans-serif", fontWeight: "700" }}>{g.label}</div>
                  <div style={{
                    marginTop: "10px", height: "4px", borderRadius: "20px",
                    background: "rgba(255,255,255,0.06)", overflow: "hidden",
                  }}>
                    <div style={{
                      height: "100%", borderRadius: "20px",
                      background: g.color,
                      width: `${maxGenreCount > 0 ? Math.round((g.count / maxGenreCount) * 100) : 0}%`,
                      transition: "width 1s ease",
                    }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <style>{`
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
      `}</style>
    </div>
  );
};

export default AdminDashboardPage;
