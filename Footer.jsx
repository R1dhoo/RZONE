const Footer = ({ onNavigate }) => (
  <footer style={{
    background: "rgba(0,0,0,0.9)",
    borderTop: "1px solid rgba(155,93,229,0.12)",
    padding: "40px 0 24px",
  }}>
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "24px" }}>

        {/* Brand */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{
            width: "32px", height: "32px", borderRadius: "9px",
            background: "linear-gradient(135deg, #6a2fbf, #9b5de5)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "14px", fontWeight: "800", color: "#fff",
            fontFamily: "'Poppins', sans-serif",
          }}>R</div>
          <span style={{ fontFamily: "'Poppins', sans-serif", fontWeight: "800", fontSize: "16px", color: "#fff" }}>RZONE</span>
        </div>

        {/* Nav links */}
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", justifyContent: "center" }}>
          {["home", "about", "game", "contact"].map((n) => (
            <button key={n} onClick={() => onNavigate(n)} style={{
              background: "none", border: "1px solid rgba(155,93,229,0.15)",
              borderRadius: "20px", padding: "5px 16px",
              color: "#6b5b8e", fontSize: "12px",
              fontFamily: "'Poppins', sans-serif", fontWeight: "600",
              cursor: "pointer", transition: "all 0.2s",
              textTransform: "capitalize",
            }}
            onMouseEnter={e => { e.currentTarget.style.color = "#c084fc"; e.currentTarget.style.borderColor = "rgba(155,93,229,0.4)"; }}
            onMouseLeave={e => { e.currentTarget.style.color = "#6b5b8e"; e.currentTarget.style.borderColor = "rgba(155,93,229,0.15)"; }}
            >
              {n.charAt(0).toUpperCase() + n.slice(1)}
            </button>
          ))}
        </div>

        {/* Social */}
        <div style={{ display: "flex", gap: "10px" }}>
          {[
            { icon: "f", label: "Facebook" },
            { icon: "t", label: "Twitter" },
            { icon: "ig", label: "Instagram" },
          ].map(({ icon, label }) => (
            <button key={label} title={label} style={{
              width: "36px", height: "36px", borderRadius: "9px",
              background: "rgba(155,93,229,0.1)",
              border: "1px solid rgba(155,93,229,0.2)",
              color: "#9b5de5", cursor: "pointer",
              fontSize: "11px", fontWeight: "700",
              fontFamily: "'Poppins', sans-serif",
              transition: "all 0.2s",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}
            onMouseEnter={e => { e.currentTarget.style.background = "rgba(155,93,229,0.25)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "rgba(155,93,229,0.1)"; }}
            onClick={() => alert(`Buka media sosial RZONE`)}
            >
              {icon.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Copyright */}
        <p style={{ color: "#3d2e5e", fontSize: "12px", margin: 0, fontFamily: "'Poppins', sans-serif" }}>
          © 2026 RZONE. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
