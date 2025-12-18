"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import type { PiiField } from "./PIISelectionForm";

interface FileUploaderProps {
  selectedFields: PiiField[];
  onJobCreated: (jobId: string) => void;
}

interface UploadState {
  uploading: boolean;
  progress: number;
  message: string;
  error?: string;
  jobId?: string;
}

export function FileUploader({ selectedFields, onJobCreated }: FileUploaderProps) {
  const [state, setState] = useState<UploadState>({
    uploading: false,
    progress: 0,
    message: "CSV, JSON veya Parquet dosyalarınızı sürükleyip bırakın."
  });

  const [fileName, setFileName] = useState<string | null>(null);

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      if (!acceptedFiles.length) {
        return;
      }
      const file = acceptedFiles[0];
      setFileName(file.name);
      if (!selectedFields.length) {
        setState({
          uploading: false,
          progress: 0,
          message: "Lütfen anonimleştirmek istediğiniz alanları seçin.",
          error: "PII alanı seçimi gerekli."
        });
        return;
      }
      const formData = new FormData();
      formData.append("file", file);
      formData.append("fields", JSON.stringify(selectedFields));

      setState({
        uploading: true,
        progress: 10,
        message: "Dosya yükleniyor…"
      });

      try {
        const response = await fetch("/api/anonymize", {
          method: "POST",
          body: formData
        });

        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(errorText || "Yükleme başarısız.");
        }

        const data = (await response.json()) as { jobId: string; status: string };

        setState({
          uploading: false,
          progress: 100,
          message: "Dosya başarıyla yüklendi. İşlem kuyruğuna alındı.",
          jobId: data.jobId
        });
        onJobCreated(data.jobId);
      } catch (error) {
        setState({
          uploading: false,
          progress: 0,
          message: "Yükleme sırasında bir hata oluştu.",
          error: error instanceof Error ? error.message : "Bilinmeyen hata."
        });
      }
    },
    [onJobCreated, selectedFields]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple: false,
    maxFiles: 1,
    maxSize: 100 * 1024 * 1024
  });

  return (
    <div className="card" style={{ padding: "1.75rem" }}>
      <div className="pill">Yüksek hacimli anonimleştirme</div>
      <h3 style={{ margin: "1rem 0" }}>Dosyalarınızı güvenle yükleyin</h3>
      <p style={{ color: "var(--muted)", marginBottom: "1.5rem" }}>
        Yüklemeler TLS 1.3 ile şifrelenir. Veri merkezimiz ISO 27001 ve SOC 2
        uyumludur.
      </p>
      <div
        {...getRootProps()}
        className="focus-ring"
        style={{
          border: `2px dashed ${isDragActive ? "var(--primary)" : "var(--border)"}`,
          borderRadius: "16px",
          padding: "2rem",
          textAlign: "center",
          background: isDragActive ? "rgba(23, 92, 211, 0.08)" : "rgba(16, 24, 40, 0.02)",
          cursor: "pointer",
          transition: "border 0.2s ease, background 0.2s ease"
        }}
      >
        <input {...getInputProps()} />
        <div
          style={{
            width: 64,
            height: 64,
            margin: "0 auto 1rem",
            borderRadius: "20px",
            background: "linear-gradient(135deg, rgba(23,92,211,0.12), rgba(15,61,142,0.18))",
            display: "grid",
            placeItems: "center",
            color: "var(--primary)",
            fontSize: "1.5rem",
            fontWeight: 700
          }}
        >
          ⇪
        </div>
        <h4 style={{ margin: "0.5rem 0" }}>
          {isDragActive ? "Bırakın, yükleme başlasın" : "Dosyalarınızı buraya sürükleyin"}
        </h4>
        <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
          CSV, JSON, XLSX, Parquet · Maksimum 100MB · Günde 10.000 satır
        </p>
        {fileName && (
          <div
            style={{
              marginTop: "1rem",
              fontSize: "0.9rem",
              color: "var(--text)"
            }}
          >
            Seçilen dosya: <strong>{fileName}</strong>
          </div>
        )}
      </div>

      <div style={{ marginTop: "1.5rem" }}>
        <div
          style={{
            height: 8,
            borderRadius: 999,
            background: "rgba(16, 24, 40, 0.05)",
            overflow: "hidden",
            position: "relative"
          }}
        >
          <div
            style={{
              width: `${state.progress}%`,
              transition: "width 0.3s ease",
              background: "linear-gradient(135deg, var(--primary), var(--primary-dark))",
              height: "100%"
            }}
          />
        </div>
        <p
          style={{
            marginTop: "0.75rem",
            fontSize: "0.9rem",
            color: state.error ? "#d92d20" : "var(--muted)"
          }}
        >
          {state.error ? `Hata: ${state.error}` : state.message}
        </p>

        {state.jobId && (
          <div
            style={{
              marginTop: "1rem",
              background: "rgba(23, 92, 211, 0.08)",
              borderRadius: "12px",
              padding: "1rem",
              border: "1px solid rgba(23, 92, 211, 0.25)"
            }}
          >
            <strong>İşlem ID:</strong> {state.jobId}
            <p style={{ fontSize: "0.85rem", color: "var(--muted)", marginTop: "0.5rem" }}>
              Bu ID&apos;yi kullanarak işlem durumunuzu takip edebilirsiniz.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
