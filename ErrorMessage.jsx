const ErrorMessage = ({ message, onRetry }) => (
  <div style={{ textAlign: "center", padding: "60px 20px" }}>
    <div style={{
      width: "72px", height: "72px", borderRadius: "50%",
      background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)",
      margin: "0 auto 20px", display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: "30px",
    }}>⚠️</div>
    <h5 style={{ fontFamily: "'Poppins', sans-serif", color: "#fff", marginBottom: "8px" }}>Gagal Memuat Data</h5>
    <p style={{ color: "#8b7fb0", fontSize: "14px", maxWidth: "360px", margin: "0 auto 20px" }}>{message}</p>
    {onRetry && (
      <button onClick={onRetry} style={{
        background: "linear-gradient(135deg, #6a2fbf, #9b5de5)",
        color: "#fff", border: "none", borderRadius: "10px",
        padding: "10px 28px", cursor: "pointer",
        fontFamily: "'Poppins', sans-serif", fontWeight: "700", fontSize: "14px",
      }}>
        Coba Lagi
      </button>
    )}
    <p style={{ color: "#4a3d6e", fontSize: "12px", marginTop: "16px" }}>
      Pastikan API key RAWG sudah diisi di <code style={{ color: "#9b5de5" }}>src/services/rawgApi.js</code>
    </p>
  </div>
);

export default ErrorMessage;
