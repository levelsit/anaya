import type { Metadata } from "next";
import HeroSection from "./_components/hero-section";
import WhySection from "./_components/why-section";
import OurApproachSection from "./_components/our-approach-section";
import KeysAreaSection from "./_components/keys-area-section";
import RightSupportSection from "./_components/right-support-section";
import WhyChooseUsSection from "./_components/why-choose-us-section";
import FAQsSection, { FAQ } from "@/components/faqs-section";
import SupportingYouSection from "@/components/supporting-you-section";

const title = "Gut and Digestive Health Nutrition Care for IBS & Reflux";
const description = "Personalised nutrition support to improve digestion, gut health, and daily comfort. Evidence-based strategies for IBS, reflux, and digestive issues.";

export const metadata: Metadata = {
    title: title,
    description: description,
    keywords: [
        "gut health",
        "digestive health",
        "IBS nutrition",
        "irritable bowel syndrome",
        "reflux dietitian",
        "food intolerances",
        "digestive dietitian",
        "NDIS dietetics",
        "gut microbiome",
        "digestive symptoms",
        "Australia",
    ],
    openGraph: {
        title: title,
        description: description,
        url: "/services/dietetics/gut-and-digestive-health",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: title,
        description: description,
    },
    alternates: {
        canonical: "/services/dietetics/gut-and-digestive-health",
    },
};


export default function GutAndDigestiveHealthPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "Can a dietitian help with gut and digestive issues?",
            answer: "Yes. Dietitians are trained to assess digestive symptoms and provide evidence-based nutrition strategies to support gut health.",
        },
        {
            id: "2",
            question: "Is this service suitable for IBS?",
            answer: "Yes. We provide structured, evidence-based support for IBS tailored to your symptoms and lifestyle.",
        },
        {
            id: "3",
            question: "Will I need to eliminate lots of foods?",
            answer: "Not necessarily. Our goal is to reduce symptoms while keeping your diet as varied and nutritionally balanced as possible.",
        },
        {
            id: "4",
            question: "Do I need a diagnosis to access gut health support?",
            answer: "No. You don't need a formal diagnosis to benefit from dietetic support for digestive symptoms.",
        },
        {
            id: "5",
            question: "Is gut and digestive health dietetics covered by Medicare or private health?",
            answer: "Depending on your referral and cover, services may be eligible for Medicare, NDIS, or private health rebates.",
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