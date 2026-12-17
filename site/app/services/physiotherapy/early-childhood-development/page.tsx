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
    title: "Early Childhood Development",
    description:
        "Supporting early movement and development through evidence-based physiotherapy. Our paediatric physiotherapists provide early intervention programs tailored to your child's goals.",
    keywords: [
        "early childhood development",
        "early intervention",
        "developmental milestones",
        "gross motor milestones",
        "motor development",
        "posture",
        "balance",
        "coordination",
        "strength",
        "endurance",
        "motor planning",
        "paediatric physiotherapy",
        "children physiotherapy",
        "play-based therapy",
        "developmental delays",
        "physiotherapy services",
        "NDIS physiotherapy",
        "Medicare physiotherapy",
        "paediatric allied health",
        "early learning",
        "childcare support",
        "Australia",
        "Melbourne",
        "Sydney",
    ],
    openGraph: {
        title: "Early Childhood Development | Anaya Therapy",
        description:
            "Supporting early movement and development through evidence-based physiotherapy. Our paediatric physiotherapists provide early intervention programs tailored to your child's goals.",
        url: "/services/physiotherapy/early-childhood-development",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Early Childhood Development | Anaya Therapy",
        description:
            "Supporting early movement and development through evidence-based physiotherapy. Our paediatric physiotherapists provide early intervention programs tailored to your child's goals.",
    },
    alternates: {
        canonical: "/services/physiotherapy/early-childhood-development",
    },
};


export default function EarlyChildhoodDevelopmentPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "What is early childhood physiotherapy?",
            answer: "Physiotherapy that supports physical development, movement skills, and functional participation in young children.",
        },
        {
            id: "2",
            question: "When should I seek support for my child?",
            answer: "Early support is recommended if milestones are delayed or if you have concerns about movement or posture.",
        },
        {
            id: "3",
            question: "Is therapy play-based?",
            answer: "Yes, therapy is developmentally appropriate and uses play to support learning and engagement.",
        },
        {
            id: "4",
            question: "How often will my child need sessions?",
            answer: "Frequency is individualised and reviewed regularly based on progress and goals.",
        },
        {
            id: "5",
            question: "Can this support children with developmental delays or diagnoses?",
            answer: "Yes, therapy is tailored to a wide range of developmental needs and presentations.",
        },
        {
            id: "6",
            question: "Is early childhood physiotherapy NDIS funded?",
            answer: "Yes, services may be funded under NDIS early childhood or capacity-building supports when aligned with goals.",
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