import editorReviews from "../data/editorReviews.json";

const StarFilled = ({ color }) => (
  <span style={{ color: color || "#f59e0b", fontSize: "16px" }}>★</span>
);
const StarEmpty = () => (
  <span style={{ color: "rgba(255,255,255,0.2)", fontSize: "16px" }}>★</span>
);

const EditorReview = ({ gameId, accentColor }) => {
  const review = editorReviews[gameId];

  if (!review) return null;

  const accent = accentColor || "#9b5de5";

  return (
    <div
      style={{
        background: "rgba(255,255,255,0.04)",
        borderRadius: "16px",
        border: `1px solid ${accent}33`,
        padding: "28px",
        marginBottom: "20px",
        animation: "cardFadeUp 0.5s ease both",
        animationDelay: "150ms",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "18px",
          flexWrap: "wrap",
          gap: "10px",
        }}
      >
        <h5
          style={{
            fontFamily: "'Poppins', sans-serif",
            fontWeight: "700",
            color: accent,
            fontSize: "15px",
            letterSpacing: "0.5px",
            margin: 0,
          }}
        >
          ✍️ REVIEW EDITOR
        </h5>
        <span
          style={{
            background: review.verdictColor + "22",
            color: review.verdictColor,
            border: `1px solid ${review.verdictColor}55`,
            borderRadius: "20px",
            padding: "4px 14px",
            fontSize: "12px",
            fontFamily: "'Poppins', sans-serif",
            fontWeight: "700",
          }}
        >
          {review.verdict}
        </span>
      </div>

      {/* Star rating */}
      <div style={{ marginBottom: "16px", display: "flex", alignItems: "center", gap: "4px" }}>
        {[1, 2, 3, 4, 5].map((s) =>
          s <= review.rating ? (
            <StarFilled key={s} color={review.verdictColor} />
          ) : (
            <StarEmpty key={s} />
          )
        )}
        <span
          style={{
            color: "#8b7fb0",
            fontSize: "13px",
            marginLeft: "6px",
            fontFamily: "'Poppins', sans-serif",
          }}
        >
          {review.rating}.0 / 5
        </span>
      </div>

      {/* Summary */}
      <p
        style={{
          color: "#c4b8e0",
          lineHeight: "1.8",
          fontSize: "14px",
          marginBottom: "20px",
          fontStyle: "italic",
        }}
      >
        "{review.summary}"
      </p>

      {/* Pros & Cons */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "16px",
          marginBottom: "18px",
        }}
      >
        {/* Pros */}
        <div
          style={{
            background: "rgba(34,197,94,0.06)",
            border: "1px solid rgba(34,197,94,0.2)",
            borderRadius: "12px",
            padding: "14px",
          }}
        >
          <p
            style={{
              color: "#22c55e",
              fontFamily: "'Poppins', sans-serif",
              fontWeight: "700",
              fontSize: "12px",
              marginBottom: "10px",
              letterSpacing: "0.5px",
            }}
          >
            👍 KELEBIHAN
          </p>
          {review.pros.map((p, i) => (
            <p
              key={i}
              style={{
                color: "#a3e6b8",
                fontSize: "12px",
                margin: "0 0 6px",
                display: "flex",
                alignItems: "flex-start",
                gap: "6px",
              }}
            >
              <span style={{ color: "#22c55e", flexShrink: 0 }}>✓</span> {p}
            </p>
          ))}
        </div>

        {/* Cons */}
        <div
          style={{
            background: "rgba(239,68,68,0.06)",
            border: "1px solid rgba(239,68,68,0.2)",
            borderRadius: "12px",
            padding: "14px",
          }}
        >
          <p
            style={{
              color: "#ef4444",
              fontFamily: "'Poppins', sans-serif",
              fontWeight: "700",
              fontSize: "12px",
              marginBottom: "10px",
              letterSpacing: "0.5px",
            }}
          >
            👎 KEKURANGAN
          </p>
          {review.cons.map((c, i) => (
            <p
              key={i}
              style={{
                color: "#f9a8a8",
                fontSize: "12px",
                margin: "0 0 6px",
                display: "flex",
                alignItems: "flex-start",
                gap: "6px",
              }}
            >
              <span style={{ color: "#ef4444", flexShrink: 0 }}>✗</span> {c}
            </p>
          ))}
        </div>
      </div>

      {/* Playtime & Recommendation */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "10px",
          paddingTop: "16px",
          borderTop: "1px solid rgba(255,255,255,0.07)",
        }}
      >
        <span style={{ color: "#8b7fb0", fontSize: "13px", fontFamily: "'Poppins', sans-serif" }}>
          ⏱ Estimasi main:{" "}
          <strong style={{ color: "#e8deff" }}>{review.playtime}</strong>
        </span>
        {review.recommended && (
          <span
            style={{
              background: accent + "22",
              color: accent,
              border: `1px solid ${accent}44`,
              borderRadius: "20px",
              padding: "4px 14px",
              fontSize: "12px",
              fontFamily: "'Poppins', sans-serif",
              fontWeight: "700",
            }}
          >
            ✅ Editor Rekomendasikan
          </span>
        )}
      </div>
    </div>
  );
};

export default EditorReview;
