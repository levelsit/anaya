import type { Metadata } from "next";
import HeroSection from "./_components/hero-section";
import ExploreOurPrograms from "./_components/explore-our-programs";
import SupportingYouSection from "@/components/supporting-you-section";

const title = "Programs | School Holiday Programs | Anaya Therapy";

const description =
  "Explore our engaging school holiday programs and activities designed to nurture growth, creativity, and confidence in every child. Discover fun, supervised programs that help kids learn and develop through hands-on projects, games, and adventures.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "programs",
    "school holiday programs",
    "children's programs",
    "activities for kids",
    "holiday activities",
    "NDIS programs",
    "allied health programs",
    "therapy programs",
    "Australia",
  ],
  openGraph: {
    title: "Programs | Anaya Therapy",
    description:
      "Explore our engaging school holiday programs and activities designed to nurture growth, creativity, and confidence in every child.",
    url: "/programs",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Programs | Anaya Therapy",
    description:
      "Explore our engaging school holiday programs and activities designed to nurture growth, creativity, and confidence in every child.",
  },
  alternates: {
    canonical: "/programs",
  },
};

export default function ProgramsPage() {

  return (
    <div className="min-h-screen pb-8">
      <div className="mx-4 md:mx-10">
        <HeroSection />
        <ExploreOurPrograms />
        <SupportingYouSection />
      </div>
    </div>
  );
}
