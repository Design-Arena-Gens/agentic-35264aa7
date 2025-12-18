"use client";

import { AuthProviders } from "./AuthProviders";

export function Hero() {
  const requestDemo = () => {
    const target = document.getElementById("contact");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      style={{
        padding: "5rem 0 4rem",
        background:
          "radial-gradient(120% 120% at 50% 0%, rgba(23,92,211,0.16) 0%, rgba(245,247,251,1) 60%)"
      }}
    >
      <div className="container" style={{ display: "grid", gap: "2.5rem" }}>
        <div
          style={{
            display: "grid",
            gap: "1.5rem",
            maxWidth: "680px"
          }}
        >
          <div className="pill">DataGuard AI · Enterprise</div>
          <h1 style={{ fontSize: "3rem", lineHeight: 1.1, margin: 0 }}>
            Kurumsal PII Anonimleştirme ile verilerinizi güvenle dönüştürün
          </h1>
          <p style={{ color: "var(--muted)", fontSize: "1.1rem" }}>
            Global ölçekte GDPR, KVKK ve HIPAA uyumlu, YZ destekli veri anonimleştirme ve yönetişim
            platformu. Hassas verileri maskeleyin, izleyin ve güvenle paylaşın.
          </p>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <button
              className="focus-ring"
              type="button"
              onClick={requestDemo}
              style={{
                borderRadius: "12px",
                border: "none",
                background: "linear-gradient(135deg, var(--primary), var(--primary-dark))",
                color: "white",
                padding: "0.9rem 1.5rem",
                fontWeight: 600,
                cursor: "pointer",
                boxShadow: "0px 12px 25px rgba(23, 92, 211, 0.25)"
              }}
            >
              Kurumsal Demo Talep Et
            </button>
            <button
              className="focus-ring"
              type="button"
              style={{
                borderRadius: "12px",
                border: "1px solid var(--border)",
                background: "white",
                color: "var(--text)",
                padding: "0.9rem 1.5rem",
                fontWeight: 600,
                cursor: "pointer"
              }}
            >
              Platform Mimarisini İncele
            </button>
          </div>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(320px, 1fr) minmax(280px, 360px)",
            gap: "1.5rem",
            alignItems: "stretch"
          }}
        >
          <div className="card" style={{ padding: "1.75rem", display: "grid", gap: "1rem" }}>
            <span className="badge" style={{ justifySelf: "flex-start" }}>
              Güvenlik Skor Kartı
            </span>
            <div style={{ fontSize: "2.5rem", fontWeight: 700 }}>AA+</div>
            <p style={{ color: "var(--muted)" }}>
              Coğrafi replikasyon, müşteri yönetimli anahtarlar ve denetlenebilirlik.
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
                gap: "1rem"
              }}
            >
              <div style={{ background: "rgba(23,92,211,0.08)", borderRadius: "12px", padding: "1rem" }}>
                <div style={{ fontWeight: 600 }}>99.99%</div>
                <div style={{ fontSize: "0.8rem", color: "var(--muted)" }}>Hizmet kullanılabilirliği</div>
              </div>
              <div style={{ background: "rgba(18,183,106,0.12)", borderRadius: "12px", padding: "1rem" }}>
                <div style={{ fontWeight: 600 }}>0 İhlal</div>
                <div style={{ fontSize: "0.8rem", color: "var(--muted)" }}>2021-2024 denetimleri</div>
              </div>
            </div>
          </div>
          <AuthProviders />
        </div>
      </div>
    </section>
  );
}
