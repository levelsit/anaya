import type { Metadata } from "next";
import HeroSection from "./_components/hero-section";
import WhySection from "./_components/why-section";
import OurApproachSection from "./_components/our-approach-section";
import KeysAreaSection from "./_components/keys-area-section";
import RightSupportSection from "./_components/right-support-section";
import WhyChooseUsSection from "./_components/why-choose-us-section";
import FAQsSection, { FAQ } from "@/components/faqs-section";
import SupportingYouSection from "@/components/supporting-you-section";

const title = "Neuro-Affirming Nutrition Support for Neurodivergent | NDIS";
const description = "Evidence-based, neuro-affirming nutrition care designed to support how you think, feel, and function. Tailored support for neurodivergent individuals.";

export const metadata: Metadata = {
    title: title,
    description: description,
    keywords: [
        "neuro-affirming nutrition",
        "neurodivergent nutrition",
        "ADHD nutrition",
        "autism nutrition",
        "sensory-aware nutrition",
        "trauma-informed nutrition",
        "disordered eating recovery",
        "neuro-affirming dietitian",
        "NDIS dietetics",
        "executive function nutrition",
        "sensory eating challenges",
        "Australia",
    ],
    openGraph: {
        title: title,
        description: description,
        url: "/services/dietetics/neuro-affirming-nutrition-support",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: title,
        description: description,
    },
    alternates: {
        canonical: "/services/dietetics/neuro-affirming-nutrition-support",
    },
};


export default function NeuroAffirmingNutritionSupportPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "What is neuro-affirming nutrition support?",
            answer: "Neuro-affirming nutrition support recognises neurodivergent traits as natural variations and adapts nutrition care to suit sensory needs, executive functioning, and individual capacity, without judgment or rigid rules.",
        },
        {
            id: "2",
            question: "Is neuro-affirming nutrition suitable for ADHD and autism spectrum disorder?",
            answer: "Yes. This approach is particularly supportive for people with ADHD, autism spectrum disorder, or other neurodivergent experiences, as it accounts for sensory sensitivities, routines, and fluctuating energy levels.",
        },
        {
            id: "3",
            question: "Do I need a diagnosis to access neuro-affirming nutrition support?",
            answer: "No diagnosis is required. Support is based on your experiences, needs, and goals.",
        },
        {
            id: "4",
            question: "Will I be given a strict meal plan?",
            answer: "No. We focus on flexible, realistic strategies rather than rigid meal plans, unless structure is something you find helpful.",
        },
        {
            id: "5",
            question: "Can this help with disordered eating?",
            answer: "Yes. Neuro-affirming nutrition can be a supportive option for those recovering from disordered eating, particularly when traditional approaches have felt harmful or inaccessible.",
        },
        {
            id: "6",
            question: "Is this covered by Medicare or NDIS?",
            answer: "Depending on your plan and referral pathway, services may be eligible for Medicare, NDIS, or private health rebates. Our team can help you understand your options.",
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