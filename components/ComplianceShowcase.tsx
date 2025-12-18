const COMPLIANCE_ITEMS = [
  {
    title: "GDPR",
    description:
      "Avrupa Birliği Genel Veri Koruma Tüzüğü kapsamında anonimleştirme, silme ve denetlenebilirlik."
  },
  {
    title: "KVKK",
    description:
      "6698 sayılı Kişisel Verileri Koruma Kanunu kapsamında veri işleme izinleri ve saklama politikaları."
  },
  {
    title: "HIPAA",
    description:
      "ABD sağlık verisi standartlarına uygun BAA sözleşmeleri, PHI maskeleme ve erişim kontrolü."
  },
  {
    title: "SOC 2 & ISO 27001",
    description:
      "Operasyonel güvenlik, loglama, risk yönetimi ve şifreleme politikalarıyla tam uyum."
  }
];

export function ComplianceShowcase() {
  return (
    <section
      id="compliance"
      style={{
        marginTop: "5rem",
        padding: "5rem 0",
        background: "linear-gradient(135deg, rgba(23,92,211,0.08), rgba(15,61,142,0.12))"
      }}
    >
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <div className="pill">Global Uyum</div>
          <h2 style={{ fontSize: "2.25rem", marginTop: "1rem", marginBottom: "1rem" }}>
            Uyumluluk gereksinimleri için tek nokta çözümleri
          </h2>
          <p style={{ color: "var(--muted)", maxWidth: 640, margin: "0 auto" }}>
            DataGuard AI; hukuk, güvenlik ve veri ekiplerinin ihtiyaç duyduğu raporlama ve
            otomasyon yeteneklerini aynı platformda sunar.
          </p>
        </div>
        <div className="grid two">
          {COMPLIANCE_ITEMS.map((item) => (
            <div
              key={item.title}
              className="gradient-border"
              style={{ borderRadius: "16px", height: "100%" }}
            >
              <div className="inner" style={{ display: "grid", gap: "0.75rem" }}>
                <span className="badge">{item.title}</span>
                <p style={{ color: "var(--muted)" }}>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
