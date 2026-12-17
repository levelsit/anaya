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
    title: "Strength, Fitness & Conditioning Programs",
    description:
        "Personalised strength, fitness and conditioning programs to enhance performance, resilience and long-term wellbeing. NDIS-registered provider.",
    keywords: [
        "strength training",
        "fitness programs",
        "conditioning programs",
        "exercise physiology",
        "strength building",
        "cardiovascular fitness",
        "mobility training",
        "functional conditioning",
        "performance enhancement",
        "injury prevention",
        "NDIS strength training",
        "exercise physiologist",
        "resilience building",
        "athletic performance",
        "movement quality",
        "progressive loading",
        "functional capacity",
        "fitness coaching",
        "wellbeing",
        "Australia",
        "Melbourne",
        "Sydney",
    ],
    openGraph: {
        title: "Strength, Fitness & Conditioning Programs | Anaya Therapy",
        description:
            "Personalised strength, fitness and conditioning programs to enhance performance, resilience and long-term wellbeing.",
        url: "/services/exercise-physiology/strength-fitness-and-conditioning-programs",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Strength, Fitness & Conditioning Programs | Anaya Therapy",
        description:
            "Personalised strength, fitness and conditioning programs to enhance performance, resilience and long-term wellbeing.",
    },
    alternates: {
        canonical: "/services/exercise-physiology/strength-fitness-and-conditioning-programs",
    },
};


export default function StrengthFitnessAndConditioningProgramsPage() {
                                const faqs: FAQ[] = [
        {
            id: "1",
            question: "What is the difference between strength training and conditioning?",
            answer: "Strength training focuses on muscle force and power, while conditioning improves cardiovascular endurance and overall energy capacity — both are integrated in personalised programs.",
        },
        {
            id: "2",
            question: "How often should I do strength and conditioning sessions?",
            answer: "Frequency varies by individual goals and fitness levels but typically ranges from 2–4 sessions per week under professional guidance.",
        },
        {
            id: "3",
            question: "Can this support help with injury recovery?",
            answer: "Yes — exercise physiology programs are tailored to safely guide you through recovery while strengthening areas of weakness to prevent re-injury.",
        },
        {
            id: "4",
            question: "Is personal fitness experience needed?",
            answer: "No. Programs are designed for all ability levels, from beginners to advanced.",
        },
        {
            id: "5",
            question: "Do I need referrals or GP involvement?",
            answer: "Referrals aren't always necessary, but collaboration with your GP or specialist is recommended if you have complex medical conditions.",
        },
        {
            id: "6",
            question: "Is this service funded through the NDIS?",
            answer: "Yes — strength, fitness and conditioning support may be covered under NDIS capacity building and functional supports when aligned with your goals.",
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