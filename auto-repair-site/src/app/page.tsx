import type { Metadata } from "next";
import { HeroSection } from "@/components/widgets/hero-section";
import { ServicesSection } from "@/components/widgets/services-section";
import { DiagnosticConfidenceStrip } from "@/components/widgets/diagnostic-confidence-strip";
import { ProfessionalFacilitySection } from "@/components/widgets/professional-facility-section";
import { ProcessTimelineSection } from "@/components/widgets/process-timeline-section";
import { ModernVehiclesSection } from "@/components/widgets/modern-vehicles-section";
import { AfterHoursDropOff } from "@/components/widgets/after-hours-dropoff";
import { TrustBar } from "@/components/widgets/trust-bar";
import { AboutSection } from "@/components/widgets/about-section";
import { TestimonialsSection } from "@/components/widgets/testimonials-section";
import { WhatWeDontDoSection } from "@/components/widgets/what-we-dont-do-section";
import { FinalCtaBand } from "@/components/widgets/final-cta-band";
import { ServiceAreasSection } from "@/components/widgets/service-areas-section";
import { getHomepageSchema, serializeSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    absolute: "Auto Repair in Missoula | Clear Answers | Benchmark",
  },
  description: "Auto repair and diagnostics in Missoula. Benchmark explains the findings, repair options and costs so you can decide what work to approve.",
  openGraph: {
    title: "Auto Repair in Missoula | Clear Answers | Benchmark",
    description: "Auto repair and diagnostics in Missoula. Benchmark explains the findings, repair options and costs so you can decide what work to approve.",
    url: "https://www.benchmarkmissoula.com/",
    siteName: "Benchmark Automotive Service",
    locale: "en_US",
    type: "website",
  },
  alternates: {
    canonical: "https://www.benchmarkmissoula.com/",
  },
};

export default function Home() {
  const schema = getHomepageSchema();

  return (
    <article className="flex flex-col min-h-[100dvh]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeSchema(schema) }}
      />
      <HeroSection />
      <ServicesSection />
      <DiagnosticConfidenceStrip />
      <ProfessionalFacilitySection />
      <ProcessTimelineSection />
      <ModernVehiclesSection />
      <TestimonialsSection />
      <AfterHoursDropOff />
      <TrustBar />
      <AboutSection />
      <WhatWeDontDoSection />
      <ServiceAreasSection />
      <FinalCtaBand />
    </article>
  );
}
