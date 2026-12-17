import type { Metadata } from "next";
import HeroSection from "./_components/hero-section";
import ServicesSection from "./_components/services-section";
import OurTeamIsReadySection from "./_components/our-team-is-ready-section";

const title = "Our Services | Allied Health Services | Anaya Therapy";

const description =
  "NDIS registered allied health services including Occupational Therapy, Speech Pathology, Psychology, Physiotherapy, Behavior Support, and Telehealth.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "NDIS services",
    "allied health services",
    "occupational therapy",
    "speech pathology",
    "psychology",
    "physiotherapy",
    "behavior support",
    "telehealth",
    "allied health assistants",
    "NDIS provider",
    "Australia",
  ],
  openGraph: {
    title,
    description,
    url: "/services",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesPage() {

  return (
    <div className="min-h-screen bg-white mx-4 md:mx-10 pb-8">
      <HeroSection />
      <ServicesSection />
      <OurTeamIsReadySection />
    </div>
  );
}
