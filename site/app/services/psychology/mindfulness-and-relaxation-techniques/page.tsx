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
    title: "Mindfulness and Relaxation Techniques",
    description:
        "Clinically supported strategies to improve focus and calm. Our psychologists provide evidence-informed mindfulness and relaxation interventions for children, teens, and adults.",
    keywords: [
        "mindfulness",
        "relaxation techniques",
        "mindfulness training",
        "stress reduction",
        "anxiety management",
        "emotional regulation",
        "breathing techniques",
        "meditation",
        "focus and concentration",
        "sleep improvement",
        "neuro-affirming",
        "stress management",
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
        title: "Mindfulness and Relaxation Techniques | Anaya Therapy",
        description:
            "Clinically supported strategies to improve focus and calm. Structured, evidence-informed mindfulness and relaxation interventions.",
        url: "/services/psychology/mindfulness-and-relaxation-techniques",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Mindfulness and Relaxation Techniques | Anaya Therapy",
        description:
            "Clinically supported strategies to improve focus and calm. Structured, evidence-informed mindfulness and relaxation interventions.",
    },
    alternates: {
        canonical: "/services/psychology/mindfulness-and-relaxation-techniques",
    },
};


export default function MindfulnessAndRelaxationTechniquesPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "What is mindfulness in a clinical context?",
            answer: "Mindfulness is a structured, evidence-based practice that enhances awareness, attention, and emotional regulation.",
        },
        {
            id: "2",
            question: "Who can benefit from mindfulness and relaxation techniques?",
            answer: "Children, teens, and adults seeking evidence-informed strategies to manage stress, anxiety, or emotional dysregulation.",
        },
        {
            id: "3",
            question: "How long does it take to see results?",
            answer: "Clients often notice improvements in stress and focus within several sessions, depending on consistency and application.",
        },
        {
            id: "4",
            question: "Are these techniques neuro-affirming?",
            answer: "Yes, all exercises are adapted to suit neurodiverse needs and individual learning profiles.",
        },
        {
            id: "5",
            question: "Can mindfulness and relaxation be practiced online?",
            answer: "Yes, we offer flexible telehealth sessions without compromising clinical integrity.",
        },
        {
            id: "6",
            question: "Are these techniques a replacement for therapy?",
            answer: "No, they are evidence-informed interventions that complement psychological therapy or can be standalone support for stress and emotion regulation.",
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