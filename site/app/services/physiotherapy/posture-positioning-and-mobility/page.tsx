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
    title: "Posture Positioning and Mobility",
    description:
        "Supporting safe, comfortable movement through evidence-based physiotherapy. Our physiotherapists provide assessments and individualised positioning and mobility plans.",
    keywords: [
        "posture physiotherapy",
        "positioning support",
        "mobility training",
        "postural assessment",
        "seating solutions",
        "postural alignment",
        "mobility aids",
        "transfer training",
        "wheelchair training",
        "postural supports",
        "functional mobility",
        "posture correction",
        "positioning equipment",
        "mobility exercises",
        "postural care",
        "seating assessment",
        "environmental adaptations",
        "orthoses",
        "adaptive equipment",
        "physiotherapy services",
        "NDIS physiotherapy",
        "Medicare physiotherapy",
        "allied health",
        "Australia",
        "Melbourne",
        "Sydney",
    ],
    openGraph: {
        title: "Posture Positioning and Mobility | Anaya Therapy",
        description:
            "Supporting safe, comfortable movement through evidence-based physiotherapy. Our physiotherapists provide assessments and individualised positioning and mobility plans.",
        url: "/services/physiotherapy/posture-positioning-and-mobility",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Posture Positioning and Mobility | Anaya Therapy",
        description:
            "Supporting safe, comfortable movement through evidence-based physiotherapy. Our physiotherapists provide assessments and individualised positioning and mobility plans.",
    },
    alternates: {
        canonical: "/services/physiotherapy/posture-positioning-and-mobility",
    },
};


export default function PosturePositioningAndMobilityPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "What does posture and positioning physiotherapy involve?",
            answer: "Assessment and intervention to optimise alignment comfort and safe mobility in daily activities",
        },
        {
            id: "2",
            question: "Will you recommend equipment or seating aids?",
            answer: "Yes clinically guided recommendations are provided to improve independence and function",
        },
        {
            id: "3",
            question: "Is this suitable for children and adults?",
            answer: "Absolutely, interventions are tailored for all ages and abilities",
        },
        {
            id: "4",
            question: "Can therapy support safe transfers and wheelchair use?",
            answer: "Yes, training and guidance are provided to improve independence and safety",
        },
        {
            id: "5",
            question: "How often should sessions occur?",
            answer: "Frequency is personalised depending on goals needs and progress",
        },
        {
            id: "6",
            question: "Is this service funded through the NDIS?",
            answer: "Yes, physiotherapy for posture positioning and mobility may be funded when aligned with NDIS goals",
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