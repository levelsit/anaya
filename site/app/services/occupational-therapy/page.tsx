import type { Metadata } from "next";
import ServiceAccessSection from "./_components/service-access-section";
import ServiceFeaturesSection from "./_components/service-features-section";
import OtherServicesCarousel from "@/components/other-services-carousel";
import BlogsSection from "@/components/blogs-sections";
import HeroSection from "./_components/hero-section";
import CtaSection from "./_components/cta-section";

const title = "Occupational Therapy Services | NDIS Daily Living Skills";
const description = "Helping children, teens and adults build skills for everyday life. NDIS registered occupational therapy services across Australia.";

export const metadata: Metadata = {
  title: title,
  description: description,
  keywords: [
    "occupational therapy",
    "OT",
    "occupational therapist",
    "functional capacity assessment",
    "FCA",
    "daily living skills",
    "independence training",
    "NDIS occupational therapy",
    "pediatric OT",
    "adult OT",
    "Australia",
    "OT Sydney",
    "OT Melbourne",
    "OT Brisbane",
    "OT Perth",
    "OT Adelaide",
    "OT Canberra",
  ],
  openGraph: {
    title: title,
    description: description,
    url: "/services/occupational-therapy",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: title,
    description: description,
  },
  alternates: {
    canonical: "/services/occupational-therapy",
  },
};

export default function OccupationalTherapyPage() {
    return (
        <div className="min-h-screen bg-white mx-4 pb-8">
          <HeroSection />
            <ServiceAccessSection />
            <ServiceFeaturesSection />
            <OtherServicesCarousel exceptServiceId={1} />
            <BlogsSection />
            <CtaSection />
        </div>
    );
}