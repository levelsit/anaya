import type { Metadata } from "next";
import ServiceAccessSection from "./_components/service-access-section";
import ServiceFeaturesSection from "./_components/service-features-section";
import OtherServicesCarousel from "@/components/other-services-carousel";
import BlogsSection from "@/components/blogs-sections";
import HeroSection from "./_components/hero-section";
import CtaSection from "./_components/cta-section";

const title = "Physiotherapy Services | NDIS Movement Recovery Support";
const description = "Improving movement, function and recovery for people of all ages. NDIS registered physiotherapy services across Australia.";

export const metadata: Metadata = {
  title: title,
  description: description,
  keywords: [
    "physiotherapy",
    "physiotherapist",
    "physical therapy",
    "rehabilitation",
    "movement therapy",
    "pain management",
    "injury recovery",
    "NDIS physiotherapy",
    "pediatric physiotherapy",
    "adult physiotherapy",
    "Australia",
    "Physiotherapy Sydney",
    "Physiotherapy Melbourne",
    "Physiotherapy Brisbane",
    "Physiotherapy Perth",
    "Physiotherapy Adelaide",
    "Physiotherapy Canberra",
  ],
  openGraph: {
    title: title,
    description: description,
    url: "/services/physiotherapy",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: title,
    description: description,
  },
  alternates: {
    canonical: "/services/physiotherapy",
  },
};

export default function PhysiotherapyPage() {
    return (
        <div className="min-h-screen bg-white mx-4 pb-8">
            <HeroSection />
            <ServiceAccessSection />
            <ServiceFeaturesSection />
            <OtherServicesCarousel exceptServiceId={5} />
            <BlogsSection />
            <CtaSection />
        </div>
    );
}