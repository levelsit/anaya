import type { Metadata } from "next";
import HeroSection from "./_components/hero-section";
import ProgramOverview from "./_components/program-overview";
import PathWayToMasterySection from "./_components/path-way-to-mastery-section";
import GraduateProgramsSupportingSection from "./_components/supporting-you-section";
import HereIsWhatYouReceiveSection from "./_components/heres-what-you-receive-section";
import RevUpYourCareerSection from "./_components/rev-up-your-career-section";

export const metadata: Metadata = {
  title: "Graduate Programs | Careers",
  description:
    "Join Anaya Therapy's Graduate Program and embark on a two-year journey of professional growth. Receive personalised mentorship, comprehensive training, and support to excel in allied health. Download our information pack today.",
  keywords: [
    "graduate programs",
    "graduate program",
    "allied health graduate program",
    "therapy graduate program",
    "healthcare graduate program",
    "NDIS graduate program",
    "mentorship program",
    "professional development",
    "career development",
    "allied health careers",
    "graduate opportunities",
    "Australia",
  ],
  openGraph: {
    title: "Graduate Programs | Anaya Therapy Careers",
    description:
      "Join Anaya Therapy's Graduate Program and embark on a two-year journey of professional growth with personalised mentorship and comprehensive training.",
    url: "/careers/graduate-programs",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Graduate Programs | Anaya Therapy Careers",
    description:
      "Join Anaya Therapy's Graduate Program and embark on a two-year journey of professional growth.",
  },
  alternates: {
    canonical: "/careers/graduate-programs",
  },
};

export default function GraduateProgramsPage() {
    return (
        <div className="min-h-screen bg-white pb-8">
            <div className="mx-4 md:mx-10">
                <HeroSection />
                <ProgramOverview />
                <PathWayToMasterySection />
            </div>
            <div>
                <HereIsWhatYouReceiveSection />
            </div>
            <div className="mx-4 md:mx-10">
                <RevUpYourCareerSection />
                <GraduateProgramsSupportingSection />
            </div>
        </div>
    );
}