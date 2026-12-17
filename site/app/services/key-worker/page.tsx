import type { Metadata } from "next";
import HeroSection from "./_components/hero-section";
import ServiceAccessSection from "./_components/service-access-section";
import WhatIsKeyworkerModelSection from "./_components/what-is-keyworker-model-section";
import ServiceFeaturesSection from "./_components/service-features-section";
import HowCanKeyWorkerSupportYouSection from "./_components/how-can-key-worker-support-you-section";
import OtherServicesCarousel from "@/components/other-services-carousel";
import BlogsSection from "@/components/blogs-sections";
import CtaSection from "./_components/cta-section";

const title = "Key Worker Services | NDIS Early Intervention Support AU";
const description = "Offering one trusted point of contact for families with children 9-years-old and under. NDIS registered key worker services across Australia.";

export const metadata: Metadata = {
  title: title,
  description: description,
  keywords: [
    "key worker",
    "key worker model",
    "early childhood intervention",
    "ECI",
    "family-centred care",
    "collaborative therapy",
    "integrated intervention",
    "paediatric support",
    "child development",
    "NDIS key worker",
    "Australia",
    "Key Worker Sydney",
    "Key Worker Melbourne",
    "Key Worker Brisbane",
    "Key Worker Perth",
    "Key Worker Adelaide",
    "Key Worker Canberra",
  ],
  openGraph: {
    title: title,
    description: description,
    url: "/services/key-worker",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: title,
    description: description,
  },
  alternates: {
    canonical: "/services/key-worker",
  },
};

export default function KeyWorkerPage() {
  return (
    <div className="min-h-screen bg-white pb-8">
      <div className="mx-4 md:mx-10">
        <HeroSection />
        <ServiceAccessSection />
        <WhatIsKeyworkerModelSection />
        <ServiceFeaturesSection />
        <HowCanKeyWorkerSupportYouSection />
        <OtherServicesCarousel exceptServiceId={8} />
        <BlogsSection />
        <CtaSection />
      </div>
    </div>
  );
}