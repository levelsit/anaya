import type { Metadata } from "next";
import ServiceAccessSection from "./_components/service-access-section";
import ServiceFeaturesSection from "./_components/service-features-section";
import OtherServicesCarousel from "@/components/other-services-carousel";
import BlogsSection from "@/components/blogs-sections";
import HeroSection from "./_components/hero-section";
import CtaSection from "./_components/cta-section";

const title = "Dietetics Services | NDIS Nutrition Therapy Care Australia";
const description = "Evidence-based, client-centred nutrition therapy for all ages. NDIS registered dietetics services across Australia.";

export const metadata: Metadata = {
  title: title,
  description:
    description,
  keywords: [
    "dietetics",
    "dietitian",
    "nutrition therapy",
    "NDIS dietetics",
    "nutrition support",
    "metabolic health",
    "gut health",
    "paediatric nutrition",
    "meal planning",
    "Australia",
    "Dietitian Sydney",
    "Dietitian Melbourne",
    "Dietitian Brisbane",
    "Dietitian Perth",
    "Dietitian Adelaide",
    "Dietitian Canberra",
  ],
  openGraph: {
    title: title,
    description:
      description,
    url: "/services/dietetics",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: title,
    description:
      description,
  },
  alternates: {
    canonical: "/services/dietetics",
  },
};

export default function DieteticsPage() {
  return (
    <div className="min-h-screen bg-white mx-4 pb-8">
      <HeroSection />
      <ServiceAccessSection />
      <ServiceFeaturesSection />
      <OtherServicesCarousel exceptServiceId={7} />
      <BlogsSection />
      <CtaSection />
    </div>
  );
}