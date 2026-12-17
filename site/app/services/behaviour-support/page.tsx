import type { Metadata } from "next";
import ServiceHeroSection from "@/components/service-hero-section";
import ServiceAccessSection from "./_components/service-access-section";
import ServiceFeaturesSection from "./_components/service-features-section";
import OtherServicesCarousel from "@/components/other-services-carousel";
import BlogsSection from "@/components/blogs-sections";
import HeroSection from "./_components/hero-section";
import CtaSection from "./_components/cta-section";

const title = "Behaviour Support Services | NDIS Positive Strategies AU";
const description = "Developing positive, practical strategies and individualised Behaviour Support Plans. NDIS registered behavior support services across Australia.";

export const metadata: Metadata = {
  title: title,
  description: description,
  keywords: [
    "behavior support",
    "behaviour support",
    "behaviour support practitioner",
    "behaviour support plan",
    "BSP",
    "positive behavior support",
    "NDIS behavior support",
    "challenging behaviors",
    "behavior management",
    "Australia",
    "Behaviour Support Sydney",
    "Behaviour Support Melbourne",
    "Behaviour Support Brisbane",
    "Behaviour Support Perth",
    "Behaviour Support Adelaide",
    "Behaviour Support Canberra",
  ],
  openGraph: {
    title: title,
    description: description,
    url: "/services/behaviour-support",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: title,
    description: description,
  },
  alternates: {
    canonical: "/services/behaviour-support",
  },
};

export default function BehaviourSupportPage() {
    return (
        <div className="min-h-screen bg-white mx-4 pb-8">
            <HeroSection />
            <ServiceAccessSection />
            <ServiceFeaturesSection />
            <OtherServicesCarousel exceptServiceId={3} />
            <BlogsSection />
            <CtaSection />
        </div>
    );
}