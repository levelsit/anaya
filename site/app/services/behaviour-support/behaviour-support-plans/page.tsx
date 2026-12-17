import type { Metadata } from "next";
import HeroSection from "./_components/hero-section";
import WhySection from "./_components/why-section";
import OurApproachSection from "./_components/our-approach-section";
import KeysAreaSection from "./_components/keys-area-section";
import RightSupportSection from "./_components/right-support-section";
import WhyChooseUsSection from "./_components/why-choose-us-section";
import FAQsSection, { FAQ } from "@/components/faqs-section";
import SupportingYouSection from "@/components/supporting-you-section";

const title = "Behaviour Support Plans | NDIS-Compliant Plans Australia";
const description = "Professional NDIS-compliant Behaviour Support Plans for participants with behaviours of concern. Evidence-based, person-centred plans with proactive strategies and clear guidance.";

export const metadata: Metadata = {
    title: title,
    description: description,
    keywords: [
        "behaviour support plan",
        "NDIS behaviour support plan",
        "behaviour support plans",
        "NDIS compliant behaviour support",
        "behaviour support practitioner",
        "positive behaviour support",
        "PBS",
        "behaviour management plan",
        "restrictive practices",
        "NDIS Quality and Safeguards",
        "behaviour intervention plan",
        "challenging behaviour",
        "behaviour assessment",
        "functional behaviour assessment",
        "behaviour support for children",
        "behaviour support for adults",
        "NDIS behaviour support",
        "allied health behaviour support",
        "behaviour support documentation",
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
        url: "/services/behaviour-support/behaviour-support-plans",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: title,
        description: description,
    },
    alternates: {
        canonical: "/services/behaviour-support/behaviour-support-plans",
    },
};


export default function BehaviourSupportPlansPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "What is a Behaviour Support Plan?",
            answer: "A Behaviour Support Plan is a formal, NDIS-compliant document that outlines evidence-based strategies to reduce behaviours of concern and support positive skill development.",
        },
        {
            id: "2",
            question: "Who needs a Behaviour Support Plan?",
            answer: "Behaviour Support Plans are appropriate for NDIS participants whose behaviours impact safety, wellbeing, learning, or participation across daily environments.",
        },
        {
            id: "3",
            question: "What is included in a Behaviour Support Plan?",
            answer: "Plans typically include behaviour assessment findings, proactive prevention strategies, reactive responses, skill-building supports, environmental adjustments, and restrictive practice guidance if required.",
        },
        {
            id: "4",
            question: "Are Behaviour Support Plans mandatory for NDIS participants?",
            answer: "They are not mandatory for all participants, but are required when behaviours of concern are present—especially if restrictive practices are being used or considered.",
        },
        {
            id: "5",
            question: "Do Behaviour Support Plans include restrictive practices?",
            answer: "Only when absolutely necessary. When included, restrictive practices must meet NDIS Quality and Safeguards Commission requirements and include clear reduction strategies.",
        },
        {
            id: "6",
            question: "How long does a Behaviour Support Plan remain valid?",
            answer: "Plans are reviewed regularly and updated when behaviours change, goals are achieved, or environments shift to ensure ongoing effectiveness and compliance.",
        },
        {
            id: "7",
            question: "Can a Behaviour Support Plan be used across different settings?",
            answer: "Yes. Behaviour Support Plans are designed to provide consistent guidance across home, school, work, and community settings.",
        },
        {
            id: "8",
            question: "How does a Behaviour Support Plan support long-term outcomes?",
            answer: "By addressing the underlying causes of behaviour and building positive skills, plans support greater independence, safety, and quality of life over time.",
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