import type { Metadata } from "next";
import HeroSection from "./_components/hero-section";
import WhySection from "./_components/why-section";
import RightSupportSection from "./_components/right-support-section";
import WhyChooseUsSection from "./_components/why-choose-us-section";
import FAQsSection, { FAQ } from "@/components/faqs-section";
import SupportingYouSection from "@/components/supporting-you-section";
import WhatIsSection from "./_components/what-is-section";
import WhoWeSupport from "./_components/who-we-support";

const title = "Environmental and Contextual Advice | Behaviour Support";
const description = "Supporting positive behaviour through environmental and contextual change with practical, proactive guidance for everyday settings.";

export const metadata: Metadata = {
    title: title,
    description: description,
    keywords: [
        "environmental and contextual advice",
        "environmental advice",
        "contextual advice",
        "behaviour support",
        "environmental behaviour support",
        "positive behaviour support",
        "PBS",
        "environmental adjustments",
        "routine adjustments",
        "sensory environment",
        "behaviour support plan",
        "NDIS behaviour support",
        "environmental modifications",
        "visual supports",
        "routine structure",
        "transition support",
        "behaviour support practitioner",
        "NDIS capacity building",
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
        url: "/services/behaviour-support/environmental-and-contextual-advice",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: title,
        description: description,
    },
    alternates: {
        canonical: "/services/behaviour-support/environmental-and-contextual-advice",
    },
};


export default function EnvironmentalAndContextualAdvicePage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "What is Environmental and Contextual Advice?",
            answer: "It is a Behaviour Support approach focused on adjusting environments, routines, and contextual factors that may influence behaviour and participation.",
        },
        {
            id: "2",
            question: "Is this part of Behaviour Support?",
            answer: "Yes. Environmental and Contextual Advice can form part of Positive Behaviour Support and may be informed by a Functional Behaviour Assessment and Behaviour Support Plan.",
        },
        {
            id: "3",
            question: "Who can benefit from this support?",
            answer: "Children, adolescents, and adults who may benefit from changes to their environments, routines, or supports.",
        },
        {
            id: "4",
            question: "Can this support be provided across different settings?",
            answer: "Yes. Strategies can be applied across home, school, community, or supported living environments.",
        },
        {
            id: "5",
            question: "Is Environmental and Contextual Advice funded under the NDIS?",
            answer: "It may be funded under relevant Capacity Building supports, depending on goals and plan funding.",
        },
        {
            id: "6",
            question: "How are recommendations delivered?",
            answer: "Support may include observations, collaborative planning, coaching, and practical written recommendations for implementation.",
        }
    ];
    return (
        <div className="min-h-screen bg-white pb-8">
            <div className="mx-4 md:mx-10">
                <HeroSection />
                <WhySection />
                <WhatIsSection />
                <WhoWeSupport />
                <RightSupportSection />
                <WhyChooseUsSection />
            </div>
            <div>
                <FAQsSection faqs={faqs} showMoreLink={false} />
            </div>
            <div className="mx-4 md:mx-10">
                <SupportingYouSection
                    title={<>Get Started with Environmental and Contextual Advice</>}
                    description="If you or someone you support may benefit from practical strategies to create more supportive environments, our Behaviour Support team is here to help."
                />
            </div>
        </div>
    );
}