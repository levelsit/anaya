import type { Metadata } from "next";
import HeroSection from "./_components/hero-section";
import WhySection from "./_components/why-section";
import OurApproachSection from "./_components/our-approach-section";
import KeysAreaSection from "./_components/keys-area-section";
import WhyChooseUsSection from "./_components/why-choose-us-section";
import FAQsSection, { FAQ } from "@/components/faqs-section";
import SupportingYouSection from "@/components/supporting-you-section";

const title = "Equipment & Assistive Technology | OT Services";
const description = "Practical solutions to support safety, independence, and everyday participation. NDIS assessments and reports.";

export const metadata: Metadata = {
    title: title,
    description: description,
    keywords: [
        "assistive technology",
        "home modifications",
        "occupational therapy assessment",
        "NDIS equipment",
        "NDIS assistive technology",
        "NDIS home modifications",
        "equipment assessment",
        "mobility aids",
        "adaptive equipment",
        "grab rails",
        "bathroom modifications",
        "ramp installation",
        "minor home modifications",
        "complex home modifications",
        "occupational therapy",
        "equipment trials",
        "NDIS funding support",
        "allied health",
        "Australia",
        "Melbourne",
        "Sydney",
    ],
    openGraph: {
        title: title,
        description: description,
        url: "/services/occupational-therapy/equipment-assistive-technology-and-home-modifications",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: title,
        description: description
    },
    alternates: {
        canonical: "/services/occupational-therapy/equipment-assistive-technology-and-home-modifications",
    },
};


export default function EquipmentAssistiveTechnologyAndHomeModificationsPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "Do I need an occupational therapist to access equipment or home modifications?",
            answer: "In many cases, yes — particularly for NDIS-funded equipment or modifications, which require occupational therapy assessment and justification.",
        },
        {
            id: "2",
            question: "Can you help with NDIS assistive technology applications?",
            answer: "Yes. We complete assessments, trials, and reports required to support NDIS assistive technology and home modification funding requests. ",
        },
        {
            id: "3",
            question: "What is the difference between minor and complex home modifications?",
            answer: "Minor modifications are typically low-cost and non-structural (e.g. grab rails), while complex modifications involve structural changes and require additional approvals and documentation.",
        },
        {
            id: "4",
            question: "Do you organise equipment purchase or installation?",
            answer: "We provide assessment, recommendation, and reporting. We can collaborate with suppliers, builders, or providers, but do not directly supply equipment or complete installations.",
        },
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