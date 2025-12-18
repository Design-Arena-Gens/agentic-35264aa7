const LOGOS = ["Akbank", "Garanti BBVA", "Allianz", "Siemens", "Getir", "ING"];

export function TrustLogos() {
  return (
    <section style={{ marginTop: "3rem" }}>
      <div
        className="container"
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "1.5rem",
          justifyContent: "center",
          alignItems: "center",
          color: "var(--muted)",
          fontWeight: 600
        }}
      >
        {LOGOS.map((logo) => (
          <span
            key={logo}
            style={{
              padding: "0.75rem 1.5rem",
              borderRadius: "12px",
              background: "white",
              border: "1px solid var(--border)",
              minWidth: 140,
              textAlign: "center",
              letterSpacing: "0.05em"
            }}
          >
            {logo}
          </span>
        ))}
      </div>
    </section>
  );
}
