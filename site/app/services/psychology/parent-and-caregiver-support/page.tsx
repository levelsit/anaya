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
    title: "Parent and Caregiver Support",
    description:
        "Evidence-based guidance to support families. Our psychologists help parents and caregivers manage stress, improve communication, and respond to behavioural and emotional needs.",
    keywords: [
        "parent support",
        "caregiver support",
        "parenting support",
        "parent training",
        "caregiver training",
        "behaviour management",
        "parenting strategies",
        "caregiver stress",
        "caregiver burnout",
        "family support",
        "parent-child communication",
        "emotional regulation support",
        "psychology services",
        "mental health support",
        "NDIS psychology",
        "Medicare psychology",
        "family therapy",
        "parenting guidance",
        "Australia",
        "Melbourne",
        "Sydney",
    ],
    openGraph: {
        title: "Parent and Caregiver Support | Anaya Therapy",
        description:
            "Evidence-based guidance to support families effectively. Structured, evidence-informed strategies to help parents and caregivers manage stress and improve communication.",
        url: "/services/psychology/parent-and-caregiver-support",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Parent and Caregiver Support | Anaya Therapy",
        description:
            "Evidence-based guidance to support families effectively. Structured, evidence-informed strategies to help parents and caregivers manage stress and improve communication.",
    },
    alternates: {
        canonical: "/services/psychology/parent-and-caregiver-support",
    },
};


export default function ParentAndCaregiverSupportPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "What is parent and caregiver support?",
            answer: "Psychological support that provides education, strategies, and guidance to help caregivers manage challenges and support family wellbeing.",
        },
        {
            id: "2",
            question: "Who can access this support?",
            answer: "Parents, foster carers, kinship carers, and other caregivers supporting children or dependents.",
        },
        {
            id: "3",
            question: "Is this only for families experiencing significant difficulties?",
            answer: "No, support can be beneficial for anyone seeking strategies to strengthen parenting skills or manage stress.",
        },
        {
            id: "4",
            question: "How long does parent support usually last?",
            answer: "Duration varies based on goals and needs; some families benefit from short-term support, while others require ongoing guidance.",
        },
        {
            id: "5",
            question: "Are sessions confidential?",
            answer: "Yes, all sessions follow strict professional confidentiality standards.",
        },
        {
            id: "6",
            question: "Can parent and caregiver support be delivered online?",
            answer: "Yes, telehealth sessions are available to provide flexible access.",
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