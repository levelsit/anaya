

import type { Metadata } from "next";
import HeroSection from "./_components/hero-section";
import CareersSection from "./_components/careers-section";
import CtaSection from "./_components/cta-section";

const title = "Careers | Allied Health Opportunities | Anaya Therapy";
const description = "Join the Anaya Therapy team and make a difference in the lives of children and families. Explore exciting career opportunities in therapy, support services, and healthcare. NDIS registered provider.";

export const metadata: Metadata = {
  title: title,
  description: description,
  keywords: [
    "careers",
    "job opportunities",
    "therapy jobs",
    "healthcare careers",
    "NDIS jobs",
    "paediatric therapy",
    "occupational therapy",
    "speech therapy",
    "physiotherapy",
    "key worker jobs",
    "exercise physiology jobs",
    "allied health careers",
    "Australia",
  ],
  openGraph: {
    title: title,
    description: description,
    url: "/careers",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: title,
    description: description,
  },
  alternates: {
    canonical: "/careers",
  },
};

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-white pb-8">
      <div className="mx-4 md:mx-10">
        <HeroSection />
        <CareersSection />
        <CtaSection />
      </div>
    </div>
  );
}