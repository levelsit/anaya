import type { Metadata } from "next";
import HeroSection from "./_components/hero-section";
import WhySection from "./_components/why-section";
import OurApproachSection from "./_components/our-approach-section";
import KeysAreaSection from "./_components/keys-area-section";
import RightSupportSection from "./_components/right-support-section";
import WhyChooseUsSection from "./_components/why-choose-us-section";
import FAQsSection, { FAQ } from "@/components/faqs-section";
import SupportingYouSection from "@/components/supporting-you-section";

export const metadata: Metadata = {
    title: "Trauma-Informed Support",
    description:
        "Evidence-based, neuro-affirming trauma care. Our psychologists provide structured, trauma-informed interventions to address trauma-related symptoms and support recovery.",
    keywords: [
        "trauma-informed support",
        "trauma therapy",
        "PTSD treatment",
        "trauma recovery",
        "trauma-informed care",
        "neuro-affirming therapy",
        "emotional regulation",
        "trauma triggers",
        "trauma symptoms",
        "anxiety disorders",
        "depression treatment",
        "psychology services",
        "mental health support",
        "NDIS psychology",
        "Medicare psychology",
        "children psychology",
        "adolescent psychology",
        "adult psychology",
        "Australia",
        "Melbourne",
        "Sydney",
    ],
    openGraph: {
        title: "Trauma-Informed Support | Anaya Therapy",
        description:
            "Evidence-based, neuro-affirming care for trauma management. Structured, trauma-informed interventions using clinically validated approaches.",
        url: "/services/psychology/trauma-informed-support",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Trauma-Informed Support | Anaya Therapy",
        description:
            "Evidence-based, neuro-affirming care for trauma management. Structured, trauma-informed interventions using clinically validated approaches.",
    },
    alternates: {
        canonical: "/services/psychology/trauma-informed-support",
    },
};


export default function TraumaInformedSupportPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "What is trauma-informed support?",
            answer: "A clinical approach that recognises trauma's impact and delivers structured, safe, evidence-informed care.",
        },
        {
            id: "2",
            question: "Who can access this support?",
            answer: "Children, adolescents, and adults with trauma exposure, including ongoing or complex experiences.",
        },
        {
            id: "3",
            question: "How long does trauma-informed support usually take?",
            answer: "Duration varies based on severity, functional impact, and individual goals.",
        },
        {
            id: "4",
            question: "What techniques are used?",
            answer: "Evidence-informed strategies focus on emotional regulation, coping skills, and functional recovery.",
        },
        {
            id: "5",
            question: "Are sessions confidential?",
            answer: "Yes, all sessions comply with strict professional confidentiality standards.",
        },
        {
            id: "6",
            question: "Can this support be delivered online?",
            answer: "Yes, telehealth options are available for safe and flexible access.",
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