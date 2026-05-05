import { useState } from "react";
import GameCard from "../components/GameCard";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import useGames from "../hooks/useGames";
import { CATEGORIES } from "../services/rawgApi";

const GamePage = ({ onSelectGame }) => {
  const [inputValue, setInputValue] = useState("");
  const {
    games, recommended, loading, loadingRec, error,
    query, activeGenre, hasNext, totalCount, mode,
    handleSearch, handleGenreChange, loadMore, clearSearch,
  } = useGames();

  const onSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) handleSearch(inputValue);
  };

  const onClearInput = () => {
    setInputValue("");
    clearSearch();
  };

  const activeCategory = CATEGORIES.find((c) => c.slug === activeGenre) || CATEGORIES[0];

  const sectionStyle = {
    minHeight: "100vh",
    background: "radial-gradient(ellipse 80% 40% at 50% -5%, rgba(155,93,229,0.15) 0%, transparent 50%), #07000f",
    paddingTop: "80px",
  };

  return (
    <div style={sectionStyle}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "40px 24px" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "36px" }}>
          <h2 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: "800", color: "#fff", fontSize: "clamp(28px, 4vw, 40px)", marginBottom: "8px" }}>
            Jelajahi Game
          </h2>
          <p style={{ color: "#6b5b8e", fontSize: "15px" }}>Cari game favoritmu atau pilih berdasarkan kategori</p>
        </div>

        {/* Search */}
        <div style={{ maxWidth: "560px", margin: "0 auto 28px" }}>
          <form onSubmit={onSubmit}>
            <div style={{ display: "flex", gap: "10px" }}>
              <div style={{ position: "relative", flex: 1 }}>
                <span style={{ position: "absolute", left: "16px", top: "50%", transform: "translateY(-50%)", fontSize: "15px", pointerEvents: "none", opacity: 0.5 }}>🔍</span>
                <input
                  type="text"
                  placeholder="Cari nama game..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  style={{
                    width: "100%", background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(155,93,229,0.3)",
                    color: "#fff", borderRadius: "12px",
                    padding: "13px 16px 13px 46px", fontSize: "14px",
                    outline: "none", fontFamily: "'Poppins', sans-serif",
                    transition: "border-color 0.2s",
                  }}
                  onFocus={e => e.target.style.borderColor = "rgba(155,93,229,0.7)"}
                  onBlur={e => e.target.style.borderColor = "rgba(155,93,229,0.3)"}
                />
              </div>
              <button type="submit" disabled={!inputValue.trim() || loading} style={{
                background: "linear-gradient(135deg, #6a2fbf, #9b5de5)",
                color: "#fff", border: "none", borderRadius: "12px",
                padding: "13px 22px", fontSize: "14px",
                fontFamily: "'Poppins', sans-serif", fontWeight: "700",
                cursor: inputValue.trim() ? "pointer" : "not-allowed",
                opacity: inputValue.trim() ? 1 : 0.5,
                transition: "opacity 0.2s",
                whiteSpace: "nowrap",
              }}>
                {loading && mode === "search" && games.length === 0
                  ? <span style={{ display: "inline-block", width: "16px", height: "16px", border: "2px solid rgba(255,255,255,0.4)", borderTop: "2px solid #fff", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
                  : "Cari"
                }
              </button>
              {(inputValue || query) && (
                <button type="button" onClick={onClearInput} style={{
                  background: "rgba(255,255,255,0.07)",
                  color: "#8b7fb0", border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "12px", padding: "13px 16px",
                  cursor: "pointer", fontSize: "14px",
                }}>✕</button>
              )}
            </div>
          </form>
        </div>

        {/* Category pills */}
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "8px", marginBottom: "48px" }}>
          {CATEGORIES.map((cat) => {
            const isActive = activeGenre === cat.slug;
            return (
              <button key={cat.slug} onClick={() => handleGenreChange(cat.slug)} style={{
                background: isActive ? cat.color : "rgba(255,255,255,0.05)",
                color: isActive ? "#fff" : "#8b7fb0",
                border: isActive ? `1px solid ${cat.color}` : "1px solid rgba(255,255,255,0.1)",
                borderRadius: "40px", padding: "7px 18px", fontSize: "13px",
                fontFamily: "'Poppins', sans-serif", fontWeight: "600",
                cursor: "pointer", transition: "all 0.2s ease",
                boxShadow: isActive ? `0 0 20px ${cat.color}55` : "none",
              }}>
                {cat.icon} {cat.label}
              </button>
            );
          })}
        </div>

        {/* Error */}
        {error && <ErrorMessage message={error} onRetry={() => mode === "search" ? handleSearch(query) : handleGenreChange(activeGenre)} />}

        {/* Search result info */}
        {mode === "search" && !loading && games.length > 0 && (
          <p style={{ color: "#6b5b8e", fontSize: "13px", marginBottom: "20px" }}>
            Menampilkan <span style={{ color: "#9b5de5" }}>{games.length}</span> dari{" "}
            <span style={{ color: "#9b5de5" }}>{totalCount.toLocaleString()}</span> hasil untuk{" "}
            <strong style={{ color: "#fff" }}>"{query}"</strong>
            {activeGenre && <> dalam <strong style={{ color: activeCategory.color }}>{activeCategory.icon} {activeCategory.label}</strong></>}
          </p>
        )}

        {/* Rekomendasi */}
        {(mode === "recommend" || mode === "genre") && (
          <div style={{ marginBottom: "48px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
              <span style={{ fontSize: "20px" }}>{activeCategory.icon}</span>
              <h5 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: "800", color: "#fff", margin: 0, fontSize: "18px" }}>
                {activeGenre ? `Rekomendasi ${activeCategory.label}` : "Rekomendasi Untukmu"}
              </h5>
              <span style={{
                background: activeCategory.color + "22",
                color: activeCategory.color,
                border: `1px solid ${activeCategory.color}44`,
                borderRadius: "20px", padding: "3px 12px", fontSize: "11px",
                fontFamily: "'Poppins', sans-serif", fontWeight: "700",
              }}>Pilihan Editor</span>
            </div>
            {loadingRec ? <LoadingSpinner message="Memuat rekomendasi..." /> : (
              <div className="row g-3">
                {recommended.map((game, i) => (
                  <div key={game.id} className="col-6 col-md-4 col-lg-3">
                    <GameCard game={game} onSelect={onSelectGame} index={i} />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Divider genre browse */}
        {mode === "genre" && games.length > 0 && (
          <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "28px" }}>
            <div style={{ flex: 1, height: "1px", background: "rgba(155,93,229,0.15)" }} />
            <span style={{ color: "#6b5b8e", fontSize: "12px", fontFamily: "'Poppins', sans-serif", fontWeight: "600", whiteSpace: "nowrap" }}>
              Semua {activeCategory.label} ({totalCount.toLocaleString()})
            </span>
            <div style={{ flex: 1, height: "1px", background: "rgba(155,93,229,0.15)" }} />
          </div>
        )}

        {/* Grid */}
        {(mode === "search" || mode === "genre") && games.length > 0 && (
          <>
            <div className="row g-3">
              {games.map((game, i) => (
                <div key={game.id} className="col-6 col-md-4 col-lg-3">
                  <GameCard game={game} onSelect={onSelectGame} index={i} />
                </div>
              ))}
            </div>
            <div style={{ textAlign: "center", marginTop: "48px" }}>
              {loading && <LoadingSpinner message="Memuat lebih banyak..." />}
              {!loading && hasNext && (
                <button onClick={loadMore} style={{
                  background: "rgba(155,93,229,0.1)",
                  color: "#9b5de5", border: "1px solid rgba(155,93,229,0.35)",
                  borderRadius: "12px", padding: "12px 40px", fontSize: "14px",
                  fontFamily: "'Poppins', sans-serif", fontWeight: "700", cursor: "pointer",
                  transition: "all 0.2s",
                }}
                onMouseEnter={e => e.currentTarget.style.background = "rgba(155,93,229,0.2)"}
                onMouseLeave={e => e.currentTarget.style.background = "rgba(155,93,229,0.1)"}
                >
                  Muat Lebih Banyak ↓
                </button>
              )}
              {!loading && !hasNext && games.length > 0 && (
                <p style={{ color: "#3d2e5e", fontSize: "13px" }}>✓ Semua hasil sudah ditampilkan</p>
              )}
            </div>
          </>
        )}

        {/* Empty state */}
        {mode === "search" && !loading && games.length === 0 && !error && (
          <div style={{ textAlign: "center", padding: "60px 0" }}>
            <div style={{ fontSize: "52px", marginBottom: "16px" }}>😕</div>
            <h6 style={{ fontFamily: "'Poppins', sans-serif", color: "#fff", marginBottom: "8px" }}>Game Tidak Ditemukan</h6>
            <p style={{ color: "#6b5b8e", fontSize: "14px" }}>Coba kata kunci lain atau hapus filter kategori</p>
          </div>
        )}
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
};

export default GamePage;
