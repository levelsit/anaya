import type { Metadata } from "next";
import HeroSection from "./_components/hero-section";
import WhySection from "./_components/why-section";
import OurApproachSection from "./_components/our-approach-section";
import KeysAreaSection from "./_components/keys-area-section";
import WhyChooseUsSection from "./_components/why-choose-us-section";
import FAQsSection, { FAQ } from "@/components/faqs-section";
import SupportingYouSection from "@/components/supporting-you-section";

const title = "Crisis Prevention and Intervention Planning | NDIS Services";
const description = "Expert Crisis Prevention and Intervention Planning for NDIS participants. Structured plans to prevent, respond to, and recover from crisis situations safely and effectively.";

export const metadata: Metadata = {
    title: title,
    description: description,
    keywords: [
        "crisis prevention plan",
        "crisis intervention plan",
        "crisis prevention and intervention",
        "behaviour support crisis planning",
        "NDIS crisis planning",
        "crisis response plan",
        "de-escalation strategies",
        "crisis management",
        "risk management",
        "early warning signs",
        "crisis response procedures",
        "post-crisis support",
        "behaviour support plan",
        "NDIS behaviour support",
        "behaviour support practitioner",
        "restrictive practices",
        "NDIS Quality and Safeguards",
        "positive behaviour support",
        "PBS",
        "allied health behaviour support",
        "Australia",
        "Melbourne",
        "Sydney",
        "Brisbane",
        "Adelaide",
        "Perth",
    ],
    openGraph: {
        title: title,
        description: description,
        url: "/services/behaviour-support/planning-for-crisis-prevention-and-intervention",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: title,
        description: description,
    },
    alternates: {
        canonical: "/services/behaviour-support/planning-for-crisis-prevention-and-intervention",
    },
};


export default function PlanningForCrisisPreventionAndInterventionPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "What is a Crisis Prevention and Intervention Plan?",
            answer: "It is a structured plan outlining how to prevent, respond to, and recover from crisis situations in a safe and consistent way.",
        },
        {
            id: "2",
            question: "Is crisis planning part of Behaviour Support?",
            answer: "Yes. Crisis planning is a core component of comprehensive Behaviour Support and risk management.",
        },
        {
            id: "3",
            question: "Who should have a crisis prevention plan?",
            answer: "Individuals with a history of escalation, high-risk behaviours, or unpredictable crises.",
        },
        {
            id: "4",
            question: "Does crisis planning include restrictive practices?",
            answer: "Only when absolutely necessary. Any restrictive practices must meet NDIS requirements and include reduction strategies.",
        },
        {
            id: "5",
            question: "How often should crisis plans be reviewed?",
            answer: "Plans should be reviewed regularly and after any significant incident or change.",
        },
        {
            id: "6",
            question: "Can crisis planning reduce the need for emergency services?",
            answer: "Yes. Clear prevention and response strategies can reduce escalation and reliance on emergency interventions.",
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