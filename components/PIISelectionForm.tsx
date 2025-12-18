import type { Dispatch, SetStateAction } from "react";

const PII_OPTIONS = [
  "Ad Soyad",
  "Adres",
  "E-posta",
  "Telefon",
  "TC Kimlik No",
  "Pasaport No",
  "IBAN",
  "Kredi Kartı",
  "Doğum Tarihi",
  "Konum Verisi"
] as const;

export type PiiField = (typeof PII_OPTIONS)[number];

interface PIISelectionFormProps {
  selected: PiiField[];
  setSelected: Dispatch<SetStateAction<PiiField[]>>;
}

export function PIISelectionForm({ selected, setSelected }: PIISelectionFormProps) {
  const toggle = (option: PiiField) => {
    setSelected((prev) =>
      prev.includes(option)
        ? prev.filter((item) => item !== option)
        : [...prev, option]
    );
  };

  return (
    <div className="card" style={{ padding: "1.75rem" }}>
      <div className="pill">PII Seçimi</div>
      <h3 style={{ margin: "1rem 0" }}>Anonimleştirmek istediğiniz veri alanları</h3>
      <p style={{ color: "var(--muted)", marginBottom: "1.5rem" }}>
        Her veri tipi için otomatik algılama ve maskelenmiş çıktı üretimi.
      </p>
      <div
        className="grid two"
        role="group"
        aria-label="Anonimleştirilecek PII alanları"
      >
        {PII_OPTIONS.map((option) => {
          const isSelected = selected.includes(option);
          return (
            <button
              key={option}
              type="button"
              onClick={() => toggle(option)}
              className="focus-ring"
              style={{
                borderRadius: "12px",
                border: isSelected ? "2px solid var(--primary)" : "1px solid var(--border)",
                background: isSelected ? "rgba(23,92,211,0.08)" : "white",
                padding: "1rem",
                textAlign: "left",
                display: "flex",
                flexDirection: "column",
                gap: "0.5rem",
                cursor: "pointer",
                transition: "border 0.2s ease, transform 0.2s ease",
                transform: isSelected ? "translateY(-2px)" : "translateY(0)"
              }}
            >
              <span style={{ fontWeight: 600 }}>{option}</span>
              <span style={{ fontSize: "0.85rem", color: "var(--muted)" }}>
                {isSelected
                  ? "Anonimleştirme kuyruğuna eklenecek."
                  : "Anonimleştirme kapsamına dahil etmek için seçin."}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
