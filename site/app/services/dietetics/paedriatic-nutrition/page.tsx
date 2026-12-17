import type { Metadata } from "next";
import HeroSection from "./_components/hero-section";
import WhySection from "./_components/why-section";
import OurApproachSection from "./_components/our-approach-section";
import KeysAreaSection from "./_components/keys-area-section";
import RightSupportSection from "./_components/right-support-section";
import WhyChooseUsSection from "./_components/why-choose-us-section";
import FAQsSection, { FAQ } from "@/components/faqs-section";
import SupportingYouSection from "@/components/supporting-you-section";

const title = "Paediatric Nutrition Care for Children Growth & Development";
const description = "Supportive, evidence-based nutrition care for children's growth and wellbeing. Family-centred support for fussy eating, allergies, and growth concerns.";

export const metadata: Metadata = {
    title: title,
    description: description,
    keywords: [
        "paediatric nutrition",
        "children nutrition",
        "fussy eating",
        "child growth",
        "paediatric dietitian",
        "infant feeding",
        "food allergies children",
        "NDIS dietetics",
        "neurodivergent children nutrition",
        "selective eating",
        "Australia",
    ],
    openGraph: {
        title: title,
        description: description,
        url: "/services/dietetics/paedriatic-nutrition",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: title,
        description: description,
    },
    alternates: {
        canonical: "/services/dietetics/paedriatic-nutrition",
    },
};


export default function PaediatricNutritionPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "When should I see a paediatric dietitian?",
            answer: "You may benefit from seeing a dietitian if you're concerned about your child's growth, eating patterns, allergies, or nutritional intake.",
        },
        {
            id: "2",
            question: "Can you help with fussy eating?",
            answer: "Yes. We support fussy and selective eating using gentle, evidence-based strategies that reduce stress and pressure.",
        },
        {
            id: "3",
            question: "Is this suitable for neurodivergent children?",
            answer: "Yes. We provide neuro-affirming, sensory-aware nutrition support for children with ADHD, and/or autism spectrum disorder.",
        },
        {
            id: "4",
            question: "Do I need a referral?",
            answer: "A referral is required for Medicare-funded services, but private appointments are also available.",
        },
        {
            id: "5",
            question: "What ages do you support?",
            answer: "We support children and adolescents across all developmental stages, from infancy through to adolescence.",
        },
        {
            id: "6",
            question: "Is paediatric nutrition covered by Medicare or NDIS?",
            answer: "Depending on your child's eligibility and referral pathway, services may be covered by Medicare, NDIS, or private health insurance.",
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