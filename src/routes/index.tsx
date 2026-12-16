import { createFileRoute } from "@tanstack/react-router";

import { HeroCarousel } from "@/components/hero-carousel";
import {
  ContactSection,
  CoverageSection,
  EmergencySection,
  FaqSection,
  HowItWorks,
  SiteFooter,
  TechnicianTrustSection,
  TrustStrip,
} from "@/components/home-sections";
import { MobileContactBar } from "@/components/mobile-contact-bar";
import { ServiceCatalog } from "@/components/service-catalog";

const description =
  "Reparación de neveras, lavadoras, cocinas y mantenimiento del hogar en Barcelona: fontanería, electricidad, pintura y pladur. Horario 8:00–20:00, urgencias 24 horas y garantía de 3 meses. Sabrás quién viene antes de abrir la puerta.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ReparaDeTodo | Reparación de electrodomésticos y hogar en Barcelona" },
      { name: "description", content: description },
      { property: "og:title", content: "ReparaDeTodo | Reparación de electrodomésticos y hogar en Barcelona" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "ReparaDeTodo",
          areaServed: "Barcelona",
          openingHoursSpecification: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
            opens: "08:00",
            closes: "20:00",
          },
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
        <TechnicianTrustSection />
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
