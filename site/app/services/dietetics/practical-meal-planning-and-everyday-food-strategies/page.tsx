import type { Metadata } from "next";
import HeroSection from "./_components/hero-section";
import WhySection from "./_components/why-section";
import OurApproachSection from "./_components/our-approach-section";
import KeysAreaSection from "./_components/keys-area-section";
import RightSupportSection from "./_components/right-support-section";
import WhyChooseUsSection from "./_components/why-choose-us-section";
import FAQsSection, { FAQ } from "@/components/faqs-section";
import SupportingYouSection from "@/components/supporting-you-section";

const title = "Practical Meal Planning and Everyday Food Strategies";
const description = "Simple, practical food strategies that make everyday eating easier. Real-life meal planning support for busy schedules and low capacity.";

export const metadata: Metadata = {
    title: title,
    description: description,
    keywords: [
        "meal planning",
        "food strategies",
        "meal prep",
        "grocery planning",
        "budget meal planning",
        "low effort meals",
        "meal planning dietitian",
        "NDIS dietetics",
        "decision fatigue",
        "practical nutrition",
        "Australia",
    ],
    openGraph: {
        title: title,
        description: description,
        url: "/services/dietetics/practical-meal-planning-and-everyday-food-strategies",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: title,
        description: description,
    },
    alternates: {
        canonical: "/services/dietetics/practical-meal-planning-and-everyday-food-strategies",
    },
};


export default function PracticalMealPlanningAndEverydayFoodStrategiesPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "Is this service suitable if I don't like meal prepping?",
            answer: "Yes. We focus on flexible planning and low-effort strategies, not batch cooking unless it suits you.",
        },
        {
            id: "2",
            question: "Will I get a strict meal plan?",
            answer: "No. You'll receive adaptable frameworks and ideas rather than rigid plans.",
        },
        {
            id: "3",
            question: "Can this help if I'm busy or have low energy?",
            answer: "Absolutely. This service is designed for real-life capacity, including busy schedules and fatigue.",
        },
        {
            id: "4",
            question: "Is this suitable for neurodivergent individuals?",
            answer: "Yes. Strategies can be adapted to support executive functioning, sensory preferences, and routines.",
        },
        {
            id: "5",
            question: "Can this support families or households with different needs?",
            answer: "Yes. We help develop strategies that work across varying preferences and schedules.",
        },
        {
            id: "6",
            question: "Is this covered by Medicare or private health?",
            answer: "Depending on your referral pathway and cover, services may be eligible for Medicare, NDIS, or private health rebates.",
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