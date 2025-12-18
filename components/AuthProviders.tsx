"use client";

import { GoogleIcon } from "./icons/GoogleIcon";
import { GithubIcon } from "./icons/GithubIcon";

const providerButtonStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "0.75rem",
  borderRadius: "12px",
  border: "1px solid var(--border)",
  padding: "0.75rem 1rem",
  background: "white",
  fontWeight: 600,
  cursor: "pointer",
  transition: "box-shadow 0.2s ease, transform 0.2s ease"
};

export function AuthProviders() {
  return (
    <div className="card" style={{ padding: "1.5rem" }}>
      <div className="pill">Kurumsal Erişim</div>
      <h3 style={{ marginTop: "1rem", marginBottom: "1rem" }}>
        SSO ile güvenli giriş
      </h3>
      <p style={{ marginBottom: "1.5rem", color: "var(--muted)" }}>
        Google Workspace veya GitHub Enterprise hesaplarınızı kullanarak
        saniyeler içinde giriş yapın.
      </p>
      <div style={{ display: "grid", gap: "0.75rem" }}>
        <button
          className="focus-ring"
          style={providerButtonStyle}
          type="button"
          aria-label="Google ile giriş yap"
          onClick={() => {
            alert(
              "SSO entegrasyonu için OAuth kimlik bilgilerinizi NextAuth ile yapılandırın."
            );
          }}
        >
          <GoogleIcon />
          Google ile Devam Et
        </button>
        <button
          className="focus-ring"
          style={providerButtonStyle}
          type="button"
          aria-label="GitHub ile giriş yap"
          onClick={() => {
            alert(
              "GitHub Enterprise SSO bağlantısı için kimlik sağlayıcı ayarlarınızı yapılandırın."
            );
          }}
        >
          <GithubIcon />
          GitHub ile Devam Et
        </button>
      </div>
      <p
        style={{
          marginTop: "1.5rem",
          fontSize: "0.8rem",
          color: "var(--muted)"
        }}
      >
        *Gerçek OAuth bağlantıları için `.env` dosyanıza sağlayıcı kimlik
        bilgilerinizi ekleyin.
      </p>
    </div>
  );
}
