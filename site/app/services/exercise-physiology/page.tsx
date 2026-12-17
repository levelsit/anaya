import type { Metadata } from "next";
import ServiceAccessSection from "./_components/services-access-section";
import ServiceFeaturesSection from "./_components/service-features-section";
import OtherServicesCarousel from "@/components/other-services-carousel";
import BlogsSection from "@/components/blogs-sections";
import HeroSection from "./_components/hero-section";
import CtaSection from "./_components/cta-section";

const title = "Exercise Physiology Services | NDIS Fitness Programs AU";
const description = "Designing safe, personalised exercise programs to support strength, fitness and overall health. NDIS registered exercise physiology services across Australia.";

export const metadata: Metadata = {
  title: title,
  description: description,
  keywords: [
    "exercise physiology",
    "exercise physiologist",
    "exercise programs",
    "rehabilitation",
    "chronic pain management",
    "post-surgical rehabilitation",
    "pre-surgery conditioning",
    "weight management",
    "mental health support",
    "cardiac rehabilitation",
    "diabetes management",
    "NDIS exercise physiology",
    "Australia",
    "Exercise Physiology Sydney",
    "Exercise Physiology Melbourne",
    "Exercise Physiology Brisbane",
    "Exercise Physiology Perth",
    "Exercise Physiology Adelaide",
    "Exercise Physiology Canberra",
  ],
  openGraph: {
    title: title,
    description: description,
    url: "/services/exercise-physiology",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: title,
    description: description,
  },
  alternates: {
    canonical: "/services/exercise-physiology",
  },
};

export default function ExcercisePhysiologyPage() {
  return (
    <div className="min-h-screen bg-white mx-4 pb-8">
      <HeroSection />
      <ServiceAccessSection />
      <ServiceFeaturesSection />
      <OtherServicesCarousel exceptServiceId={6} />
      <BlogsSection />
      <CtaSection />
    </div>
  );
}