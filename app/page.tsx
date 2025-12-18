import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { TrustLogos } from "@/components/TrustLogos";
import { AnonymizationConsole } from "@/components/AnonymizationConsole";
import { FeatureHighlights } from "@/components/FeatureHighlights";
import { ComplianceShowcase } from "@/components/ComplianceShowcase";
import { PlatformOverview } from "@/components/PlatformOverview";
import { Footer } from "@/components/Footer";

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustLogos />
        <AnonymizationConsole />
        <FeatureHighlights />
        <ComplianceShowcase />
        <PlatformOverview />
      </main>
      <Footer />
    </>
  );
}
