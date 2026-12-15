import { createFileRoute } from "@tanstack/react-router";

import { HeroCarousel } from "@/components/hero-carousel";
import {
  ContactSection,
  CoverageSection,
  EmergencySection,
  FaqSection,
  HowItWorks,
  SiteFooter,
  TrustStrip,
} from "@/components/home-sections";
import { MobileContactBar } from "@/components/mobile-contact-bar";
import { ServiceCatalog } from "@/components/service-catalog";

const description =
  "Reparación de electrodomésticos y mantenimiento del hogar en Barcelona y área metropolitana. Horario de 8:00 a 20:00 y urgencias 24 horas.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ReparaDeTodo | Reparación de electrodomésticos en Barcelona" },
      { name: "description", content: description },
      { property: "og:title", content: "ReparaDeTodo | Reparaciones en Barcelona" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HomeAndConstructionBusiness",
          name: "ReparaDeTodo",
          description,
          areaServed: ["Barcelona", "Área metropolitana de Barcelona"],
          serviceType: [
            "Reparación de electrodomésticos",
            "Reparaciones del hogar",
            "Mantenimiento del hogar",
          ],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <main>
        <HeroCarousel />
        <TrustStrip />
        <ServiceCatalog />
        <HowItWorks />
        <EmergencySection />
        <CoverageSection />
        <FaqSection />
        <ContactSection />
      </main>
      <SiteFooter />
      <MobileContactBar />
    </>
  );
}
