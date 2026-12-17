import type { Metadata } from "next";
import HeroSection from "./_components/hero-section";
import WhySection from "./_components/why-section";
import OurApproachSection from "./_components/our-approach-section";
import KeysAreaSection from "./_components/keys-area-section";
import RightSupportSection from "./_components/right-support-section";
import WhyChooseUsSection from "./_components/why-choose-us-section";
import FAQsSection, { FAQ } from "@/components/faqs-section";
import SupportingYouSection from "@/components/supporting-you-section";

const title = "Functional Behaviour Assessment FBA | NDIS Support Services";
const description = "Comprehensive Functional Behaviour Assessments to identify why behaviours occur. Evidence-based approach examining triggers, consequences, and environmental factors for support.";

export const metadata: Metadata = {
    title: title,
    description: description,
    keywords: [
        "functional behaviour assessment",
        "FBA",
        "behaviour assessment",
        "behaviour support",
        "behaviour analysis",
        "behaviour intervention",
        "challenging behaviour",
        "behaviour management",
        "NDIS behaviour support",
        "behaviour support plan",
        "restrictive practices",
        "behavioural assessment",
        "evidence-based behaviour support",
        "person-centred behaviour support",
        "behaviour support practitioner",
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
        url: "/services/behaviour-support/functional-behaviour-assessment",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: title,
        description: description,
    },
    alternates: {
        canonical: "/services/behaviour-support/functional-behaviour-assessment",
    },
};


export default function FunctionalBehaviourAssessmentPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "What is a Functional Behaviour Assessment (FBA)?",
            answer: "A Functional Behaviour Assessment is a structured process used to identify why a behaviour occurs by examining triggers, consequences, and environmental factors.",
        },
        {
            id: "2",
            question: "How long does a Functional Behaviour Assessment take?",
            answer: "The timeframe varies depending on complexity, but typically includes several weeks of data collection, observation, and analysis.",
        },
        {
            id: "3",
            question: "Is a Functional Behaviour Assessment mandatory for behaviour support?",
            answer: "While not always mandatory, an FBA is strongly recommended to ensure behaviour support strategies are ethical, effective, and evidence-based.",
        },
        {
            id: "4",
            question: "Who benefits from a Functional Behaviour Assessment?",
            answer: "Children, adolescents, and adults who experience behaviours of concern across home, school, work, or community environments.",
        },
        {
            id: "5",
            question: "Can an FBA reduce restrictive practices?",
            answer: "Yes. By understanding behaviour function, supports can be designed to reduce or eliminate the need for restrictive practices.",
        },
        {
            id: "6",
            question: "How do I get started with Anaya Therapy?",
            answer: "Simply contact our team to discuss your needs. We'll guide you through eligibility, funding, and next steps.",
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