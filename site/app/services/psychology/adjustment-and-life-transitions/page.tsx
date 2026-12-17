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
    title: "Adjustment and Life Transitions",
    description:
        "Supporting individuals to navigate change with confidence and resilience. Our psychologists provide tailored, evidence-based strategies for all ages during major life transitions.",
    keywords: [
        "adjustment support",
        "life transitions",
        "change management",
        "stress during transitions",
        "resilience building",
        "coping strategies",
        "emotional regulation",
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
        title: "Adjustment and Life Transitions | Anaya Therapy",
        description:
            "Supporting individuals to navigate change with confidence and resilience. Tailored, evidence-based psychology support for major life transitions.",
        url: "/services/psychology/adjustment-and-life-transitions",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Adjustment and Life Transitions | Anaya Therapy",
        description:
            "Supporting individuals to navigate change with confidence and resilience. Tailored, evidence-based psychology support for major life transitions.",
    },
    alternates: {
        canonical: "/services/psychology/adjustment-and-life-transitions",
    },
};

export default function AdjustmentAndLifeTransitionsPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "What does support for adjustment and life transitions involve?",
            answer: "Structured assessment, evidence-based interventions, and practical strategies to manage change effectively.",
        },
        {
            id: "2",
            question: "Who can benefit from this support?",
            answer: "Children, adolescents, and adults experiencing major life transitions or challenges adapting to change.",
        },
        {
            id: "3",
            question: "Will this support involve family or carers?",
            answer: "Yes, we work collaboratively to provide guidance and consistency across environments.",
        },
        {
            id: "4",
            question: "How long does support usually last?",
            answer: "The duration is tailored to individual needs, the complexity of transitions, and your goals.",
        },
        {
            id: "5",
            question: "Can this service be funded through the NDIS?",
            answer: "Yes, psychology support for adjustment and life transitions may be funded when aligned with NDIS goals.",
        },
        {
            id: "6",
            question: "Will strategies taught be practical for everyday life?",
            answer: "Absolutely. Our focus is on real-world application for long-term adjustment and resilience.",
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
                <SupportingYouSection
                    title="Navigate life changes with confidence"
                    description="Book a consultation with our psychology team to get started."
                />
            </div>
        </div>
    );
}
