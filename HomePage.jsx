const FEATURES = [
  { icon: "🎮", text: "899.000+ Game" },
  { icon: "⭐", text: "Rating Terverifikasi" },
  { icon: "📱", text: "Mobile & PC" },
  { icon: "🔍", text: "Filter Genre" },
];

const HomePage = ({ onNavigate }) => (
  <div style={{
    minHeight: "100vh",
    background: "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(155,93,229,0.25) 0%, transparent 60%), radial-gradient(ellipse 50% 40% at 80% 80%, rgba(0,187,249,0.08) 0%, transparent 50%), #07000f",
    display: "flex",
    flexDirection: "column",
    position: "relative",
    overflow: "hidden",
  }}>

    {/* Grid bg */}
    <div style={{
      position: "absolute", inset: 0, pointerEvents: "none",
      backgroundImage: "linear-gradient(rgba(155,93,229,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(155,93,229,0.05) 1px, transparent 1px)",
      backgroundSize: "50px 50px",
      maskImage: "radial-gradient(ellipse 80% 50% at 50% 0%, black, transparent)",
    }} />

    {/* Floating orbs */}
    <div style={{ position: "absolute", top: "15%", left: "8%", width: "300px", height: "300px", borderRadius: "50%", background: "radial-gradient(circle, rgba(155,93,229,0.12), transparent 70%)", pointerEvents: "none" }} />
    <div style={{ position: "absolute", bottom: "20%", right: "5%", width: "200px", height: "200px", borderRadius: "50%", background: "radial-gradient(circle, rgba(0,187,249,0.08), transparent 70%)", pointerEvents: "none" }} />

    {/* Hero */}
    <div style={{
      flex: 1, display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      textAlign: "center", padding: "120px 24px 80px",
      position: "relative", zIndex: 1,
    }}>

      {/* Badge */}
      <div style={{
        display: "inline-flex", alignItems: "center", gap: "8px",
        background: "rgba(155,93,229,0.12)",
        border: "1px solid rgba(155,93,229,0.3)",
        borderRadius: "40px", padding: "6px 18px", marginBottom: "32px",
        animation: "fadeUp 0.5s ease both",
      }}>
        <span style={{ fontSize: "10px", color: "#f59e0b" }}>★★★★★</span>
        <span style={{ color: "#c084fc", fontSize: "12px", fontFamily: "'Poppins', sans-serif", fontWeight: "600", letterSpacing: "0.5px" }}>
          Game Terpilih 2026
        </span>
      </div>

      {/* Headline */}
      <h1 style={{
        fontFamily: "'Poppins', sans-serif",
        fontWeight: "800", fontSize: "clamp(36px, 7vw, 72px)",
        lineHeight: 1.05, marginBottom: "24px", color: "#fff",
        animation: "fadeUp 0.5s 0.1s ease both",
      }}>
        Bingung <br />
        <span style={{
          background: "linear-gradient(135deg, #9b5de5, #f15bb5, #00bbf9)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}>Mau Main Game</span>
        <br />Apa?
      </h1>

      {/* Sub */}
      <p style={{
        color: "#8b7fb0", fontSize: "17px", maxWidth: "480px",
        lineHeight: 1.75, marginBottom: "40px",
        animation: "fadeUp 0.5s 0.2s ease both",
      }}>
        Kami bantu kamu menemukan game terbaik sesuai selera kamu.
      </p>

      {/* CTA */}
      <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", justifyContent: "center", animation: "fadeUp 0.5s 0.3s ease both" }}>
        <button
          onClick={() => onNavigate("game")}
          style={{
            background: "linear-gradient(135deg, #6a2fbf, #9b5de5)",
            color: "#fff", border: "none", borderRadius: "14px",
            padding: "15px 36px", fontSize: "15px",
            fontFamily: "'Poppins', sans-serif", fontWeight: "700",
            cursor: "pointer", letterSpacing: "0.5px",
            boxShadow: "0 8px 32px rgba(155,93,229,0.45)",
            transition: "all 0.2s ease",
          }}
          onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 14px 40px rgba(155,93,229,0.6)"; }}
          onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 8px 32px rgba(155,93,229,0.45)"; }}
        >
          Lihat Semua Game →
        </button>
        <button
          onClick={() => onNavigate("about")}
          style={{
            background: "rgba(255,255,255,0.05)",
            color: "#c084fc", border: "1px solid rgba(155,93,229,0.3)",
            borderRadius: "14px", padding: "15px 28px", fontSize: "15px",
            fontFamily: "'Poppins', sans-serif", fontWeight: "600",
            cursor: "pointer", transition: "all 0.2s",
          }}
          onMouseEnter={e => { e.currentTarget.style.background = "rgba(155,93,229,0.1)"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; }}
        >
          Tentang RZONE
        </button>
      </div>

      {/* Feature chips */}
      <div style={{
        display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center",
        marginTop: "56px",
        animation: "fadeUp 0.5s 0.45s ease both",
      }}>
        {FEATURES.map(({ icon, text }) => (
          <div key={text} style={{
            display: "flex", alignItems: "center", gap: "8px",
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "40px", padding: "8px 18px",
          }}>
            <span style={{ fontSize: "14px" }}>{icon}</span>
            <span style={{ color: "#8b7fb0", fontSize: "13px", fontFamily: "'Poppins', sans-serif", fontWeight: "600" }}>{text}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default HomePage;
