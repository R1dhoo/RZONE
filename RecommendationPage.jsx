import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import StarRating from "../components/StarRating";
import LoadingSpinner from "../components/LoadingSpinner";
import editorReviews from "../data/editorReviews.json";
import { fetchGameBySlug, normalizeGame } from "../services/rawgApi";

// ID game yang ada di editorReviews.json
const EDITOR_GAME_IDS = Object.keys(editorReviews);

// Mapping ID → slug RAWG (karena RAWG fetch by slug)
const ID_TO_SLUG = {
  3498:  "grand-theft-auto-v",
  3328:  "the-witcher-3-wild-hunt",
  22509: "minecraft",
  28:    "red-dead-redemption-2",
  4200:  "portal-2",
  41494: "cyberpunk-2077",
  58175: "doom-eternal",
  27789: "hollow-knight",
};

const RecommendationPage = ({ onNavigate, onSelectGame }) => {
  const [games, setGames]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter]   = useState("semua");

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      const results = await Promise.allSettled(
        EDITOR_GAME_IDS.map((id) => {
          const slug = ID_TO_SLUG[id];
          return slug ? fetchGameBySlug(slug) : Promise.reject("no slug");
        })
      );
      const normalized = results
        .map((r, i) => {
          if (r.status !== "fulfilled") return null;
          const game = normalizeGame(r.value);
          if (!game) return null;
          return { ...game, editorData: editorReviews[EDITOR_GAME_IDS[i]] };
        })
        .filter(Boolean);
      setGames(normalized);
      setLoading(false);
    };
    fetchAll();
  }, []);

  const verdictList = ["semua", ...new Set(games.map((g) => g.editorData?.verdict).filter(Boolean))];

  const filtered = filter === "semua"
    ? games
    : games.filter((g) => g.editorData?.verdict === filter);

  return (
    <div style={{ minHeight: "100vh", background: "radial-gradient(ellipse 80% 40% at 50% -5%, rgba(155,93,229,0.15) 0%, transparent 55%), #07000f" }}>
      <Navbar currentPage="rekomendasi" onNavigate={onNavigate} />

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "96px 24px 60px" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <span style={{
            background: "rgba(155,93,229,0.15)", color: "#c084fc",
            border: "1px solid rgba(155,93,229,0.3)", borderRadius: "20px",
            padding: "6px 18px", fontSize: "12px", fontFamily: "'Poppins', sans-serif",
            fontWeight: "700", letterSpacing: "1px", display: "inline-block", marginBottom: "16px",
          }}>
            ✍️ PILIHAN EDITOR
          </span>
          <h1 style={{
            fontFamily: "'Poppins', sans-serif", fontWeight: "800",
            color: "#fff", fontSize: "clamp(28px, 4vw, 42px)",
            marginBottom: "16px", lineHeight: "1.2",
          }}>
            Game yang Saya{" "}
            <span style={{ background: "linear-gradient(135deg, #9b5de5, #c084fc)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Rekomendasikan
            </span>
          </h1>
          <p style={{ color: "#8b7fb0", fontSize: "15px", maxWidth: "540px", margin: "0 auto", lineHeight: "1.7" }}>
            Bukan sekadar list dari API, ini game yang sudah saya coba sendiri dan layak dimainkan.
          </p>
        </div>

        {/* Filter verdict */}
        {!loading && (
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", justifyContent: "center", marginBottom: "36px" }}>
            {verdictList.map((v) => (
              <button key={v} onClick={() => setFilter(v)} style={{
                background: filter === v ? "rgba(155,93,229,0.25)" : "rgba(255,255,255,0.05)",
                border: filter === v ? "1px solid rgba(155,93,229,0.6)" : "1px solid rgba(255,255,255,0.1)",
                color: filter === v ? "#c084fc" : "#8b7fb0",
                borderRadius: "20px", padding: "7px 18px",
                fontSize: "12px", fontFamily: "'Poppins', sans-serif", fontWeight: "700",
                cursor: "pointer", transition: "all 0.2s", textTransform: "capitalize",
              }}>
                {v === "semua" ? "🎮 Semua" : v}
              </button>
            ))}
          </div>
        )}

        {loading && <LoadingSpinner message="Memuat rekomendasi editor..." />}

        {!loading && (
          <div className="row g-4">
            {filtered.map((game, i) => {
              const rev = game.editorData;
              return (
                <div key={game.id} className="col-12 col-md-6 col-lg-4">
                  <div
                    style={{
                      background: "rgba(255,255,255,0.04)",
                      borderRadius: "20px",
                      border: `1px solid ${game.color}33`,
                      overflow: "hidden",
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      cursor: "pointer",
                      transition: "transform 0.25s ease, box-shadow 0.25s ease",
                      animation: "cardFadeUp 0.45s ease both",
                      animationDelay: `${i * 80}ms`,
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.transform = "translateY(-6px)";
                      e.currentTarget.style.boxShadow = `0 20px 50px ${game.color}33`;
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                    onClick={() => onSelectGame(game)}
                  >
                    {/* Cover */}
                    <div style={{ position: "relative", aspectRatio: "16/9", overflow: "hidden", flexShrink: 0 }}>
                      {game.image ? (
                        <img src={game.image} alt={game.name} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                      ) : (
                        <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: game.color + "22", fontSize: "48px" }}>
                          {game.name[0]}
                        </div>
                      )}
                      {/* Verdict badge */}
                      <span style={{
                        position: "absolute", top: "10px", right: "10px",
                        background: rev.verdictColor + "dd",
                        color: "#fff", fontSize: "10px", fontWeight: "800",
                        padding: "4px 12px", borderRadius: "20px",
                        fontFamily: "'Poppins', sans-serif", letterSpacing: "0.5px",
                        backdropFilter: "blur(6px)",
                      }}>
                        {rev.verdict}
                      </span>
                      {/* Recommended badge */}
                      {rev.recommended && (
                        <span style={{
                          position: "absolute", top: "10px", left: "10px",
                          background: "rgba(34,197,94,0.85)",
                          color: "#fff", fontSize: "10px", fontWeight: "800",
                          padding: "4px 10px", borderRadius: "20px",
                          fontFamily: "'Poppins', sans-serif",
                          backdropFilter: "blur(6px)",
                        }}>
                          ✅ Rekomendasi
                        </span>
                      )}
                    </div>

                    {/* Content */}
                    <div style={{ padding: "20px", display: "flex", flexDirection: "column", flex: 1 }}>
                      <h5 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: "800", color: "#fff", fontSize: "16px", marginBottom: "6px" }}>
                        {game.name}
                      </h5>
                      <div style={{ marginBottom: "12px" }}>
                        <StarRating rating={rev.rating} />
                      </div>

                      {/* Summary */}
                      <p style={{
                        color: "#a99dc8", fontSize: "13px", lineHeight: "1.7",
                        fontStyle: "italic", marginBottom: "16px", flex: 1,
                        display: "-webkit-box", WebkitLineClamp: 3,
                        WebkitBoxOrient: "vertical", overflow: "hidden",
                      }}>
                        "{rev.summary}"
                      </p>

                      {/* Playtime + action */}
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "auto" }}>
                        <span style={{ color: "#6b5b8e", fontSize: "12px", fontFamily: "'Poppins', sans-serif" }}>
                          ⏱ {rev.playtime}
                        </span>
                        <button
                          onClick={(e) => { e.stopPropagation(); onSelectGame(game); }}
                          style={{
                            background: `linear-gradient(135deg, ${game.color}cc, ${game.color})`,
                            color: "#fff", border: "none", borderRadius: "10px",
                            padding: "8px 16px", fontSize: "12px", fontWeight: "700",
                            cursor: "pointer", fontFamily: "'Poppins', sans-serif",
                          }}
                        >
                          Lihat Detail →
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {!loading && filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "60px", color: "#6b5b8e" }}>
            <p style={{ fontSize: "48px", marginBottom: "16px" }}>🎮</p>
            <p style={{ fontFamily: "'Poppins', sans-serif", fontWeight: "600" }}>Tidak ada game dengan filter ini.</p>
          </div>
        )}
      </div>

      
    </div>
  );
};

export default RecommendationPage;
