import { useState } from "react";

// FIX: tambah validasi email format
const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const CONTACTS = [
  { icon: "f", label: "Email", value: "ridhodwinurfahrizal@gmail.com" },
  { icon: "t", label: "WhatsApp", value: "+62 882-0030-61082" },
  { icon: "ig", label: "Instagram", value: "ridhodwinurf_" },
];

const ContactPage = () => {
  const [form,   setForm]   = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent,   setSent]   = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim())            e.name    = "Nama harus diisi";
    if (!form.email.trim())           e.email   = "Email harus diisi";
    else if (!isValidEmail(form.email)) e.email  = "Format email tidak valid";
    if (!form.message.trim())         e.message = "Pesan harus diisi";
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) return;
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setErrors({});
    setTimeout(() => setSent(false), 5000);
  };

  const inputStyle = (hasError) => ({
    width: "100%", background: "rgba(255,255,255,0.05)",
    border: `1px solid ${hasError ? "rgba(239,68,68,0.6)" : "rgba(155,93,229,0.25)"}`,
    color: "#e8deff", borderRadius: "12px", padding: "13px 16px", fontSize: "14px",
    outline: "none", fontFamily: "'Poppins', sans-serif", transition: "border-color 0.2s",
    boxSizing: "border-box",
  });

  const labelStyle = { color: "#8b7fb0", fontSize: "13px", fontFamily: "'Poppins', sans-serif", fontWeight: "600", display: "block", marginBottom: "8px", letterSpacing: "0.3px" };
  const errorStyle = { color: "#f87171", fontSize: "12px", marginTop: "6px", display: "block" };

  return (
    <div style={{
      minHeight: "100vh",
      background: "radial-gradient(ellipse 80% 40% at 50% -5%, rgba(155,93,229,0.15) 0%, transparent 55%), #07000f",
      paddingTop: "80px",
    }}>
      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "40px 24px" }}>
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <h2 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: "800", color: "#fff", fontSize: "clamp(28px, 4vw, 40px)", marginBottom: "8px" }}>
            Hubungi Kami
          </h2>
          <p style={{ color: "#6b5b8e", fontSize: "15px" }}>Ada pertanyaan atau masukan? Kami siap membantu!</p>
        </div>

        <div className="row g-4">
          {/* Contact info */}
          <div className="col-md-4">
            <div style={{
              background: "rgba(255,255,255,0.04)",
              borderRadius: "20px", border: "1px solid rgba(155,93,229,0.15)",
              padding: "28px",
            }}>
              <h5 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: "700", color: "#9b5de5", marginBottom: "24px", fontSize: "13px", letterSpacing: "1px" }}>
                KONTAK KAMI
              </h5>
              {CONTACTS.map(({ icon, label, value }) => (
                <div key={label} style={{ display: "flex", gap: "14px", alignItems: "flex-start", marginBottom: "20px" }}>
                  <div style={{
                    width: "40px", height: "40px", borderRadius: "10px", flexShrink: 0,
                    background: "rgba(155,93,229,0.12)", border: "1px solid rgba(155,93,229,0.2)",
                    display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px",
                  }}>{icon}</div>
                  <div>
                    <div style={{ color: "#6b5b8e", fontSize: "11px", fontFamily: "'Poppins', sans-serif", fontWeight: "600", letterSpacing: "0.5px", marginBottom: "3px" }}>{label.toUpperCase()}</div>
                    <div style={{ color: "#c4b5fd", fontSize: "13px" }}>{value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="col-md-8">
            <div style={{
              background: "rgba(255,255,255,0.04)",
              borderRadius: "20px", border: "1px solid rgba(155,93,229,0.15)",
              padding: "32px",
            }}>
              {sent && (
                <div style={{
                  background: "rgba(34,197,94,0.12)", color: "#86efac",
                  border: "1px solid rgba(34,197,94,0.3)", borderRadius: "12px",
                  padding: "14px 18px", marginBottom: "24px", fontSize: "14px",
                  fontFamily: "'Poppins', sans-serif", fontWeight: "600",
                }}>
                  ✓ Pesan berhasil dikirim! Kami akan segera menghubungi kamu.
                </div>
              )}

              <div style={{ marginBottom: "20px" }}>
                <label style={labelStyle}>NAMA LENGKAP</label>
                <input
                  type="text" placeholder="Nama kamu"
                  value={form.name}
                  onChange={(e) => { setForm({ ...form, name: e.target.value }); setErrors({ ...errors, name: "" }); }}
                  style={inputStyle(!!errors.name)}
                  onFocus={e => !errors.name && (e.target.style.borderColor = "rgba(155,93,229,0.6)")}
                  onBlur={e => !errors.name && (e.target.style.borderColor = "rgba(155,93,229,0.25)")}
                />
                {errors.name && <span style={errorStyle}>{errors.name}</span>}
              </div>

              <div style={{ marginBottom: "20px" }}>
                <label style={labelStyle}>EMAIL</label>
                <input
                  type="email" placeholder="email@contoh.com"
                  value={form.email}
                  onChange={(e) => { setForm({ ...form, email: e.target.value }); setErrors({ ...errors, email: "" }); }}
                  style={inputStyle(!!errors.email)}
                  onFocus={e => !errors.email && (e.target.style.borderColor = "rgba(155,93,229,0.6)")}
                  onBlur={e => !errors.email && (e.target.style.borderColor = "rgba(155,93,229,0.25)")}
                />
                {errors.email && <span style={errorStyle}>{errors.email}</span>}
              </div>

              <div style={{ marginBottom: "28px" }}>
                <label style={labelStyle}>PESAN</label>
                <textarea
                  rows="5" placeholder="Tulis pesanmu di sini..."
                  value={form.message}
                  onChange={(e) => { setForm({ ...form, message: e.target.value }); setErrors({ ...errors, message: "" }); }}
                  style={{ ...inputStyle(!!errors.message), resize: "none" }}
                  onFocus={e => !errors.message && (e.target.style.borderColor = "rgba(155,93,229,0.6)")}
                  onBlur={e => !errors.message && (e.target.style.borderColor = "rgba(155,93,229,0.25)")}
                />
                {errors.message && <span style={errorStyle}>{errors.message}</span>}
              </div>

              <button onClick={handleSubmit} style={{
                width: "100%",
                background: "linear-gradient(135deg, #6a2fbf, #9b5de5)",
                color: "#fff", border: "none", borderRadius: "12px",
                padding: "15px", fontSize: "15px",
                fontFamily: "'Poppins', sans-serif", fontWeight: "700",
                cursor: "pointer", letterSpacing: "0.5px",
                transition: "all 0.2s",
                boxShadow: "0 4px 20px rgba(155,93,229,0.35)",
              }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 8px 30px rgba(155,93,229,0.55)"; e.currentTarget.style.transform = "translateY(-1px)"; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = "0 4px 20px rgba(155,93,229,0.35)"; e.currentTarget.style.transform = "translateY(0)"; }}
              >
                Kirim Pesan →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
