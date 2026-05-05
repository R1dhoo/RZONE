// FIX: half-star logic diperbaiki — sebelumnya s-0.5 <= rating selalu true untuk s<=rating
const StarRating = ({ rating = 0 }) => {
  const stars = [1, 2, 3, 4, 5].map((s) => {
    if (s <= Math.floor(rating)) return "full";
    if (s - 0.5 <= rating)       return "half";
    return "empty";
  });

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "3px" }}>
      {stars.map((type, i) => (
        <span key={i} style={{ fontSize: "13px", color: type === "empty" ? "rgba(255,255,255,0.2)" : "#fbbf24", lineHeight: 1 }}>
          {type === "full" ? "★" : type === "half" ? "⯨" : "☆"}
        </span>
      ))}
      <span style={{ color: "#8b7fb0", fontSize: "12px", marginLeft: "4px" }}>
        {rating > 0 ? rating.toFixed(1) : "N/A"}
      </span>
    </div>
  );
};

export default StarRating;
