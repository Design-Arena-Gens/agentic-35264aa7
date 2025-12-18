export function Footer() {
  return (
    <footer
      id="contact"
      style={{
        marginTop: "5rem",
        background: "var(--text)",
        color: "white",
        padding: "3rem 0"
      }}
    >
      <div className="container" style={{ display: "grid", gap: "2rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "1.5rem" }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: "1.25rem" }}>DataGuard AI</div>
            <p style={{ color: "rgba(255,255,255,0.65)", maxWidth: 360 }}>
              Kurumsal verilerinizi anonimleştirin, uyumluluğu otomatikleştirin, güvenle paylaşın.
            </p>
          </div>
          <div style={{ display: "grid", gap: "0.5rem" }}>
            <span style={{ fontWeight: 600 }}>İletişim</span>
            <a href="mailto:enterprise@dataguard.ai" style={{ color: "rgba(255,255,255,0.85)" }}>
              enterprise@dataguard.ai
            </a>
            <a href="tel:+902123456789" style={{ color: "rgba(255,255,255,0.85)" }}>
              +90 212 345 67 89
            </a>
          </div>
          <div style={{ display: "grid", gap: "0.5rem" }}>
            <span style={{ fontWeight: 600 }}>Merkez Ofis</span>
            <span style={{ color: "rgba(255,255,255,0.65)" }}>
              Levent Mah. Büyükdere Cad. No:199,<br />
              Şişli / İstanbul
            </span>
          </div>
        </div>
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.15)",
            paddingTop: "1.5rem",
            fontSize: "0.85rem",
            color: "rgba(255,255,255,0.55)",
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "1rem"
          }}
        >
          <span>© {new Date().getFullYear()} DataGuard AI. Tüm hakları saklıdır.</span>
          <span>KVKK - GDPR - CCPA Uyumlu</span>
        </div>
      </div>
    </footer>
  );
}
