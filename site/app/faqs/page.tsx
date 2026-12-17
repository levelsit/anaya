import type { Metadata } from "next";
import HeroSection from "./_components/hero-section";
import CategorizedFAQsSection from "./_components/faqs-section";

const title = "Frequently Asked Questions | Anaya Therapy";
const description = "Find answers to common questions about Anaya Therapy's allied health services, NDIS funding, referrals, and therapy sessions.";
export const metadata: Metadata = {
    title: title,
    description: description,
    keywords: [
        "FAQs",
        "frequently asked questions",
        "allied health questions",
        "occupational therapy FAQ",
        "speech pathology FAQ",
        "NDIS FAQ",
        "therapy questions",
        "allied health services",
        "referral process",
        "appointment booking",
        "NDIS funding",
        "private health insurance",
        "therapy sessions",
        "paediatric therapy",
        "adult therapy",
        "Australia",
        "Melbourne",
        "Sydney",
    ],
    openGraph: {
        title: title,
        description: description,
        url: "/faqs",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: title,
        description: description,
    },
    alternates: {
        canonical: "/faqs",
    },
};

export default function FAQsPage() {
    return (
        <div className="min-h-screen bg-white mx-4 md:mx-10 pb-8">
            <HeroSection />
            <CategorizedFAQsSection />
        </div>
    );
}
