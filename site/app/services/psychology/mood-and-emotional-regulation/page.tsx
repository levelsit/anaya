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
    title: "Mood and Emotional Regulation",
    description:
        "Practical psychology support to manage emotions and mood. Our psychologists provide trauma-informed, neurodiversity-affirming therapy for children, adolescents, and adults.",
    keywords: [
        "mood regulation",
        "emotional regulation",
        "emotional regulation therapy",
        "anger management",
        "anxiety management",
        "emotional awareness",
        "impulse control",
        "psychology services",
        "mental health support",
        "emotional wellbeing",
        "trauma-informed therapy",
        "neurodiversity-affirming",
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
        title: "Mood and Emotional Regulation | Anaya Therapy",
        description:
            "Practical psychology support to manage emotions and mood effectively. Individualised, trauma-informed, and neurodiversity-affirming therapy.",
        url: "/services/psychology/mood-and-emotional-regulation",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Mood and Emotional Regulation | Anaya Therapy",
        description:
            "Practical psychology support to manage emotions and mood effectively. Individualised, trauma-informed, and neurodiversity-affirming therapy.",
    },
    alternates: {
        canonical: "/services/psychology/mood-and-emotional-regulation",
    },
};


export default function MoodAndEmotionalRegulationPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "What is mood and emotional regulation therapy?",
            answer: "Mood and emotional regulation therapy helps individuals understand their emotional responses and develop skills to manage feelings in a healthy and adaptive way.",
        },
        {
            id: "2",
            question: "Who can benefit from emotional regulation support?",
            answer: "Children, teens and adults who experience emotional overwhelm, anxiety, anger or difficulty coping with stress can benefit from this support.",
        },
        {
            id: "3",
            question: "Is emotional regulation therapy suitable for neurodivergent individuals?",
            answer: "Yes. Our psychologists use neuro-affirming approaches that respect individual sensory, emotional and communication differences.",
        },
        {
            id: "4",
            question: "How long does emotional regulation therapy take?",
            answer: "The length of therapy varies depending on goals and individual needs. Some people benefit from short term support, while others engage in ongoing therapy.",
        },
        {
            id: "5",
            question: "Do you work with families and schools?",
            answer: "Where appropriate, we collaborate with families, carers and schools to support consistent emotional regulation strategies across environments.",
        },
        {
            id: "6",
            question: "Is mood and emotional regulation therapy covered by NDIS or Medicare?",
            answer: "Depending on eligibility, services may be funded through NDIS, Medicare mental health plans or private payment options.",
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