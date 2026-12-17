import type { Metadata } from "next";
import CtaSection from "./_components/cta-section";
import GetStartedSection from "./_components/get-started-section";
import HeroSection from "./_components/hero-section";

const title = "How It Works | Anaya Therapy";

const description =
    "See how Anaya Therapy works: referral, assessment, a personalised therapy plan, and ongoing NDIS telehealth support—simple steps to get started in Australia.";

export const metadata: Metadata = {
    title,
    description,
    keywords: [
        "how it works",
        "Anaya Therapy",
        "NDIS referral",
        "allied health process",
        "telehealth therapy",
        "therapy plan",
        "NDIS Australia",
        "referral to therapy",
        "occupational therapy NDIS",
        "speech pathology NDIS",
    ],
    openGraph: {
        title,
        description,
        url: "/how-it-works",
        type: "website",
        siteName: "Anaya Therapy",
    },
    twitter: {
        card: "summary_large_image",
        title,
        description,
    },
    alternates: {
        canonical: "/how-it-works",
    },
};

export default function HowItWorks() {
    return (
        <div className="min-h-screen bg-white pb-8">
            <div className="mx-4 md:mx-10">
                <HeroSection />
                <GetStartedSection />
                <CtaSection />
            </div>
        </div>
    );
}