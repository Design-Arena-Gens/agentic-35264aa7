import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DataGuard AI | Kurumsal Veri Koruma Platformu",
  description:
    "DataGuard AI, PII anonimleştirme ve veri koruma çözümleri sunan kurumsal platform.",
  keywords: [
    "PII",
    "anonimleştirme",
    "kurumsal veri güvenliği",
    "DataGuard AI",
    "GDPR",
    "KVKK"
  ],
  openGraph: {
    title: "DataGuard AI",
    description:
      "Kurumsal ölçekte PII anonimleştirme ve veri koruma platformu.",
    url: "https://agentic-35264aa7.vercel.app",
    siteName: "DataGuard AI",
    locale: "tr_TR",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "DataGuard AI",
    description:
      "Kurumsal ölçekte PII anonimleştirme ve veri koruma platformu."
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
