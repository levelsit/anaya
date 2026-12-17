import type { Metadata } from "next";
import HeroSection from "./_components/hero-section";
import WhySection from "./_components/why-section";
import OurApproachSection from "./_components/our-approach-section";
import KeysAreaSection from "./_components/keys-area-section";
import RightSupportSection from "./_components/right-support-section";
import WhyChooseUsSection from "./_components/why-choose-us-section";
import FAQsSection, { FAQ } from "@/components/faqs-section";
import SupportingYouSection from "@/components/supporting-you-section";
import WhoWeSupportSection from "./_components/who-we-support-section";

export const metadata: Metadata = {
    title: "Assessments and Reports",
    description:
        "Personalised exercise physiology assessments and NDIS-compliant reports to build functional capacity, support independence, and boost everyday performance.",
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
        title: "Assessments and Reports | Exercise Physiology | Anaya Therapy",
        description:
            "Personalised exercise physiology assessments and NDIS-compliant reports to build functional capacity, support independence, and boost everyday performance.",
        url: "/services/exercise-physiology/functional-capacity-building",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Assessments and Reports | Exercise Physiology | Anaya Therapy",
        description:
            "Personalised exercise physiology assessments and NDIS-compliant reports to build functional capacity, support independence, and boost everyday performance.",
    },
    alternates: {
        canonical: "/services/exercise-physiology/functional-capacity-building",
    },
};


export default function AssessmentsAndReportsPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "What types of assessments are included?",
            answer: "Assessments can include functional capacity, strength, endurance, balance, mobility, and condition-specific evaluations.",
        },
        {
            id: "2",
            question: "Are the reports suitable for NDIS or insurance submissions?",
            answer: "Yes, our reports meet the requirements for funding and service planning documentation.",
        },
        {
            id: "3",
            question: "How long does an assessment take?",
            answer: "Assessment duration depends on the type and complexity, typically ranging from 45–90 minutes.",
        },
        {
            id: "4",
            question: "Do I need a referral?",
            answer: "Referrals aren't always required, but we recommend coordination with your GP or specialist for complex cases.",
        },
        {
            id: "5",
            question: "Can these assessments guide my exercise program?",
            answer: "Absolutely — they form the basis for personalised, safe, and effective exercise physiology interventions.",
        },
        {
            id: "6",
            question: "How often should assessments be repeated?",
            answer: "Frequency is tailored to your goals, program, and progress, typically every 3–6 months or as needed.",
        }
    ];
    
    return (
        <div className="min-h-screen bg-white pb-8">
            <div className="mx-4 md:mx-10">
                <HeroSection />
                <WhySection />
                <WhoWeSupportSection />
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