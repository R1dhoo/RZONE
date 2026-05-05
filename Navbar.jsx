import { useState, useEffect } from "react";

const NAV_ITEMS = [
  { key: "home",         label: "Home",         icon: "⌂" },
  { key: "about",        label: "About",        icon: "◈" },
  { key: "game",         label: "Games",        icon: "▶" },
  { key: "rekomendasi",  label: "Rekomendasi",  icon: "⭐" },
  { key: "contact",      label: "Contact",      icon: "✉" },
  { key: "admin",        label: "Admin",        icon: "⚙️", isAdmin: true },
];

const Navbar = ({ currentPage, onNavigate }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (page) => { onNavigate(page); setMenuOpen(false); };

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
      background: scrolled ? "rgba(7,0,15,0.94)" : "rgba(7,0,15,0.6)",
      backdropFilter: "blur(20px)",
      borderBottom: scrolled ? "1px solid rgba(155,93,229,0.25)" : "1px solid transparent",
      transition: "all 0.3s ease",
    }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: "64px" }}>

        {/* Logo */}
        <button onClick={() => handleNav("home")} style={{
          background: "none", border: "none", cursor: "pointer", padding: 0,
          display: "flex", alignItems: "center", gap: "10px",
        }}>
          <div style={{
            width: "36px", height: "36px", borderRadius: "10px",
            background: "linear-gradient(135deg, #6a2fbf, #9b5de5)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "16px", fontWeight: "800", color: "#fff",
            fontFamily: "'Poppins', sans-serif",
            boxShadow: "0 0 20px rgba(155,93,229,0.5)",
          }}>R</div>
          <span style={{ fontFamily: "'Poppins', sans-serif", fontWeight: "800", fontSize: "18px", color: "#fff", letterSpacing: "1px" }}>RZONE</span>
        </button>

        {/* Desktop Nav */}
        <div style={{ display: "flex", gap: "4px", alignItems: "center" }} className="d-none d-md-flex">
          {NAV_ITEMS.map(({ key, label, isAdmin }) => {
            const active = currentPage === key;
            if (isAdmin) {
              return (
                <button key={key} onClick={() => handleNav(key)} style={{
                  background: active ? "rgba(241,91,181,0.15)" : "rgba(241,91,181,0.07)",
                  border: active ? "1px solid rgba(241,91,181,0.5)" : "1px solid rgba(241,91,181,0.2)",
                  borderRadius: "8px", padding: "7px 14px",
                  color: active ? "#f9a8d4" : "rgba(241,91,181,0.7)",
                  fontFamily: "'Poppins', sans-serif", fontWeight: "700", fontSize: "12px",
                  cursor: "pointer", letterSpacing: "0.5px", transition: "all 0.2s ease",
                  display: "flex", alignItems: "center", gap: "5px",
                  marginLeft: "8px",
                }}
                onMouseEnter={e => { e.currentTarget.style.background = "rgba(241,91,181,0.2)"; e.currentTarget.style.borderColor = "rgba(241,91,181,0.5)"; e.currentTarget.style.color = "#f9a8d4"; }}
                onMouseLeave={e => { if (!active) { e.currentTarget.style.background = "rgba(241,91,181,0.07)"; e.currentTarget.style.borderColor = "rgba(241,91,181,0.2)"; e.currentTarget.style.color = "rgba(241,91,181,0.7)"; } }}
                >
                  ⚙️ {label}
                </button>
              );
            }
            return (
              <button key={key} onClick={() => handleNav(key)} style={{
                background: active ? "rgba(155,93,229,0.15)" : "none",
                border: active ? "1px solid rgba(155,93,229,0.35)" : "1px solid transparent",
                borderRadius: "8px", padding: "7px 16px",
                color: active ? "#c084fc" : "rgba(232,222,255,0.55)",
                fontFamily: "'Poppins', sans-serif", fontWeight: "600", fontSize: "13px",
                cursor: "pointer", letterSpacing: "0.5px", transition: "all 0.2s ease",
              }}
              onMouseEnter={e => { if (!active) { e.currentTarget.style.color = "#e8deff"; } }}
              onMouseLeave={e => { if (!active) { e.currentTarget.style.color = "rgba(232,222,255,0.55)"; } }}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Mobile toggle */}
        <button className="d-md-none" onClick={() => setMenuOpen(!menuOpen)} style={{
          background: menuOpen ? "rgba(155,93,229,0.2)" : "rgba(255,255,255,0.07)",
          border: "1px solid rgba(155,93,229,0.25)", borderRadius: "8px",
          color: "#fff", width: "40px", height: "40px", cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "18px", transition: "all 0.2s",
        }}>
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      <div style={{
        maxHeight: menuOpen ? "340px" : "0",
        overflow: "hidden",
        transition: "max-height 0.35s cubic-bezier(0.4,0,0.2,1)",
        background: "rgba(7,0,15,0.97)",
        borderTop: menuOpen ? "1px solid rgba(155,93,229,0.2)" : "none",
      }}>
        <div style={{ padding: "12px 20px 16px" }}>
          {NAV_ITEMS.map(({ key, label, icon, isAdmin }) => {
            const active = currentPage === key;
            return (
              <button key={key} onClick={() => handleNav(key)} style={{
                display: "flex", alignItems: "center", gap: "12px",
                width: "100%", padding: "12px 16px", marginBottom: "4px",
                background: active
                  ? isAdmin ? "rgba(241,91,181,0.15)" : "rgba(155,93,229,0.15)"
                  : isAdmin ? "rgba(241,91,181,0.05)" : "rgba(255,255,255,0.03)",
                border: active
                  ? isAdmin ? "1px solid rgba(241,91,181,0.4)" : "1px solid rgba(155,93,229,0.3)"
                  : isAdmin ? "1px solid rgba(241,91,181,0.15)" : "1px solid rgba(255,255,255,0.06)",
                borderRadius: "10px", cursor: "pointer",
                color: active
                  ? isAdmin ? "#f9a8d4" : "#c084fc"
                  : isAdmin ? "rgba(241,91,181,0.6)" : "#b0a0d0",
                fontFamily: "'Poppins', sans-serif", fontWeight: "600", fontSize: "14px",
                textAlign: "left", transition: "all 0.2s",
              }}>
                <span style={{ width: "20px", textAlign: "center", fontSize: "16px" }}>{icon}</span>
                {label}
                {isAdmin && !active && (
                  <span style={{ marginLeft: "auto", fontSize: "9px", background: "rgba(241,91,181,0.2)", color: "#f9a8d4", padding: "2px 8px", borderRadius: "10px", fontWeight: "700" }}>PANEL</span>
                )}
                {active && <span style={{ marginLeft: "auto", color: isAdmin ? "#f15bb5" : "#9b5de5", fontSize: "8px" }}>●</span>}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
