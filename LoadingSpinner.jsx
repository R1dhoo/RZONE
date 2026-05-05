const LoadingSpinner = ({ message = "Memuat data..." }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "40vh", gap: "20px" }}>
    <div style={{ position: "relative", width: "56px", height: "56px" }}>
      <div style={{
        width: "56px", height: "56px",
        border: "3px solid rgba(155,93,229,0.15)",
        borderTop: "3px solid #9b5de5",
        borderRadius: "50%",
        animation: "spin 0.9s linear infinite",
      }} />
      <div style={{
        position: "absolute", inset: "8px",
        border: "3px solid rgba(241,91,181,0.15)",
        borderBottom: "3px solid #f15bb5",
        borderRadius: "50%",
        animation: "spin 1.4s linear infinite reverse",
      }} />
    </div>
    <p style={{ color: "#8b7fb0", fontSize: "14px", margin: 0, fontFamily: "'Poppins', sans-serif", fontWeight: "600", letterSpacing: "0.5px" }}>{message}</p>
    <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
  </div>
);

export default LoadingSpinner;
