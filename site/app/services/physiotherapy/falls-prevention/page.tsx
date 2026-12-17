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
    title: "Falls Prevention",
    description:
        "Supporting safe movement and independence through evidence-based physiotherapy. Our physiotherapists provide balance assessments and exercise programs to reduce fall risk.",
    keywords: [
        "falls prevention",
        "balance training",
        "fall risk assessment",
        "mobility assessment",
        "balance exercises",
        "strength training",
        "gait training",
        "environmental safety",
        "fall prevention exercises",
        "balance physiotherapy",
        "mobility physiotherapy",
        "injury prevention",
        "functional mobility",
        "postural control",
        "coordination training",
        "safe movement",
        "fall risk reduction",
        "balance and stability",
        "mobility programs",
        "physiotherapy services",
        "NDIS physiotherapy",
        "Medicare physiotherapy",
        "allied health",
        "Australia",
        "Melbourne",
        "Sydney",
    ],
    openGraph: {
        title: "Falls Prevention | Anaya Therapy",
        description:
            "Supporting safe movement and independence through evidence-based physiotherapy. Our physiotherapists provide balance assessments and exercise programs to reduce fall risk.",
        url: "/services/physiotherapy/falls-prevention",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Falls Prevention | Anaya Therapy",
        description:
            "Supporting safe movement and independence through evidence-based physiotherapy. Our physiotherapists provide balance assessments and exercise programs to reduce fall risk.",
    },
    alternates: {
        canonical: "/services/physiotherapy/falls-prevention",
    },
};


export default function FallsPreventionPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "What does falls prevention physiotherapy involve?",
            answer: "Assessment and intervention to improve balance, strength, coordination, and functional mobility",
        },
        {
            id: "2",
            question: "Is this suitable for all ages?",
            answer: "Yes, programs are tailored for children, adolescents, adults, and older adults",
        },
        {
            id: "3",
            question: "Will physiotherapy include exercises at home?",
            answer: "Yes, practical exercises are provided to integrate into daily life",
        },
        {
            id: "4",
            question: "How often should sessions occur?",
            answer: "Frequency is personalised based on goals, needs, and progress",
        },
        {
            id: "5",
            question: "Can this service be funded through the NDIS?",
            answer: "Yes, falls prevention physiotherapy may be funded when aligned with NDIS goals",
        },
        {
            id: "6",
            question: "Does physiotherapy reduce the risk of future falls?",
            answer: "Yes, targeted assessment and structured intervention improve safety, confidence, and independence.",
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