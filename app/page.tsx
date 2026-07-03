import { EditorialSection } from "@/components/editorial-section";
import { HeroSection } from "@/components/hero-section";
import { ProductDetailSection } from "@/components/product-detail-section";
import { SiteFooterCta } from "@/components/site-footer-cta";
import { SiteHeader } from "@/components/site-header";
import { ValueGrid } from "@/components/value-grid";
import { siteContent } from "@/lib/site-content";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <SiteHeader />
      <HeroSection />
      <EditorialSection
        id="residences"
        title={siteContent.brandStatement.title}
        body={siteContent.brandStatement.body}
        details={["Quiet movement", "Architectural calm", "Minimal interruption"]}
      />
      <ValueGrid />
      <EditorialSection
        id="craft"
        title={siteContent.livingSpaces.title}
        body={siteContent.livingSpaces.body}
        details={siteContent.livingSpaces.details}
        reverse
      />
      <ProductDetailSection />
      <SiteFooterCta />
    </main>
  );
}
