import type { Metadata } from "next";
import ServiceAccessSection from "./_components/service-access-section";
import ServiceFeaturesSection from "./_components/service-features-section";
import OtherServicesCarousel from "@/components/other-services-carousel";
import BlogsSection from "@/components/blogs-sections";
import HeroSection from "./_components/hero-section";   
import CtaSection from "./_components/cta-section";

const title = "Speech Pathology Services | NDIS Communication Therapy AU";
const description = "Supporting speech, language, communication and swallowing safety across all ages. NDIS registered speech pathology services across Australia.";

export const metadata: Metadata = {
  title: title,
  description: description,
  keywords: [
    "speech pathology",
    "speech therapy",
    "language therapy",
    "communication therapy",
    "swallowing therapy",
    "dysphagia",
    "speech delay",
    "language delay",
    "NDIS speech pathology",
    "pediatric speech therapy",
    "adult speech therapy",
    "Australia",
    "Speech Pathology Sydney",
    "Speech Pathology Melbourne",
    "Speech Pathology Brisbane",
    "Speech Pathology Perth",
    "Speech Pathology Adelaide",
    "Speech Pathology Canberra",
  ],
  openGraph: {
    title: title,
    description: description,
    url: "/services/speech-pathology",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: title,
    description: description,
  },
  alternates: {
    canonical: "/services/speech-pathology",
  },
};

export default function SpeechPathologyPage() {
    return (
        <div className="min-h-screen bg-white mx-4 pb-8">
            <HeroSection />
            <ServiceAccessSection />
            <ServiceFeaturesSection />
            <OtherServicesCarousel exceptServiceId={2} />
            <BlogsSection />
            <CtaSection />
        </div>
    );
}