import { useState } from "react";
import StarRating from "../components/StarRating";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import EditorReview from "../components/EditorReview";
import useGameDetail from "../hooks/useGameDetail";

const DetailPage = ({ gameSlug, onNavigate }) => {
  const { game, screenshots, loading, error } = useGameDetail(gameSlug);
  const [activeImg,    setActiveImg]    = useState(0);
  const [showFullDesc, setShowFullDesc] = useState(false);

  return (
    <div style={{ minHeight: "100vh", background: "radial-gradient(ellipse 80% 40% at 50% -5%, rgba(155,93,229,0.15) 0%, transparent 55%), #07000f" }}>
      <Navbar currentPage="game" onNavigate={onNavigate} />

      {/* BUG FIX: paddingTop was insufficient on DetailPage — navbar is 64px fixed */}
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "96px 24px 60px" }}>
        <button onClick={() => onNavigate("game")} style={{
          background: "rgba(255,255,255,0.05)",
          color: "#8b7fb0", border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: "10px", padding: "9px 20px", marginBottom: "32px",
          cursor: "pointer", fontSize: "13px",
          fontFamily: "'Poppins', sans-serif", fontWeight: "600",
          display: "flex", alignItems: "center", gap: "8px",
          transition: "all 0.2s",
        }}
        onMouseEnter={e => { e.currentTarget.style.color = "#fff"; e.currentTarget.style.borderColor = "rgba(155,93,229,0.3)"; }}
        onMouseLeave={e => { e.currentTarget.style.color = "#8b7fb0"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; }}
        >
          ← Kembali ke Games
        </button>

        {loading && <LoadingSpinner message="Memuat detail game..." />}
        {error   && <ErrorMessage message={error} onRetry={() => onNavigate("game")} />}

        {!loading && !error && game && (
          <div className="row g-4">
            {/* Sidebar */}
            <div className="col-md-4 col-lg-3">
              <div style={{
                background: "rgba(255,255,255,0.04)",
                borderRadius: "20px",
                border: `1px solid ${game.color}33`,
                padding: "28px 24px",
                position: "sticky", top: "80px",
              }}>
                {/* Cover */}
                <div style={{
                  width: "100%", aspectRatio: "1", borderRadius: "16px",
                  overflow: "hidden", marginBottom: "20px",
                  background: game.color + "22",
                  border: `2px solid ${game.color}55`,
                }}>
                  <img
                    src={game.image}
                    alt={game.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    onError={(e) => {
                      e.target.style.display = "none";
                      e.target.parentNode.innerHTML = `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:72px">${game.name[0]}</div>`;
                    }}
                  />
                </div>

                <h4 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: "800", color: "#fff", fontSize: "18px", marginBottom: "8px" }}>{game.name}</h4>
                <span style={{ background: game.color, color: "#fff", padding: "3px 14px", borderRadius: "20px", fontSize: "11px", fontWeight: "700", fontFamily: "'Poppins', sans-serif", display: "inline-block", marginBottom: "12px" }}>
                  {game.category}
                </span>
                <div style={{ marginBottom: "20px" }}><StarRating rating={game.rating} /></div>

                {/* Stats */}
                <div style={{ marginBottom: "20px" }}>
                  {[
                    { label: "Platform",   value: game.platform },
                    { label: "Rilis",      value: game.released || "—" },
                    { label: "Rating",     value: `${game.rating?.toFixed(1)} / 5.0` },
                    ...(game.metacritic ? [{ label: "Metacritic", value: `${game.metacritic}/100` }] : []),
                  ].map(({ label, value }) => (
                    <div key={label} style={{
                      display: "flex", justifyContent: "space-between", alignItems: "center",
                      padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,0.06)",
                      fontSize: "13px",
                    }}>
                      <span style={{ color: "#6b5b8e", fontFamily: "'Poppins', sans-serif", fontWeight: "600" }}>{label}</span>
                      <span style={{ color: "#e8deff" }}>{value}</span>
                    </div>
                  ))}
                </div>

                {/* Actions */}
                <div style={{ display: "flex", gap: "10px" }}>
                  <button onClick={() => alert(`Membuka halaman download ${game.name}...`)} style={{
                    flex: 1, background: `linear-gradient(135deg, ${game.color}cc, ${game.color})`,
                    color: "#fff", border: "none", borderRadius: "12px",
                    padding: "12px", fontFamily: "'Poppins', sans-serif", fontWeight: "700",
                    fontSize: "13px", cursor: "pointer",
                  }}>
                    Download
                  </button>
                  {game.website && (
                    <a href={game.website} target="_blank" rel="noreferrer" style={{
                      background: "rgba(255,255,255,0.08)",
                      color: "#fff", border: "1px solid rgba(255,255,255,0.15)",
                      borderRadius: "12px", padding: "12px 14px",
                      fontSize: "16px", textDecoration: "none",
                      display: "flex", alignItems: "center",
                    }}>🌐</a>
                  )}
                </div>
              </div>
            </div>

            {/* Main */}
            <div className="col-md-8 col-lg-9">
              <h2 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: "800", color: "#fff", fontSize: "clamp(22px, 3vw, 32px)", marginBottom: "20px" }}>
                {game.name}
              </h2>

              {/* Feature tags */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "24px" }}>
                {game.features.map((f) => (
                  <span key={f} style={{
                    background: game.color + "22",
                    color: "#e8deff", border: `1px solid ${game.color}44`,
                    borderRadius: "8px", padding: "6px 14px", fontSize: "12px",
                    fontFamily: "'Poppins', sans-serif", fontWeight: "600",
                  }}>✓ {f}</span>
                ))}
              </div>

              {/* Description */}
              <div style={{
                background: "rgba(255,255,255,0.04)",
                borderRadius: "16px", border: "1px solid rgba(255,255,255,0.07)",
                padding: "28px", marginBottom: "20px",
              }}>
                <h5 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: "700", color: game.color, marginBottom: "16px", fontSize: "15px", letterSpacing: "0.5px" }}>
                  TENTANG GAME
                </h5>
                <p style={{ color: "#a99dc8", lineHeight: "1.85", margin: 0, fontSize: "14px" }}>
                  {showFullDesc || game.description.length <= 600
                    ? game.description
                    : game.description.slice(0, 600) + "…"}
                </p>
                {game.description.length > 600 && (
                  <button onClick={() => setShowFullDesc(!showFullDesc)} style={{
                    color: game.color, background: "none", border: "none",
                    cursor: "pointer", padding: "10px 0 0",
                    fontSize: "13px", fontFamily: "'Poppins', sans-serif", fontWeight: "700",
                  }}>
                    {showFullDesc ? "Sembunyikan ↑" : "Baca Selengkapnya ↓"}
                  </button>
                )}
              </div>

              {/* Editor Review */}
              <EditorReview gameId={game.id} accentColor={game.color} />

              {/* Screenshots */}
              {screenshots.length > 0 && (
                <div style={{
                  background: "rgba(255,255,255,0.04)",
                  borderRadius: "16px", border: "1px solid rgba(255,255,255,0.07)",
                  padding: "28px",
                }}>
                  <h5 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: "700", color: "#fff", marginBottom: "16px", fontSize: "15px", letterSpacing: "0.5px" }}>
                    SCREENSHOTS
                  </h5>
                  <div style={{ borderRadius: "12px", overflow: "hidden", marginBottom: "12px", aspectRatio: "16/9" }}>
                    <img
                      src={screenshots[activeImg]?.image}
                      alt={`screenshot-${activeImg}`}
                      style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                    />
                  </div>
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                    {screenshots.slice(0, 6).map((shot, i) => (
                      <div key={shot.id} onClick={() => setActiveImg(i)} style={{
                        width: "80px", height: "54px", borderRadius: "8px",
                        overflow: "hidden", cursor: "pointer",
                        border: activeImg === i ? `2px solid ${game.color}` : "2px solid rgba(255,255,255,0.1)",
                        opacity: activeImg === i ? 1 : 0.55,
                        transition: "all 0.2s",
                      }}>
                        <img src={shot.image} alt={`thumb-${i}`} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      <Footer onNavigate={onNavigate} />
    </div>
  );
};

export default DetailPage;
