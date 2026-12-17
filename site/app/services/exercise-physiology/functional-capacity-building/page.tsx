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
    title: "Functional Capacity Building",
    description:
        "Personalised exercise physiology to build your functional capacity, support independence, and boost everyday performance. NDIS-registered provider.",
    keywords: [
        "functional capacity building",
        "exercise physiology",
        "functional training",
        "daily living skills",
        "mobility training",
        "balance training",
        "strength building",
        "endurance training",
        "functional transfers",
        "post-treatment recovery",
        "NDIS functional capacity",
        "exercise physiologist",
        "independence support",
        "everyday performance",
        "task-specific training",
        "energy management",
        "fatigue management",
        "functional assessment",
        "wellbeing",
        "Australia",
        "Melbourne",
        "Sydney",
    ],
    openGraph: {
        title: "Functional Capacity Building | Exercise Physiology | Anaya Therapy",
        description:
            "Personalised exercise physiology to build your functional capacity, support independence, and boost everyday performance.",
        url: "/services/exercise-physiology/functional-capacity-building",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Functional Capacity Building | Exercise Physiology | Anaya Therapy",
        description:
            "Personalised exercise physiology to build your functional capacity, support independence, and boost everyday performance.",
    },
    alternates: {
        canonical: "/services/exercise-physiology/functional-capacity-building",
    },
};


export default function FunctionalCapacityBuildingPage() {
                                                                                                                                const faqs: FAQ[] = [
        {
            id: "1",
            question: "What is functional capacity building?",
            answer: "Functional capacity building is exercise and training designed to improve your ability to perform everyday physical tasks with confidence and independence.",
        },
        {
            id: "2",
            question: "Who can benefit from this service?",
            answer: "Anyone with reduced physical strength, endurance, balance or mobility — including post-injury clients, people with chronic conditions, older adults and those seeking improved independence.",
        },
        {
            id: "3",
            question: "Do I need to be fit before starting?",
            answer: "No. Programs are tailored to your current ability and progress safely over time.",
        },
        {
            id: "4",
            question: "How often should I do sessions?",
            answer: "Frequency is personalised — often 1–3 sessions per week initially, with ongoing adjustments based on progress.",
        },
        {
            id: "5",
            question: "Is this funded by NDIS?",
            answer: "Yes — functional capacity building support may be funded under NDIS capacity building goals when it aligns with your plan and functional outcomes.",
        },
        {
            id: "6",
            question: "Can this help with return to work or school?",
            answer: "Yes — improving everyday physical function supports participation and confidence in work, study and community activities.",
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