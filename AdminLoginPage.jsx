import { useState } from "react";

// Credentials sederhana — ganti sesuai kebutuhan
const ADMIN_USER = "admin";
const ADMIN_PASS = "rzone2026";

const AdminLoginPage = ({ onLogin }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPass,  setShowPass]  = useState(false);
  const [error,     setError]     = useState("");
  const [loading,   setLoading]   = useState(false);

  const handleSubmit = () => {
    if (!username.trim() || !password.trim()) {
      setError("Username dan password harus diisi.");
      return;
    }
    setLoading(true);
    setError("");
    // Simulasi delay auth
    setTimeout(() => {
      if (username === ADMIN_USER && password === ADMIN_PASS) {
        onLogin();
      } else {
        setError("Username atau password salah.");
        setLoading(false);
      }
    }, 800);
  };

  const handleKey = (e) => { if (e.key === "Enter") handleSubmit(); };

  return (
    <div style={{
      minHeight: "100vh",
      background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(155,93,229,0.2) 0%, transparent 60%), #07000f",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "24px",
    }}>
      {/* Grid bg */}
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none",
        backgroundImage: "linear-gradient(rgba(155,93,229,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(155,93,229,0.04) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }} />

      <div style={{
        width: "100%", maxWidth: "420px",
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(155,93,229,0.2)",
        borderRadius: "24px", padding: "40px 36px",
        backdropFilter: "blur(20px)",
        position: "relative", zIndex: 1,
        boxShadow: "0 32px 80px rgba(0,0,0,0.5)",
        animation: "fadeUp 0.4s ease both",
      }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <div style={{
            width: "60px", height: "60px", borderRadius: "16px",
            background: "linear-gradient(135deg, #6a2fbf, #9b5de5)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "24px", fontWeight: "800", color: "#fff",
            fontFamily: "'Poppins', sans-serif",
            margin: "0 auto 16px",
            boxShadow: "0 0 30px rgba(155,93,229,0.5)",
          }}>R</div>
          <h4 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: "800", color: "#fff", margin: "0 0 6px" }}>
            Admin Panel
          </h4>
          <p style={{ color: "#6b5b8e", fontSize: "13px", margin: 0 }}>RZONE Dashboard</p>
        </div>

        {/* Error */}
        {error && (
          <div style={{
            background: "rgba(239,68,68,0.12)", color: "#fca5a5",
            border: "1px solid rgba(239,68,68,0.3)", borderRadius: "10px",
            padding: "12px 16px", marginBottom: "20px", fontSize: "13px",
            fontFamily: "'Poppins', sans-serif",
          }}>
            ⚠️ {error}
          </div>
        )}

        {/* Username */}
        <div style={{ marginBottom: "16px" }}>
          <label style={{ display: "block", color: "#8b7fb0", fontSize: "11px", fontFamily: "'Poppins', sans-serif", fontWeight: "600", letterSpacing: "0.8px", marginBottom: "8px" }}>
            USERNAME
          </label>
          <input
            type="text" placeholder="Masukkan username"
            value={username}
            onChange={(e) => { setUsername(e.target.value); setError(""); }}
            onKeyDown={handleKey}
            autoFocus
            style={{
              width: "100%", background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(155,93,229,0.25)",
              color: "#e8deff", borderRadius: "12px",
              padding: "13px 16px", fontSize: "14px",
              outline: "none", fontFamily: "'Poppins', sans-serif",
              boxSizing: "border-box", transition: "border-color 0.2s",
            }}
            onFocus={e => e.target.style.borderColor = "rgba(155,93,229,0.65)"}
            onBlur={e => e.target.style.borderColor = "rgba(155,93,229,0.25)"}
          />
        </div>

        {/* Password */}
        <div style={{ marginBottom: "28px" }}>
          <label style={{ display: "block", color: "#8b7fb0", fontSize: "11px", fontFamily: "'Poppins', sans-serif", fontWeight: "600", letterSpacing: "0.8px", marginBottom: "8px" }}>
            PASSWORD
          </label>
          <div style={{ position: "relative" }}>
            <input
              type={showPass ? "text" : "password"} placeholder="Masukkan password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(""); }}
              onKeyDown={handleKey}
              style={{
                width: "100%", background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(155,93,229,0.25)",
                color: "#e8deff", borderRadius: "12px",
                padding: "13px 48px 13px 16px", fontSize: "14px",
                outline: "none", fontFamily: "'Poppins', sans-serif",
                boxSizing: "border-box", transition: "border-color 0.2s",
              }}
              onFocus={e => e.target.style.borderColor = "rgba(155,93,229,0.65)"}
              onBlur={e => e.target.style.borderColor = "rgba(155,93,229,0.25)"}
            />
            <button onClick={() => setShowPass(!showPass)} style={{
              position: "absolute", right: "14px", top: "50%", transform: "translateY(-50%)",
              background: "none", border: "none", cursor: "pointer",
              color: "#6b5b8e", fontSize: "16px", padding: 0,
              transition: "color 0.2s",
            }}
            onMouseEnter={e => e.currentTarget.style.color = "#9b5de5"}
            onMouseLeave={e => e.currentTarget.style.color = "#6b5b8e"}
            >
              {showPass ? "🙈" : "👁️"}
            </button>
          </div>
          <p style={{ color: "#3d2e5e", fontSize: "11px", marginTop: "8px", fontFamily: "'Poppins', sans-serif" }}>
            Default: admin / rzone2026
          </p>
        </div>

        <button onClick={handleSubmit} disabled={loading} style={{
          width: "100%",
          background: loading ? "rgba(155,93,229,0.4)" : "linear-gradient(135deg, #6a2fbf, #9b5de5)",
          color: "#fff", border: "none", borderRadius: "12px",
          padding: "14px", fontSize: "15px",
          fontFamily: "'Poppins', sans-serif", fontWeight: "700",
          cursor: loading ? "not-allowed" : "pointer",
          transition: "all 0.2s",
          boxShadow: loading ? "none" : "0 6px 24px rgba(155,93,229,0.4)",
          display: "flex", alignItems: "center", justifyContent: "center", gap: "10px",
        }}>
          {loading ? (
            <>
              <span style={{ width: "16px", height: "16px", border: "2px solid rgba(255,255,255,0.3)", borderTop: "2px solid #fff", borderRadius: "50%", display: "inline-block", animation: "spin 0.8s linear infinite" }} />
              Memverifikasi...
            </>
          ) : "Masuk ke Admin →"}
        </button>
      </div>
      <style>{`
        @keyframes fadeUp { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
};

export default AdminLoginPage;
