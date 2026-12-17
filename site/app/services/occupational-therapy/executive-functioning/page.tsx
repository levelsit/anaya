import type { Metadata } from "next";
import HeroSection from "./_components/hero-section";
import WhySection from "./_components/why-section";
import OurApproachSection from "./_components/our-approach-section";
import KeysAreaSection from "./_components/keys-area-section";
import RightSupportSection from "./_components/right-support-section";
import WhyChooseUsSection from "./_components/why-choose-us-section";
import FAQsSection, { FAQ } from "@/components/faqs-section";
import SupportingYouSection from "@/components/supporting-you-section";

const title = "Executive Functioning | Occupational Therapy OT";
const description = "Building planning, organization, and self-regulation skills for daily life. Occupational therapy for all ages.";

export const metadata: Metadata = {
    title: title,
    description: description,
    keywords: [
        "executive functioning",
        "executive function skills",
        "planning and organization",
        "time management",
        "working memory",
        "task initiation",
        "self-regulation",
        "cognitive skills",
        "occupational therapy",
        "executive function therapy",
        "ADHD support",
        "autism support",
        "cognitive rehabilitation",
        "organizational skills",
        "problem solving",
        "flexible thinking",
        "NDIS occupational therapy",
        "allied health",
        "Australia",
        "Melbourne",
        "Sydney",
    ],
    openGraph: {
        title: title,
        description: description,
        url: "/services/occupational-therapy/executive-functioning",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: title,
        description: description,
    },
    alternates: {
        canonical: "/services/occupational-therapy/executive-functioning",
    },
};


export default function ExecutiveFunctioningPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "What age should we start school readiness",
            answer: "This service is suitable for individuals of all ages. ",
        },
        {
            id: "2",
            question: "How often are the sessions?",
            answer: "Session frequency is tailored to individual goals and needs and may be weekly, fortnightly, or time-limited.",
        },
        {
            id: "3",
            question: "Where are sessions delivered? ",
            answer: "Sessions may be delivered in-clinic, at home, or in community settings, depending on location and needs.",
        },
        {
            id: "4",
            question: "Do I need a diagnosis to access this service?",
            answer: "No. Occupational therapy can support executive functioning challenges with or without a formal diagnosis."
        },
        {
            id: "5",
            question: "Do you provide claims through NDIS or private health?",
            answer: "Yes. We provide services under NDIS funding (where aligned with plan goals) as well as private funding options. Our team can assist with navigating funding pathways.",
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