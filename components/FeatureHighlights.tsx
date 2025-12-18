const FEATURES = [
  {
    title: "YZ Destekli Desen Tanıma",
    description:
      "Yapılandırılmış ve yapılandırılmamış verilerde PII tespiti için hibrit NLP modelleri.",
    metric: "97.8%",
    metricLabel: "Hassas veri doğruluk oranı"
  },
  {
    title: "Uyarlanabilir Maskelenmiş Çıktı",
    description:
      "Regülasyon ihtiyaçlarına göre değişen maskeleme, tokenize etme veya sentetik veri üretimi.",
    metric: "<3 dk",
    metricLabel: "Ortalama işleme süresi"
  },
  {
    title: "Denetlenebilirlik ve İzleme",
    description:
      "TDPS, KVKK ve GDPR kapsamında tam audit log, rol bazlı erişim ve veri saklama politikaları.",
    metric: "SOC2",
    metricLabel: "A Tipi ve ISO 27001 uyumu"
  }
];

export function FeatureHighlights() {
  return (
    <section id="features" className="container" style={{ marginTop: "5rem" }}>
      <div style={{ textAlign: "center", marginBottom: "3rem" }}>
        <div className="pill">Öne Çıkan Özellikler</div>
        <h2 style={{ fontSize: "2.5rem", marginTop: "1rem", marginBottom: "1rem" }}>
          YZ ile güçlendirilmiş veri anonimleştirme katmanı
        </h2>
        <p style={{ color: "var(--muted)", maxWidth: 640, margin: "0 auto" }}>
          Global regülasyonlara uyum sağlamak için otomatikleştirilmiş veri işleme,
          denetim ve raporlama modülleri bir arada.
        </p>
      </div>
      <div className="grid two">
        {FEATURES.map((feature) => (
          <div
            key={feature.title}
            className="card"
            style={{ padding: "2rem", display: "grid", gap: "1rem" }}
          >
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: "16px",
                background: "linear-gradient(135deg, rgba(23,92,211,0.12), rgba(15,61,142,0.18))",
                display: "grid",
                placeItems: "center",
                fontWeight: 700,
                color: "var(--primary)"
              }}
            >
              ◆
            </div>
            <div>
              <h3 style={{ marginBottom: "0.75rem" }}>{feature.title}</h3>
              <p style={{ color: "var(--muted)" }}>{feature.description}</p>
            </div>
            <div
              style={{
                borderRadius: "12px",
                background: "rgba(23, 92, 211, 0.08)",
                padding: "1rem"
              }}
            >
              <div style={{ fontSize: "1.5rem", fontWeight: 700 }}>
                {feature.metric}
              </div>
              <div style={{ fontSize: "0.85rem", color: "var(--muted)" }}>
                {feature.metricLabel}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
