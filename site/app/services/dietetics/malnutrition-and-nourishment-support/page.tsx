import type { Metadata } from "next";
import HeroSection from "./_components/hero-section";
import WhySection from "./_components/why-section";
import OurApproachSection from "./_components/our-approach-section";
import KeysAreaSection from "./_components/keys-area-section";
import RightSupportSection from "./_components/right-support-section";
import WhyChooseUsSection from "./_components/why-choose-us-section";
import FAQsSection, { FAQ } from "@/components/faqs-section";
import SupportingYouSection from "@/components/supporting-you-section";

const title = "Malnutrition and Nourishment Support Nutrition Care";
const description = "Compassionate nutrition support to restore nourishment, strength, and wellbeing. Evidence-based care for weight loss, poor appetite, and recovery.";

export const metadata: Metadata = {
    title: title,
    description: description,
    keywords: [
        "malnutrition",
        "nourishment support",
        "unintentional weight loss",
        "poor appetite",
        "clinical nutrition",
        "recovery nutrition",
        "aged care nutrition",
        "NDIS dietetics",
        "illness nutrition",
        "nutritional decline",
        "Australia",
    ],
    openGraph: {
        title: title,
        description: description,
        url: "/services/dietetics/malnutrition-and-nourishment-support",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: title,
        description: description,
    },
    alternates: {
        canonical: "/services/dietetics/malnutrition-and-nourishment-support",
    },
};


export default function MalnutritionAndNourishmentSupportPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "What is malnutrition?",
            answer: "Malnutrition occurs when the body does not receive enough energy, protein, or nutrients to maintain health, function, and recovery, and it can affect people of all body sizes.",
        },
        {
            id: "2",
            question: "Can a dietitian help with poor appetite?",
            answer: "Yes. Dietitians can provide practical strategies to improve intake, manage symptoms, and support adequate nourishment.",
        },
        {
            id: "3",
            question: "Is this service suitable for older adults?",
            answer: "Yes. We support age-related nutritional changes, unintentional weight loss, and reduced appetite.",
        },
        {
            id: "4",
            question: "Do I need a referral to access this service?",
            answer: "A referral may be required for Medicare-funded services, but private appointments are also available.",
        },
        {
            id: "5",
            question: "How quickly should malnutrition be addressed?",
            answer: "Early support and intervention is important. Addressing malnutrition promptly can prevent complications and support recovery.",
        },
        {
            id: "6",
            question: "Is malnutrition support covered by Medicare or NDIS?",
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