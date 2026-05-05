import StarRating from "./StarRating";

const GameCard = ({ game, onSelect, index = 0 }) => {
  if (!game || !game.id) return null; // safety guard

  const fallbackChar = game.name ? game.name[0] : "?";
  const delay = Math.min(index * 60, 500); // stagger delay, max 500ms

  return (
    <>
      <style>{`
        @keyframes cardFadeUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    <div
      style={{
        background: "rgba(255,255,255,0.035)",
        backdropFilter: "blur(12px)",
        borderRadius: "18px",
        cursor: "pointer",
        transition: "transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease",
        border: "1px solid rgba(255,255,255,0.08)",
        overflow: "hidden",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        animation: "cardFadeUp 0.45s ease both",
        animationDelay: `${delay}ms`,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-8px)";
        e.currentTarget.style.boxShadow = `0 20px 50px ${game.color}44`;
        e.currentTarget.style.borderColor = game.color + "55";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "none";
        e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
      }}
      onClick={() => onSelect(game)}
    >
      {/* Cover image */}
      <div style={{
        width: "100%", aspectRatio: "16/9",
        overflow: "hidden", position: "relative",
        background: game.color + "22",
        flexShrink: 0,
      }}>
        {game.image ? (
          <img
            src={game.image}
            alt={game.name}
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            onError={(e) => {
              e.target.style.display = "none";
              if (e.target.parentNode) {
                e.target.parentNode.innerHTML = `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:48px;background:${game.color}22">${fallbackChar}</div>`;
              }
            }}
          />
        ) : (
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "48px" }}>
            {fallbackChar}
          </div>
        )}
        <span style={{
          position: "absolute", top: "8px", left: "8px",
          background: game.color + "dd",
          color: "#fff", fontSize: "10px", fontWeight: "700",
          padding: "3px 10px", borderRadius: "20px",
          fontFamily: "'Poppins', sans-serif", letterSpacing: "0.5px",
          backdropFilter: "blur(6px)",
        }}>
          {(game.category || "Game").toUpperCase()}
        </span>
      </div>

      {/* Content */}
      <div style={{ padding: "14px 16px 16px", display: "flex", flexDirection: "column", flex: 1 }}>
        <h6 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: "700", color: "#fff", fontSize: "13px", marginBottom: "8px", lineHeight: "1.3" }}>
          {game.name || "Unknown Game"}
        </h6>
        <div style={{ marginBottom: "12px" }}>
          <StarRating rating={game.rating || 0} />
        </div>
        <div style={{ marginTop: "auto" }}>
          <button
            style={{
              width: "100%",
              background: `linear-gradient(135deg, ${game.color}cc, ${game.color})`,
              color: "#fff", border: "none", borderRadius: "10px",
              padding: "9px", fontSize: "12px", fontWeight: "700",
              cursor: "pointer", fontFamily: "'Poppins', sans-serif",
              letterSpacing: "0.3px", transition: "opacity 0.2s",
            }}
            onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
            onMouseLeave={e => e.currentTarget.style.opacity = "1"}
            onClick={(e) => { e.stopPropagation(); onSelect(game); }}
          >
            Lihat Detail →
          </button>
        </div>
      </div>
    </div>
    </>
  );
};

export default GameCard;
