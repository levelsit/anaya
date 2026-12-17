import type { Metadata } from "next";
import HeroSection from "./_components/hero-section";
import ServiceAccessSection from "./_components/service-access-section";
import WhyChooseUsSection from "./_components/why-choose-us";
import OtherServicesCarousel from "@/components/other-services-carousel";
import BlogsSection from "@/components/blogs-sections"; 
import CtaSection from "./_components/cta-section";

const title = "Allied Health Assistants | NDIS Therapy Support Services";
const description = "Making therapy more affordable whilst improving independence and wellbeing. Qualified Allied Health Assistants support NDIS participants across Australia.";

export const metadata: Metadata = {
  title: title,
  description: description,
  keywords: [
    "allied health assistants",
    "AHA",
    "NDIS support",
    "therapy assistance",
    "affordable therapy",
    "disability support",
    "allied health services",
    "NDIS provider",
    "Australia",
    "AHA Sydney",
    "AHA Melbourne",
    "AHA Brisbane",
    "AHA Perth",
    "AHA Adelaide",
    "AHA Canberra",
  ],
  openGraph: {
    title: title,
    description: description,
    url: "/services/allied-health-assistants",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: title,
    description: description,
  },
  alternates: {
    canonical: "/services/allied-health-assistants",
  },
};

export default function AlliedHealthAssistantsPage() {
    return (
        <div className="min-h-screen bg-white mx-4 pb-8">
            <HeroSection />
            <ServiceAccessSection />
            <WhyChooseUsSection />
            <OtherServicesCarousel exceptServiceId={9} />
            <BlogsSection />
            <CtaSection />
        </div>
    );
}