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
    title: "Manual Handling and Carer Training",
    description:
        "Supporting safe movement and care through evidence-based physiotherapy. Our physiotherapists provide assessments, handling plans, and practical training for carers and support staff.",
    keywords: [
        "manual handling training",
        "carer training",
        "safe lifting techniques",
        "transfer training",
        "positioning strategies",
        "hoist training",
        "slide sheet training",
        "carer education",
        "safe handling",
        "body mechanics",
        "transfer aids",
        "mobility aids training",
        "carer support",
        "injury prevention",
        "safe transfers",
        "equipment training",
        "positioning training",
        "environmental safety",
        "carer skills",
        "physiotherapy services",
        "NDIS physiotherapy",
        "Medicare physiotherapy",
        "allied health",
        "Australia",
        "Melbourne",
        "Sydney",
    ],
    openGraph: {
        title: "Manual Handling and Carer Training | Anaya Therapy",
        description:
            "Supporting safe movement and care through evidence-based physiotherapy. Our physiotherapists provide assessments, handling plans, and practical training for carers and support staff.",
        url: "/services/physiotherapy/manual-handling-and-carer-training",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Manual Handling and Carer Training | Anaya Therapy",
        description:
            "Supporting safe movement and care through evidence-based physiotherapy. Our physiotherapists provide assessments, handling plans, and practical training for carers and support staff.",
    },
    alternates: {
        canonical: "/services/physiotherapy/manual-handling-and-carer-training",
    },
};


export default function ManualHandlingAndCarerTrainingPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "What does manual handling and carer training involve?",
            answer: "Assessment and training in safe lifting, transfers, positioning, and equipment use",
        },
        {
            id: "2",
            question: "Is this suitable for all carers and families?",
            answer: "Yes, training is personalised for anyone providing physical support",
        },
        {
            id: "3",
            question: "Will equipment be included in the training?",
            answer: "Yes, we cover hoists, slide sheets, wheelchairs, and other relevant aids",
        },
        {
            id: "4",
            question: "How often should training sessions occur?",
            answer: "Frequency is tailored to the needs, goals, and confidence of carers",
        },
        {
            id: "5",
            question: "Can this service be funded through the NDIS?",
            answer: "Yes, manual handling and carer training may be funded when aligned with NDIS goals",
        },
        {
            id: "6",
            question: "Does this training reduce the risk of injury?",
            answer: "Yes, evidence-based techniques and practical training minimise injury risk and improve confidence",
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