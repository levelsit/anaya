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
    title: "Mental Health & Wellbeing",
    description:
        "Evidence-based exercise physiology to support mental health, emotional resilience, and overall wellbeing through personalised movement. NDIS-registered provider.",
    keywords: [
        "mental health",
        "wellbeing",
        "exercise physiology",
        "mental health support",
        "anxiety management",
        "depression support",
        "stress management",
        "emotional regulation",
        "mood improvement",
        "exercise for mental health",
        "NDIS mental health",
        "exercise physiologist",
        "mental wellbeing",
        "resilience building",
        "routine support",
        "motivation support",
        "sleep improvement",
        "energy levels",
        "holistic wellbeing",
        "Australia",
        "Melbourne",
        "Sydney",
    ],
    openGraph: {
        title: "Mental Health & Wellbeing | Exercise Physiology | Anaya Therapy",
        description:
            "Evidence-based exercise physiology to support mental health, emotional resilience, and wellbeing through personalised movement.",
        url: "/services/exercise-physiology/mental-health-and-wellbeing",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Mental Health & Wellbeing | Exercise Physiology | Anaya Therapy",
        description:
            "Evidence-based exercise physiology to support mental health, emotional resilience, and wellbeing through personalised movement.",
    },
    alternates: {
        canonical: "/services/exercise-physiology/mental-health-and-wellbeing",
    },
};


export default function MentalHealthAndWellbeingPage() {
        const faqs: FAQ[] = [
        {
            id: "1",
            question: "How does exercise physiology support mental health?",
            answer: "Exercise physiology uses evidence-based movement programs to positively influence mood, reduce stress, improve sleep, and support emotional regulation.",
        },
        {
            id: "2",
            question: "Is this suitable for people with anxiety or depression?",
            answer: "Yes. Programs are tailored to individual needs and delivered at a pace that feels safe and manageable, including for those experiencing anxiety or depression.",
        },
        {
            id: "3",
            question: "Can this service be funded through the NDIS?",
            answer: "Mental health and wellbeing support may be funded through NDIS Capacity Building supports when linked to functional, participation, or wellbeing goals.",
        },
        {
            id: "4",
            question: "Do I need to be fit to start?",
            answer: "No. Programs are designed around your current ability and can start at a very gentle level.",
        },
        {
            id: "5",
            question: "Will this replace psychology or counselling?",
            answer: "No. Exercise physiology complements psychological supports and can be used alongside counselling or therapy as part of a holistic care plan.",
        },
        {
            id: "6",
            question: "How often will I need sessions?",
            answer: "Session frequency depends on your goals and needs and can be adjusted over time to support independence and long-term outcomes.",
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