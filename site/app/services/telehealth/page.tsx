import type { Metadata } from "next";
import HeroSection from "./_components/hero-section";
import ServiceAccessSection from "./_components/service-access-section";
import WhyChooseUsSection from "./_components/why-choose-us";
import OtherServicesCarousel from "@/components/other-services-carousel";
import BlogsSection from "@/components/blogs-sections";
import CtaSection from "./_components/cta-section";

const title = "Telehealth Services | NDIS Online Therapy Sessions Australia";
const description = "Access to our therapists through secure online sessions. Connect with qualified allied health practitioners via telehealth across Australia.";

export const metadata: Metadata = {
  title: title,
  description: description,
  keywords: [
    "telehealth",
    "online therapy",
    "virtual therapy",
    "remote health services",
    "NDIS telehealth",
    "online occupational therapy",
    "online speech pathology",
    "online psychology",
    "online physiotherapy",
    "secure online sessions",
    "Australia",
    "Telehealth Sydney",
    "Telehealth Melbourne",
    "Telehealth Brisbane",
    "Telehealth Perth",
    "Telehealth Adelaide",
    "Telehealth Canberra",
  ],
  openGraph: {
    title: title,
    description: description,
    url: "/services/telehealth",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: title,
    description: description,
  },
  alternates: {
    canonical: "/services/telehealth",
  },
};

export default function TelehealthPage() {
    return (
        <div className="min-h-screen bg-white mx-4 pb-8">
            <HeroSection />
            <ServiceAccessSection />
            <WhyChooseUsSection />
            <OtherServicesCarousel exceptServiceId={10} />
            <BlogsSection />
            <CtaSection />
        </div>
    );
}