import type { Metadata } from "next";
import HeroSection from "./_components/hero-section";
import WhySection from "./_components/why-section";
import OurApproachSection from "./_components/our-approach-section";
import KeysAreaSection from "./_components/keys-area-section";
import WhyChooseUsSection from "./_components/why-choose-us-section";
import FAQsSection, { FAQ } from "@/components/faqs-section";
import SupportingYouSection from "@/components/supporting-you-section";

export const metadata: Metadata = {
    title: "Assessments and Reports",
    description:
        "Supporting safe movement through evidence-based physiotherapy. Our physiotherapists provide functional assessments and NDIS-compliant reports to guide effective support.",
    keywords: [
        "physiotherapy assessment",
        "physiotherapy reports",
        "functional assessment",
        "mobility assessment",
        "gait assessment",
        "posture assessment",
        "falls risk assessment",
        "sports assessment",
        "manual handling assessment",
        "NDIS assessment",
        "NDIS reports",
        "physiotherapy documentation",
        "equipment recommendations",
        "therapy plans",
        "progress reports",
        "NDIS compliant reports",
        "assessment reports",
        "physiotherapy evaluation",
        "functional capacity assessment",
        "physiotherapy services",
        "NDIS physiotherapy",
        "Medicare physiotherapy",
        "allied health",
        "Australia",
        "Melbourne",
        "Sydney",
    ],
    openGraph: {
        title: "Assessments and Reports | Anaya Therapy",
        description:
            "Supporting safe movement through evidence-based physiotherapy. Our physiotherapists provide functional assessments and NDIS-compliant reports to guide effective support.",
        url: "/services/physiotherapy/assessments-and-reports",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Assessments and Reports | Anaya Therapy",
        description:
            "Supporting safe movement through evidence-based physiotherapy. Our physiotherapists provide functional assessments and NDIS-compliant reports to guide effective support.",
    },
    alternates: {
        canonical: "/services/physiotherapy/assessments-and-reports",
    },
};


export default function AssessmentsAndReportsPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "What is a Physiotherapy Assessment?",
            answer: "A physiotherapy assessment evaluates strength, balance, posture, mobility, and functional capacity to inform therapy, equipment needs, or participation strategies.",
        },
        {
            id: "2",
            question: "Who needs a Physiotherapy Assessment and Report?",
            answer: "Children, adolescents, and adults with mobility, posture, or functional challenges may benefit from structured assessment and reporting.",
        },
        {
            id: "3",
            question: "Are Physiotherapy Assessments funded by the NDIS?",
            answer: "Yes. They can be funded when aligned with NDIS goals for capacity building, mobility, or independence.",
        },
        {
            id: "4",
            question: "Do assessments always lead to therapy plans?",
            answer: "Not always, but assessments often inform targeted therapy, equipment recommendations, and functional strategies.",
        },
        {
            id: "5",
            question: "How long does a Physiotherapy Assessment take?",
            answer: "Timeframes vary depending on complexity, but assessments typically involve observation, consultation, and analysis over one or more sessions.",
        },
        {
            id: "6",
            question: "Can reports be shared with schools or support providers?",
            answer: "Yes. Reports are designed to support consistency across home, school, and community settings.",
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