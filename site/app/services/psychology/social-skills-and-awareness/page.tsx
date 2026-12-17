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
    title: "Social Skills and Awareness",
    description:
        "Evidence-informed support to enhance communication and relationships. Our psychologists teach communication, perspective-taking, and adaptive social behaviours.",
    keywords: [
        "social skills",
        "social awareness",
        "social skills training",
        "communication skills",
        "social interaction",
        "perspective-taking",
        "social cues",
        "conversation skills",
        "conflict resolution",
        "group participation",
        "emotional expression",
        "neuro-affirming",
        "social anxiety",
        "interpersonal skills",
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
        title: "Social Skills and Awareness | Anaya Therapy",
        description:
            "Evidence-informed support to enhance communication and relationships. Structured, personalised interventions using clinically supported strategies.",
        url: "/services/psychology/social-skills-and-awareness",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Social Skills and Awareness | Anaya Therapy",
        description:
            "Evidence-informed support to enhance communication and relationships. Structured, personalised interventions using clinically supported strategies.",
    },
    alternates: {
        canonical: "/services/psychology/social-skills-and-awareness",
    },
};


export default function SocialSkillsAndAwarenessPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "What is social skills support?",
            answer: "Structured, evidence-informed interventions designed to improve communication, social understanding, and interpersonal competence.",
        },
        {
            id: "2",
            question: "Who can benefit from social skills and awareness support?",
            answer: "Children, teens, adults, and neurodivergent individuals who struggle with social interaction, interpretation of cues, or confidence in relationships.",
        },
        {
            id: "3",
            question: "How long does social skills support take?",
            answer: "Duration varies depending on individual needs and goals; measurable progress is often seen within weeks of consistent practice.",
        },
        {
            id: "4",
            question: "Are these interventions neuro-affirming?",
            answer: "Yes, all strategies are adapted to individual neurological profiles to ensure accessibility and effectiveness.",
        },
        {
            id: "5",
            question: "Can social skills be practised online?",
            answer: "Yes, telehealth sessions allow guided practice and skill reinforcement in a safe virtual environment.",
        },
        {
            id: "6",
            question: "How is progress measured?",
            answer: "Through goal-setting, observation, and practical exercises to ensure skills transfer into real-world situations.",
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