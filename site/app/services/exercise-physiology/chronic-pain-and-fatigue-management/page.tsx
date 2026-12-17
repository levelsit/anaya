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
    title: "Chronic Pain & Fatigue Management",
    description:
        "Personalised, evidence-based exercise physiology to reduce chronic pain, improve energy, and support sustainable daily function. NDIS-registered provider.",
    keywords: [
        "chronic pain",
        "fatigue management",
        "exercise physiology",
        "chronic pain support",
        "fatigue support",
        "pain management",
        "energy improvement",
        "pacing strategies",
        "pain education",
        "fibromyalgia",
        "chronic fatigue syndrome",
        "NDIS pain support",
        "exercise physiologist",
        "pain reduction",
        "functional capacity",
        "mobility support",
        "strength training",
        "daily function",
        "quality of life",
        "Australia",
        "Melbourne",
        "Sydney",
    ],
    openGraph: {
        title: "Chronic Pain & Fatigue Management | Exercise Physiology | Anaya Therapy",
        description:
            "Personalised, evidence-based exercise physiology to reduce chronic pain, improve energy, and support sustainable daily function.",
        url: "/services/exercise-physiology/chronic-pain-and-fatigue-management",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Chronic Pain & Fatigue Management | Exercise Physiology | Anaya Therapy",
        description:
            "Personalised, evidence-based exercise physiology to reduce chronic pain, improve energy, and support sustainable daily function.",
    },
    alternates: {
        canonical: "/services/exercise-physiology/chronic-pain-and-fatigue-management",
    },
};


export default function ChronicPainAndFatigueManagementPage() {
        const faqs: FAQ[] = [
        {
            id: "1",
            question: "How can exercise help with chronic pain?",
            answer: "Exercise helps by improving strength, mobility, nervous system regulation, and pain understanding—reducing pain intensity and improving function over time.",
        },
        {
            id: "2",
            question: "What is pacing and why is it important?",
            answer: "Pacing is a strategy that balances activity and rest to prevent flare-ups of pain and fatigue, helping you build capacity safely.",
        },
        {
            id: "3",
            question: "Is this service suitable for fibromyalgia or chronic fatigue syndrome?",
            answer: "Yes—programs are tailored to your condition, tolerance, and goals, with a focus on gradual progression and self-management.",
        },
        {
            id: "4",
            question: "Can this be funded through the NDIS?",
            answer: "Yes. Chronic pain and fatigue support may be funded in your NDIS plan under capacity building or functional support categories when aligned with your goals.",
        },
        {
            id: "5",
            question: "Do I need referrals from other health professionals?",
            answer: "Referrals are not always required, but we recommend coordinating with your GP or specialist if you have complex medical needs.",
        },
        {
            id: "6",
            question: "How often do I need exercise physiology sessions?",
            answer: "Session frequency is personalised based on your needs, goals, and progress, and may change as you build capacity and confidence.",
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