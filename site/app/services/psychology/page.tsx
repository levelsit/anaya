import type { Metadata } from "next";
import ServiceHeroSection from "@/components/service-hero-section";
import ServiceAccessSection from "./_components/service-access-section";
import ServiceFeaturesSection from "./_components/service-features-section";
import OtherServicesCarousel from "@/components/other-services-carousel";
import BlogsSection from "@/components/blogs-sections";
import HeroSection from "./_components/hero-section";
import CtaSection from "./_components/cta-section";

const title = "Psychology Services | NDIS Mental Health Support Australia";
const description = "Providing caring, professional support for emotional wellbeing, resilience and mental health. NDIS registered psychology services across Australia.";

export const metadata: Metadata = {
  title: title,
  description: description,
  keywords: [
    "psychology",
    "psychologist",
    "mental health",
    "counselling",
    "therapy",
    "emotional wellbeing",
    "resilience",
    "NDIS psychology",
    "psychological support",
    "mental health services",
    "Australia",
    "Psychologist Sydney",
    "Psychologist Melbourne",
    "Psychologist Brisbane",
    "Psychologist Perth",
    "Psychologist Adelaide",
    "Psychologist Canberra",
  ],
  openGraph: {
    title: title,
    description: description,
    url: "/services/psychology",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: title,
    description: description,
  },
  alternates: {
    canonical: "/services/psychology",
  },
};

export default function PsychologyPage() {
    return (
        <div className="min-h-screen bg-white mx-4 pb-8">
            <HeroSection />
            <ServiceAccessSection />
            <ServiceFeaturesSection />
            <OtherServicesCarousel exceptServiceId={4} />
            <BlogsSection />
            <CtaSection />
        </div>
    );
}