import type { Metadata } from "next";
import HeroSection from "./_components/hero-section";
import WhySection from "./_components/why-section";
import OurApproachSection from "./_components/our-approach-section";
import KeysAreaSection from "./_components/keys-area-section";
import RightSupportSection from "./_components/right-support-section";
import WhyChooseUsSection from "./_components/why-choose-us-section";
import FAQsSection, { FAQ } from "@/components/faqs-section";
import SupportingYouSection from "@/components/supporting-you-section";

const title = "Specialist Behaviour Support | NDIS Management Services";
const description = "Expert Specialist Behaviour Support for NDIS participants with complex or high-risk behaviours. Evidence-based, NDIS-compliant Behaviour Support Plans for positive outcomes.";

export const metadata: Metadata = {
    title: title,
    description: description,
    keywords: [
        "specialist behaviour support",
        "behaviour support practitioner",
        "NDIS behaviour support",
        "behaviour management",
        "complex behaviour support",
        "high-risk behaviour support",
        "behaviour support plan",
        "restrictive practices",
        "NDIS Quality and Safeguards",
        "positive behaviour support",
        "PBS",
        "behaviour intervention",
        "challenging behaviour",
        "behaviour assessment",
        "specialist behaviour practitioner",
        "NDIS compliant behaviour support",
        "behaviour support for children",
        "behaviour support for adults",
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
        url: "/services/behaviour-support/specialist-behaviour-support-behaviour-management",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: title,
        description: description,
    },
    alternates: {
        canonical: "/services/behaviour-support/specialist-behaviour-support-behaviour-management",
    },
};


export default function SpecialistBehaviourSupportBehaviourManagementPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "What is Specialist Behaviour Support under the NDIS?",
            answer: "Specialist Behaviour Support provides advanced assessment and intervention for NDIS participants with complex or high-risk behaviours of concern, using evidence-based and rights-focused approaches.",
        },
        {
            id: "2",
            question: "Who requires Specialist Behaviour Support rather than general behaviour support?",
            answer: "Specialist Behaviour Support is appropriate when behaviours are severe, escalating, pose safety risks, or involve restrictive practices that require specialist oversight.",
        },
        {
            id: "3",
            question: "Does Specialist Behaviour Support include restrictive practices?",
            answer: "Restrictive practices are only included when absolutely necessary and must follow strict NDIS Quality and Safeguards Commission requirements, with clear reduction strategies in place.",
        },
        {
            id: "4",
            question: "How does Specialist Behaviour Support reduce behaviours of concern?",
            answer: "By identifying the underlying function of behaviour and replacing it with positive skills, environmental supports, and consistent responses across all settings.",
        },
        {
            id: "5",
            question: "Is Specialist Behaviour Support suitable for children and adults?",
            answer: "Yes. Specialist Behaviour Support can be provided to children, adolescents, and adults across home, school, work, and community environments.",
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