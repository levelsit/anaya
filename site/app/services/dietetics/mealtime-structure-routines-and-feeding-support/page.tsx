import type { Metadata } from "next";
import HeroSection from "./_components/hero-section";
import WhySection from "./_components/why-section";
import OurApproachSection from "./_components/our-approach-section";
import KeysAreaSection from "./_components/keys-area-section";
import RightSupportSection from "./_components/right-support-section";
import WhyChooseUsSection from "./_components/why-choose-us-section";
import FAQsSection, { FAQ } from "@/components/faqs-section";
import SupportingYouSection from "@/components/supporting-you-section";

const title = "Mealtime Structure Routines and Feeding Support Care";
const description = "Supportive strategies to build calm, consistent, and nourishing mealtimes. Flexible routines for feeding challenges and mealtime stress.";

export const metadata: Metadata = {
    title: title,
    description: description,
    keywords: [
        "mealtime routines",
        "feeding support",
        "mealtime structure",
        "feeding challenges",
        "mealtime stress",
        "feeding resistance",
        "feeding support dietitian",
        "NDIS dietetics",
        "neurodivergent feeding",
        "family mealtime support",
        "Australia",
    ],
    openGraph: {
        title: title,
        description: description,
        url: "/services/dietetics/mealtime-structure-routines-and-feeding-support",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: title,
        description: description,
    },
    alternates: {
        canonical: "/services/dietetics/mealtime-structure-routines-and-feeding-support",
    },
};


export default function MealtimeStructureRoutinesAndFeedingSupportPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "Who is this service suitable for?",
            answer: "This service supports children, adolescents, adults, and families experiencing feeding challenges, irregular eating, or mealtime stress.",
        },
        {
            id: "2",
            question: "Is this only for children?",
            answer: "No. While commonly used for children, mealtime structure and feeding support can benefit individuals of all ages.",
        },
        {
            id: "3",
            question: "Will this involve strict schedules or rules?",
            answer: "No. We focus on flexible routines that support nourishment without rigidity or pressure.",
        },
        {
            id: "4",
            question: "Is this suitable for neurodivergent individuals?",
            answer: "Yes. We provide neuro-affirming, sensory-aware feeding support tailored to individual needs.",
        },
        {
            id: "5",
            question: "Can this help reduce mealtime stress?",
            answer: "Yes. Our strategies are designed to support calmer, more predictable mealtimes.",
        },
        {
            id: "6",
            question: "Is this covered by Medicare or NDIS?",
            answer: "Depending on eligibility and referral pathways, services may be covered by Medicare, NDIS, or private health insurance.",
        }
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