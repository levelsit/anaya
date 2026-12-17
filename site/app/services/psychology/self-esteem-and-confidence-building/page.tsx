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
    title: "Self-Esteem and Confidence Building",
    description:
        "Practical support to boost confidence at any age. Our psychologists use CBT, mindfulness, and positive psychology strategies for children, teens, and adults.",
    keywords: [
        "self-esteem",
        "confidence building",
        "self-confidence",
        "self-worth",
        "confidence therapy",
        "self-esteem therapy",
        "body image",
        "social skills",
        "assertiveness",
        "positive psychology",
        "CBT therapy",
        "mindfulness",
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
        title: "Self-Esteem and Confidence Building | Anaya Therapy",
        description:
            "Practical support to boost confidence at any age. Evidence-based interventions using CBT, mindfulness, and positive psychology strategies.",
        url: "/services/psychology/self-esteem-and-confidence-building",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Self-Esteem and Confidence Building | Anaya Therapy",
        description:
            "Practical support to boost confidence at any age. Evidence-based interventions using CBT, mindfulness, and positive psychology strategies.",
    },
    alternates: {
        canonical: "/services/psychology/self-esteem-and-confidence-building",
    },
};


export default function SelfEsteemAndConfidenceBuildingPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "What age groups can benefit from confidence building?",
            answer: "Support is available for children, teens, and adults, tailored to developmental needs.",
        },
        {
            id: "2",
            question: "How long does confidence building support take?",
            answer: "Timeframes vary, but many clients notice improvement within 6–10 sessions.",
        },
        {
            id: "3",
            question: "Is this support only for people with low self-esteem?",
            answer: "No, anyone looking to strengthen confidence and personal skills can benefit.",
        },
        {
            id: "4",
            question: "What strategies are used to improve self-esteem?",
            answer: "Techniques include cognitive-behavioural strategies, mindfulness, positive reinforcement, and practical skill development.",
        },
        {
            id: "5",
            question: "Can this be done online?",
            answer: "Yes, we offer flexible telehealth sessions to suit your schedule.",
        },
        {
            id: "6",
            question: "How is progress measured?",
            answer: "We set personalised goals and track improvements in confidence, self-esteem, and life participation.",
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