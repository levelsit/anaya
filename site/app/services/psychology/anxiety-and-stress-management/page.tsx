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
    title: "Anxiety and Stress Management",
    description:
        "Practical strategies to manage stress and anxiety. Our psychologists provide evidence-based CBT, mindfulness, and relaxation techniques tailored to your individual needs.",
    keywords: [
        "anxiety management",
        "stress management",
        "anxiety therapy",
        "stress therapy",
        "CBT therapy",
        "mindfulness",
        "relaxation techniques",
        "workplace stress",
        "social anxiety",
        "panic attacks",
        "sleep difficulties",
        "psychology services",
        "mental health support",
        "anxiety treatment",
        "stress reduction",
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
        title: "Anxiety and Stress Management | Anaya Therapy",
        description:
            "Practical strategies to manage stress and anxiety effectively. Evidence-based interventions using CBT, mindfulness, and relaxation techniques.",
        url: "/services/psychology/anxiety-and-stress-management",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Anxiety and Stress Management | Anaya Therapy",
        description:
            "Practical strategies to manage stress and anxiety effectively. Evidence-based interventions using CBT, mindfulness, and relaxation techniques.",
    },
    alternates: {
        canonical: "/services/psychology/anxiety-and-stress-management",
    },
};


export default function AnxietyAndStressManagementPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "What is the difference between stress and anxiety?",
            answer: "Stress is a response to a specific situation, while anxiety is a persistent feeling of worry or fear that can affect daily life.",
        },
        {
            id: "2",
            question: "How long does therapy for anxiety usually take?",
            answer: "Treatment varies, but many clients notice improvement within 6–12 sessions using targeted strategies.",
        },
        {
            id: "3",
            question: "Are sessions confidential?",
            answer: "Yes, all sessions are private and follow strict professional ethical standards.",
        },
        {
            id: "4",
            question: "Can children and teens access anxiety management support?",
            answer: "Absolutely. Our team works with all age groups, tailoring strategies to developmental needs.",
        },
        {
            id: "5",
            question: "What techniques are commonly used to reduce anxiety?",
            answer: "CBT, mindfulness, relaxation techniques, and goal-setting strategies are commonly used for effective anxiety management.",
        },
        {
            id: "6",
            question: "Can support be offered online?",
            answer: "Yes, we provide flexible telehealth sessions to suit your schedule.",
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