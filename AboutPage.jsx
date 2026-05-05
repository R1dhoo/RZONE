const STATS = [
  { value: "899.000+",  label: "Game Direview",    icon: "🎮" },
  { value: "10+",   label: "Kategori Game",    icon: "🗂️" },
  { value: "4.5★", label: "Rating Rata-rata", icon: "⭐" },
  { value: "2026", label: "Update Terkini",   icon: "📅" },
];

const TEAM = [
  {
    emoji: "👨‍💻",
    role: "Solo Developer",
    desc: "Mengembangkan seluruh fitur website mulai dari UI, integrasi API, hingga deployment"
  },
  {
    emoji: "🎮",
    role: "Game Enthusiast",
    desc: "Menjelajahi dan memilih game terbaik untuk direkomendasikan kepada pengguna"
  },
  {
    emoji: "🚀",
    role: "Learner",
    desc: "Terus belajar dan mengembangkan skill di bidang web development dan teknologi"
  },
];

const AboutPage = () => (
  <div style={{
    minHeight: "100vh",
    background: "radial-gradient(ellipse 80% 40% at 50% -5%, rgba(155,93,229,0.15) 0%, transparent 55%), #07000f",
    paddingTop: "80px",
  }}>
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "40px 24px" }}>

      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "56px" }}>
        <div style={{
          width: "80px", height: "80px", borderRadius: "22px",
          background: "linear-gradient(135deg, #6a2fbf, #9b5de5)",
          margin: "0 auto 24px", display: "flex", alignItems: "center",
          justifyContent: "center", fontSize: "32px",
          boxShadow: "0 0 40px rgba(155,93,229,0.45)",
          animation: "float 4s ease-in-out infinite",
        }}>🎮</div>
        <h2 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: "800", color: "#fff", fontSize: "clamp(28px, 4vw, 40px)", marginBottom: "12px" }}>
          Tentang RZONE
        </h2>
        <p style={{ color: "#6b5b8e", maxWidth: "480px", margin: "0 auto", lineHeight: "1.7", fontSize: "15px" }}>
          Platform rekomendasi game mobile terpercaya sejak 2026
        </p>
      </div>

      {/* About card */}
      <div style={{
        background: "rgba(255,255,255,0.04)",
        borderRadius: "20px", border: "1px solid rgba(155,93,229,0.15)",
        padding: "32px", marginBottom: "32px",
      }}>
        <h5 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: "700", color: "#9b5de5", marginBottom: "16px", fontSize: "13px", letterSpacing: "1px" }}>
          TENTANG KAMI
        </h5>
        <p style={{ color: "#a99dc8", lineHeight: "1.85", marginBottom: "16px", fontSize: "14px" }}>
         RZONE adalah website yang menyediakan rekomendasi dan informasi lengkap seputar game mobile terbaik.
         Kami hadir untuk membantu pengguna menemukan game berkualitas yang dapat dimainkan kapan saja, 
         di mana saja, bahkan tanpa koneksi internet.
        </p>
        <p style={{ color: "#a99dc8", lineHeight: "1.85", margin: 0, fontSize: "14px" }}>
          Berbagai pilihan game dari beragam kategori tersedia di sini,
          lengkap dengan rating bintang dan deskripsi singkat yang dapat membantu 
          kamu memilih game yang sesuai selera. Percayakan kebutuhan rekomendasi game kamu kepada RZONE!
        </p>
      </div>

      {/* Stats */}
      <div className="row g-3 mb-4">
        {STATS.map(({ value, label, icon }) => (
          <div key={label} className="col-6 col-md-3">
            <div style={{
              background: "rgba(155,93,229,0.08)",
              borderRadius: "16px", border: "1px solid rgba(155,93,229,0.2)",
              padding: "24px 16px", textAlign: "center",
              transition: "all 0.2s",
            }}
            onMouseEnter={e => { e.currentTarget.style.background = "rgba(155,93,229,0.15)"; e.currentTarget.style.borderColor = "rgba(155,93,229,0.4)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "rgba(155,93,229,0.08)"; e.currentTarget.style.borderColor = "rgba(155,93,229,0.2)"; }}
            >
              <div style={{ fontSize: "24px", marginBottom: "8px" }}>{icon}</div>
              <div style={{ fontFamily: "'Poppins', sans-serif", fontWeight: "800", color: "#fff", fontSize: "24px", marginBottom: "4px" }}>{value}</div>
              <div style={{ color: "#6b5b8e", fontSize: "12px", fontFamily: "'Poppins', sans-serif", fontWeight: "600" }}>{label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Team */}
      <div style={{
        background: "rgba(255,255,255,0.04)",
        borderRadius: "20px", border: "1px solid rgba(155,93,229,0.15)",
        padding: "32px",
      }}>
        <h5 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: "700", color: "#9b5de5", marginBottom: "24px", fontSize: "13px", letterSpacing: "1px" }}>
          TIM KAMI
        </h5>
        <div className="row g-3">
          {TEAM.map(({ emoji, role, desc }) => (
            <div key={role} className="col-md-4">
              <div style={{
                background: "rgba(155,93,229,0.06)",
                borderRadius: "14px", border: "1px solid rgba(155,93,229,0.12)",
                padding: "20px", textAlign: "center",
              }}>
                <div style={{ fontSize: "36px", marginBottom: "10px" }}>{emoji}</div>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontWeight: "700", color: "#fff", marginBottom: "8px", fontSize: "14px" }}>{role}</div>
                <div style={{ color: "#6b5b8e", fontSize: "12px", lineHeight: "1.6" }}>{desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
    <style>{`@keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }`}</style>
  </div>
);

export default AboutPage;
