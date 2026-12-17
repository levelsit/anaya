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
    title: "Cognitive Decline & Dementia",
    description:
        "Personalised, evidence-based exercise physiology to support cognitive function, slow decline, and enhance quality of life. NDIS-registered provider.",
    keywords: [
        "cognitive decline",
        "dementia",
        "exercise physiology",
        "dementia support",
        "cognitive function",
        "brain health",
        "fall prevention",
        "balance training",
        "mobility support",
        "memory support",
        "NDIS dementia support",
        "exercise physiologist",
        "cognitive engagement",
        "functional capacity",
        "ageing support",
        "independence support",
        "quality of life",
        "carer support",
        "dual-task training",
        "Australia",
        "Melbourne",
        "Sydney",
    ],
    openGraph: {
        title: "Cognitive Decline & Dementia | Exercise Physiology | Anaya Therapy",
        description:
            "Evidence-based exercise physiology to support cognitive function, slow decline, and enhance quality of life.",
        url: "/services/exercise-physiology/cognitive-decline-and-dementia",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Cognitive Decline & Dementia | Exercise Physiology | Anaya Therapy",
        description:
            "Evidence-based exercise physiology to support cognitive function, slow decline, and enhance quality of life.",
    },
    alternates: {
        canonical: "/services/exercise-physiology/cognitive-decline-and-dementia",
    },
};


export default function CognitiveDeclineAndDementiaPage() {
        const faqs: FAQ[] = [
        {
            id: "1",
            question: "Can exercise physiology really help with dementia?",
            answer: "Yes. Research shows that safe, structured physical activity can support brain health, mobility, balance, mood, and overall quality of life in people with cognitive decline.",
        },
        {
            id: "2",
            question: "How quickly will I see benefits?",
            answer: "Benefits vary by individual, but many people notice improvements in confidence, balance, energy, and daily participation within weeks of consistent engagement.",
        },
        {
            id: "3",
            question: "Is this suitable for someone in the early stages of dementia?",
            answer: "Absolutely. Early engagement helps build physical and cognitive resilience, maintain independence, and slow functional declines.",
        },
        {
            id: "4",
            question: "Can carers be involved in the program?",
            answer: "Yes. Carers can be supported with coaching, strategies, and education to safely help implement daily activities and exercise carry-over.",
        },
        {
            id: "5",
            question: "Do I need a referral from a GP or specialist?",
            answer: "Referrals are not always required, but a GP recommendation can help coordinate care, especially if complex medical issues are present.",
        },
        {
            id: "6",
            question: "Can this be funded through the NDIS?",
            answer: "Yes. Cognitive or functional supports may be funded under NDIS Capacity Building and other relevant support categories when aligned with goals.",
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