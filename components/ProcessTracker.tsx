"use client";

import { useState } from "react";

interface JobStatusResponse {
  jobId: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  piiFields: string[];
  completionEta?: string;
  anonymizedPreview?: string;
  message?: string;
}

interface ProcessTrackerProps {
  defaultJobId?: string;
}

const STATUS_COLORS: Record<string, string> = {
  queued: "var(--muted)",
  processing: "var(--primary)",
  completed: "#12B76A",
  failed: "#D92D20"
};

export function ProcessTracker({ defaultJobId }: ProcessTrackerProps) {
  const [jobId, setJobId] = useState(defaultJobId ?? "");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<JobStatusResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchStatus = async (id: string) => {
    if (!id) {
      setError("İşlem ID'si gerekli.");
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const response = await fetch(`/api/status/${id}`);
      if (!response.ok) {
        const text = await response.text();
        throw new Error(text || "Durum sorgusu başarısız.");
      }
      const data = (await response.json()) as JobStatusResponse;
      setStatus(data);
    } catch (err) {
      setStatus(null);
      setError(err instanceof Error ? err.message : "Bilinmeyen hata oluştu.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card" style={{ padding: "1.75rem" }}>
      <div className="pill">İşlem Takibi</div>
      <h3 style={{ margin: "1rem 0" }}>İşlem ID&apos;niz ile durumu sorgulayın</h3>
      <p style={{ color: "var(--muted)", marginBottom: "1.5rem" }}>
        API çıktıları, durum değişimlerini ve anonimleştirilmiş veri ön izlemesini takip edin.
      </p>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          fetchStatus(jobId);
        }}
        style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}
      >
        <input
          value={jobId}
          onChange={(event) => setJobId(event.target.value)}
          placeholder="Örn. DGA-2394ABX"
          className="focus-ring"
          style={{
            flex: "1 1 240px",
            borderRadius: "12px",
            border: "1px solid var(--border)",
            padding: "0.85rem 1rem",
            fontSize: "0.95rem"
          }}
        />
        <button
          type="submit"
          disabled={loading}
          className="focus-ring"
          style={{
            borderRadius: "12px",
            border: "none",
            background: loading ? "var(--muted)" : "var(--primary)",
            color: "white",
            padding: "0.85rem 1.5rem",
            fontWeight: 600,
            cursor: loading ? "not-allowed" : "pointer",
            transition: "background 0.2s ease"
          }}
        >
          {loading ? "Sorgulanıyor…" : "Durumu Görüntüle"}
        </button>
      </form>
      {error && (
        <p style={{ color: "#D92D20", fontSize: "0.9rem", marginTop: "1rem" }}>
          Hata: {error}
        </p>
      )}
      {status && (
        <div
          style={{
            marginTop: "1.5rem",
            borderRadius: "12px",
            border: "1px solid rgba(16, 24, 40, 0.08)",
            padding: "1.5rem",
            background: "rgba(16, 24, 40, 0.02)"
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: "0.85rem", color: "var(--muted)" }}>İşlem ID</div>
              <div style={{ fontWeight: 600 }}>{status.jobId}</div>
            </div>
            <span
              className="badge"
              style={{
                background: "rgba(23, 92, 211, 0.08)",
                color: STATUS_COLORS[status.status] ?? "var(--primary)"
              }}
            >
              {status.status.toUpperCase()}
            </span>
          </div>
          <div
            style={{
              display: "grid",
              gap: "0.75rem",
              marginTop: "1.25rem",
              fontSize: "0.9rem"
            }}
          >
            <div>
              <strong>Seçilen Alanlar:</strong> {status.piiFields.join(", ")}
            </div>
            <div>
              <strong>Oluşturulma:</strong>{" "}
              {new Date(status.createdAt).toLocaleString("tr-TR")}
            </div>
            <div>
              <strong>Güncel Durum:</strong>{" "}
              {new Date(status.updatedAt).toLocaleString("tr-TR")}
            </div>
            {status.completionEta && (
              <div>
                <strong>Tahmini Tamamlanma:</strong> {status.completionEta}
              </div>
            )}
            {status.anonymizedPreview && (
              <div>
                <strong>Anonimleştirilmiş Ön İzleme:</strong>
                <pre
                  style={{
                    marginTop: "0.5rem",
                    background: "rgba(16, 24, 40, 0.08)",
                    padding: "1rem",
                    borderRadius: "12px",
                    overflowX: "auto"
                  }}
                >
                  {status.anonymizedPreview}
                </pre>
              </div>
            )}
            {status.message && (
              <div style={{ color: "var(--muted)" }}>{status.message}</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
