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
    title: "Psychometric and Psychological Assessments",
    description:
        "Assessments to support informed decisions. Our psychologists use standardised tools to evaluate cognitive functioning, emotional wellbeing, behaviour, and learning profiles.",
    keywords: [
        "psychometric assessment",
        "psychological assessment",
        "cognitive assessment",
        "learning assessment",
        "academic assessment",
        "attention assessment",
        "executive functioning assessment",
        "emotional assessment",
        "behavioural assessment",
        "adaptive functioning assessment",
        "diagnostic assessment",
        "NDIS assessment",
        "school assessment",
        "psychology assessment",
        "assessment reports",
        "psychology services",
        "mental health assessment",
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
        title: "Psychometric and Psychological Assessments | Anaya Therapy",
        description:
            "Assessments to support informed decisions. Clear, evidence-based assessments using standardised tools to evaluate cognitive functioning, emotional wellbeing, and learning profiles.",
        url: "/services/psychology/psychometric-and-psychological-assessments",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Psychometric and Psychological Assessments | Anaya Therapy",
        description:
            "Assessments to support informed decisions. Clear, evidence-based assessments using standardised tools to evaluate cognitive functioning, emotional wellbeing, and learning profiles.",
    },
    alternates: {
        canonical: "/services/psychology/psychometric-and-psychological-assessments",
    },
};


export default function PsychometricAndPsychologicalAssessmentsPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "What is a psychometric assessment?",
            answer: "A structured assessment using standardised tools to measure cognitive, emotional, behavioural, or functional abilities.",
        },
        {
            id: "2",
            question: "Who can access psychological assessments?",
            answer: "Children, adolescents, and adults can access assessments based on referral needs and goals.",
        },
        {
            id: "3",
            question: "How long does an assessment take?",
            answer: "Timeframes vary depending on assessment type but typically involve multiple sessions plus report preparation.",
        },
        {
            id: "4",
            question: "Are reports suitable for NDIS or schools?",
            answer: "Yes, reports are written to meet NDIS and educational documentation requirements where applicable.",
        },
        {
            id: "5",
            question: "Will results be explained to me?",
            answer: "Yes, feedback sessions are provided to explain findings clearly and answer questions.",
        },
        {
            id: "6",
            question: "Can assessments be conducted via telehealth?",
            answer: "Some components may be completed via telehealth; suitability depends on assessment type.",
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