const MODULES = [
  {
    name: "Realtime DataGuard API",
    points: [
      "gRPC ve REST üzerinden yüksek hacimli veri akışı",
      "Geçen her veri için inline anonimleştirme ve tokenizasyon",
      "HSM destekli anahtar yönetimi ve çift katmanlı şifreleme"
    ]
  },
  {
    name: "Governance Workbench",
    points: [
      "Rol bazlı erişim, politikaya göre maskelenmiş veri görünümleri",
      "Denetim raporları, ihlal bildirim şablonları ve olay yönetimi",
      "Slack, Jira ve ServiceNow entegrasyonları"
    ]
  },
  {
    name: "Model Risk Engine",
    points: [
      "LLM kullanımlarında PII kaçak tespiti ve kayıt",
      "Maskeleme sonrası doğruluk skorları ve kalibrasyon raporları",
      "Model bazlı hassasiyet düzeyi eşik yönetimi"
    ]
  }
];

export function PlatformOverview() {
  return (
    <section id="platform" className="container" style={{ marginTop: "5rem" }}>
      <div className="card" style={{ padding: "3rem", display: "grid", gap: "2rem" }}>
        <div style={{ display: "grid", gap: "1rem" }}>
          <div className="pill">Platform Mimari Bileşenleri</div>
          <h2 style={{ fontSize: "2.25rem" }}>
            Uçtan uca kurumsal veri koruma platformu
          </h2>
          <p style={{ color: "var(--muted)", maxWidth: 720 }}>
            DataGuard AI; veri biliminden hukuk ekiplerine kadar tüm paydaşlara hizmet veren,
            modüler ve ölçeklenebilir bir platform sunar. API bazlı altyapı, gözlemlenebilirlik
            ve otomatik uyumluluk araçları ile tam entegrasyon sağlar.
          </p>
        </div>
        <div className="grid two">
          {MODULES.map((module) => (
            <div
              key={module.name}
              style={{
                borderRadius: "16px",
                border: "1px solid rgba(16, 24, 40, 0.12)",
                padding: "1.75rem",
                background: "rgba(255,255,255,0.9)",
                display: "grid",
                gap: "1rem"
              }}
            >
              <h3>{module.name}</h3>
              <ul
                style={{
                  margin: 0,
                  paddingLeft: "1.2rem",
                  display: "grid",
                  gap: "0.5rem",
                  color: "var(--muted)",
                  fontSize: "0.95rem"
                }}
              >
                {module.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
