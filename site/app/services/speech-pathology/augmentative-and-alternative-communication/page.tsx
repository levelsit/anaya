import type { Metadata } from "next";
import HeroSection from "./_components/hero-section";
import WhySection from "./_components/why-section";
import OurApproachSection from "./_components/our-approach-section";
import KeysAreaSection from "./_components/keys-area-section";
import RightSupportSection from "./_components/right-support-section";
import FAQsSection, { FAQ } from "@/components/faqs-section";
import SupportingYouSection from "@/components/supporting-you-section";
import WhyChooseUsSection from "./_components/why-choose-us-section";

const title = "Augmentative Alternative Communication AAC Services Speech";
const description = "Supporting meaningful communication beyond spoken words. AAC assessment, therapy, and support for all ages.";

export const metadata: Metadata = {
    title: title,
    description: description,
    keywords: [
        "AAC",
        "augmentative and alternative communication",
        "AAC therapy",
        "AAC assessment",
        "speech-generating devices",
        "communication devices",
        "AAC systems",
        "picture-based communication",
        "communication boards",
        "tablet AAC apps",
        "sign language",
        "key word signing",
        "gestures",
        "non-verbal communication",
        "speech pathology",
        "speech pathologist",
        "communication support",
        "AAC for children",
        "AAC for adults",
        "NDIS AAC",
        "allied health AAC",
        "communication aids",
        "assistive communication",
        "Australia",
        "Melbourne",
        "Sydney",
    ],
    openGraph: {
        title: title,
        description: description,
        url: "/services/speech-pathology/augmentative-and-alternative-communication",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: title,
        description: description
    },
    alternates: {
        canonical: "/services/speech-pathology/augmentative-and-alternative-communication",
    },
};


export default function AugmentativeAndAlternativeCommunicationPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "What is Augmentative and Alternative Communication (AAC)?",
            answer: "AAC includes tools, systems and strategies that support communication when speech is difficult or not effective, including low-tech and high-tech options.",
        },
        {
            id: "2",
            question: "Who can benefit from AAC?",
            answer: "Children, adolescents and adults with communication challenges may benefit from AAC, regardless of diagnosis.",
        },
        {
            id: "3",
            question: "Does using AAC stop speech development?",
            answer: "No. Research shows that AAC supports and enhances communication and language development - it does not prevent speech.",
        },
        {
            id: "4",
            question: "Do I need a referral for AAC support?",
            answer: "No referral is required. You can contact Anaya Therapy directly to arrange an AAC assessment.",
        },
        {
            id: "5",
            question: "Is AAC funded by the NDIS or other options?",
            answer: "AAC therapy and devices may be funded through the NDIS, Medicare care plans, private health insurance or self-funded options. Our team can guide you through funding pathways.",
        },
        {
            id: "6",
            question: "How long does AAC support take?",
            answer: "AAC support is ongoing and evolves as communication needs change. Your speech pathologist will review progress and update recommendations regularly.",
        },
    ];
    return (
        <div className="min-h-screen bg-white pb-8">
            <div className="mx-4 md:mx-10">
                <HeroSection />
                <WhySection />
                <OurApproachSection />
            </div>
            <div>
                <KeysAreaSection />
            </div>
            <div className="mx-4 md:mx-10">
                <RightSupportSection />
                <WhyChooseUsSection />
            </div>
            <div>
                <FAQsSection faqs={faqs} showMoreLink={false} />
            </div>
            <div className="mx-4 md:mx-10">
                <SupportingYouSection />
            </div>
        </div>
    );
}