import { DemoBanner } from "@/components/layout/DemoBanner";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { About } from "@/features/about/components/About";
import { ClosingCta } from "@/features/home/components/ClosingCta";
import { Hero } from "@/features/home/components/Hero";
import { Locations } from "@/features/locations/components/Locations";
import { Rhino } from "@/features/rhino/components/Rhino";
import { Treatments } from "@/features/treatments/components/Treatments";
import { clinicJsonLd } from "@/lib/structured-data";

export default function HomePage() {
  return (
    <>
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      <DemoBanner />
      <SiteHeader />
      <main id="conteudo">
        <Hero />
        <About />
        <Rhino />
        <Treatments />
        <Locations />
        <ClosingCta />
      </main>
      <SiteFooter />
      <MobileActionBar />
      <script
        type="application/ld+json"
        // JSON.stringify of our own static data; "<" escaped so it can never close the tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicJsonLd()).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
