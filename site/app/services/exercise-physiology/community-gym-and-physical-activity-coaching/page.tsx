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
    title: "Community Gym & Physical Activity Coaching",
    description:
        "Personalised community gym and physical activity coaching to help you build strength, confidence and long-term health. NDIS-registered provider.",
    keywords: [
        "community gym",
        "physical activity coaching",
        "exercise physiology",
        "gym coaching",
        "fitness coaching",
        "community fitness",
        "gym training",
        "physical activity support",
        "gym independence",
        "group activities",
        "NDIS gym support",
        "exercise physiologist",
        "confidence building",
        "habit formation",
        "inclusive fitness",
        "community integration",
        "fitness motivation",
        "activity coaching",
        "wellbeing",
        "Australia",
        "Melbourne",
        "Sydney",
    ],
    openGraph: {
        title: "Community Gym & Physical Activity Coaching | Anaya Therapy",
        description:
            "Personalised community gym and physical activity coaching to help you build strength, confidence and long-term health.",
        url: "/services/exercise-physiology/community-gym-and-physical-activity-coaching",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Community Gym & Physical Activity Coaching | Anaya Therapy",
        description:
            "Personalised community gym and physical activity coaching to help you build strength, confidence and long-term health.",
    },
    alternates: {
        canonical: "/services/exercise-physiology/community-gym-and-physical-activity-coaching",
    },
};


export default function CommunityGymAndPhysicalActivityCoachingPage() {
                                                                const faqs: FAQ[] = [
        {
            id: "1",
            question: "What is community gym and physical activity coaching?",
            answer: "It's personalised coaching from an Exercise Physiologist that supports you to exercise safely and confidently in a gym or community setting, aligned with your goals.",
        },
        {
            id: "2",
            question: "Do I need prior gym experience?",
            answer: "No. Coaching is tailored to all ability and experience levels—from beginners to advanced.",
        },
        {
            id: "3",
            question: "Can this support help with weight loss or health conditions?",
            answer: "Yes — programs can be aligned with weight, cardiometabolic, pain or fitness goals as part of coordinated care.",
        },
        {
            id: "4",
            question: "How often should I attend sessions?",
            answer: "Frequency is personalised based on goals, confidence and needs, but typically ranges from 1–3 sessions per week.",
        },
        {
            id: "5",
            question: "Will I be able to exercise independently after coaching?",
            answer: "Yes — one of our key aims is to build your skills and confidence so you can continue independently if you choose.",
        },
        {
            id: "6",
            question: "Can this be funded through the NDIS?",
            answer: "Yes — community gym and physical activity coaching can be funded under NDIS capacity building and health support categories when aligned with goals.",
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