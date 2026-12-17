import type { Metadata } from "next";
import HeroSection from "./_components/hero-section";
import WhySection from "./_components/why-section";
import OurApproachSection from "./_components/our-approach-section";
import KeysAreaSection from "./_components/keys-area-section";
import RightSupportSection from "./_components/right-support-section";
import WhyChooseUsSection from "./_components/why-choose-us-section";
import FAQsSection, { FAQ } from "@/components/faqs-section";
import SupportingYouSection from "@/components/supporting-you-section";

const title = "Metabolic Health and Weight Management Nutrition Support";
const description = "Evidence-based support for metabolic health, energy, and sustainable weight outcomes. Individualised nutrition strategies for long-term health.";

export const metadata: Metadata = {
    title: title,
    description: description,
    keywords: [
        "metabolic health",
        "weight management",
        "insulin resistance",
        "blood sugar regulation",
        "prediabetes nutrition",
        "metabolic dietitian",
        "NDIS dietetics",
        "cardiometabolic health",
        "hormonal health",
        "sustainable weight loss",
        "Australia",
    ],
    openGraph: {
        title: title,
        description: description,
        url: "/services/dietetics/metabolic-health-and-weight-management",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: title,
        description: description,
    },
    alternates: {
        canonical: "/services/dietetics/metabolic-health-and-weight-management",
    },
};


export default function MetabolicHealthAndWeightManagementPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "What is metabolic health-focused weight management?",
            answer: "It's an approach that prioritises blood sugar control, hormone balance, and overall metabolic function rather than restrictive dieting.",
        },
        {
            id: "2",
            question: "Will I be put on a strict diet?",
            answer: "No. We focus on sustainable, flexible strategies that fit your lifestyle and health needs.",
        },
        {
            id: "3",
            question: "Can this help with insulin resistance or prediabetes?",
            answer: "Yes. Nutrition plays a key role in supporting blood sugar regulation and metabolic health.",
        },
        {
            id: "4",
            question: "Is weight loss guaranteed?",
            answer: "No ethical provider can guarantee weight loss. Our focus is on improving metabolic markers, energy, and long-term health outcomes.",
        },
        {
            id: "5",
            question: "Do I need a referral?",
            answer: "A GP referral may be required for Medicare-funded services, but private appointments are also available.",
        },
        {
            id: "6",
            question: "Is this suitable if I've tried diets before?",
            answer: "Yes. This service is designed for people seeking a sustainable alternative to repeated dieting cycles.",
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