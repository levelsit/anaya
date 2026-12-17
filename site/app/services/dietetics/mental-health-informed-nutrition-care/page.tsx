import type { Metadata } from "next";
import HeroSection from "./_components/hero-section";
import WhySection from "./_components/why-section";
import OurApproachSection from "./_components/our-approach-section";
import KeysAreaSection from "./_components/keys-area-section";
import RightSupportSection from "./_components/right-support-section";
import WhyChooseUsSection from "./_components/why-choose-us-section";
import FAQsSection, { FAQ } from "@/components/faqs-section";
import SupportingYouSection from "@/components/supporting-you-section";

const title = "Mental Health Nutrition Care for Anxiety & Depression | NDIS";
const description = "Flexible, mental health-informed nutrition support for real-life capacity. Evidence-based care for anxiety, depression, trauma, and medication effects.";

export const metadata: Metadata = {
    title: title,
    description: description,
    keywords: [
        "mental health nutrition",
        "anxiety nutrition",
        "depression nutrition",
        "trauma-informed nutrition",
        "medication nutrition support",
        "disordered eating recovery",
        "mental health dietitian",
        "NDIS dietetics",
        "mood nutrition",
        "stress nutrition",
        "Australia",
    ],
    openGraph: {
        title: title,
        description: description,
        url: "/services/dietetics/mental-health-informed-nutrition-care",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: title,
        description: description,
    },
    alternates: {
        canonical: "/services/dietetics/mental-health-informed-nutrition-care",
    },
};


export default function MentalHealthInformedNutritionCarePage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "What is mental health-informed nutrition care?",
            answer: "It's an approach that integrates nutrition science with an understanding of mental health, trauma, and emotional wellbeing to provide safe, realistic, and supportive care.",
        },
        {
            id: "2",
            question: "Can nutrition really support mental health?",
            answer: "Yes. Nutrition plays a role in brain health, mood regulation, energy levels, and cognition, and works best alongside psychological and medical care.",
        },
        {
            id: "3",
            question: "Do I need to be seeing a psychologist or psychiatrist?",
            answer: "No, but this service can complement existing mental health treatment if you are receiving it.",
        },
        {
            id: "4",
            question: "Will I be given a strict meal plan?",
            answer: "No. We prioritise flexible strategies that adapt to your capacity, preferences, and mental health needs.",
        },
        {
            id: "5",
            question: "Is this suitable if I have disordered eating?",
            answer: "Yes. Mental health-informed nutrition care is designed to avoid rigid or triggering approaches and can support recovery.",
        },
        {
            id: "6",
            question: "Is this service available through Medicare, NDIS, or private health?",
            answer: "Depending on your referral pathway and funding, services may be eligible for Medicare, NDIS, or private health rebates.",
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