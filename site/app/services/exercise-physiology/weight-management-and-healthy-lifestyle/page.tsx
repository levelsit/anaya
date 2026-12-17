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
    title: "Weight Management & Healthy Lifestyle",
    description:
        "Personalised exercise physiology for sustainable weight management. Our Exercise Physiologists design evidence-based programs to improve metabolism, fitness, and long-term health.",
    keywords: [
        "weight management",
        "healthy lifestyle",
        "exercise physiology",
        "weight loss",
        "obesity management",
        "chronic disease prevention",
        "metabolic health",
        "cardiovascular fitness",
        "strength training",
        "lifestyle intervention",
        "NDIS exercise physiology",
        "exercise physiologist",
        "weight management program",
        "healthy habits",
        "fitness coaching",
        "metabolism improvement",
        "diabetes prevention",
        "heart health",
        "functional movement",
        "Australia",
        "Melbourne",
        "Sydney",
    ],
    openGraph: {
        title: "Weight Management & Healthy Lifestyle | Anaya Therapy",
        description:
            "Personalised exercise physiology for sustainable weight management. Our Exercise Physiologists design evidence-based programs to improve metabolism, fitness, and long-term health.",
        url: "/services/exercise-physiology/weight-management-and-healthy-lifestyle",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Weight Management & Healthy Lifestyle | Anaya Therapy",
        description:
            "Personalised exercise physiology for sustainable weight management. Our Exercise Physiologists design evidence-based programs to improve metabolism, fitness, and long-term health.",
    },
    alternates: {
        canonical: "/services/exercise-physiology/weight-management-and-healthy-lifestyle",
    },
};


export default function WeightManagementAndHealthyLifestylePage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "What is the role of an exercise physiologist in weight management?",
            answer: "Exercise physiologists design safe, personalised programs to help improve metabolism, heart health, strength, and daily functioning while supporting sustainable weight change.",
        },
        {
            id: "2",
            question: "How long until I see results?",
            answer: "Results vary by individual, but many clients notice improvements in energy, fitness, and health markers within weeks when consistent with their program.",
        },
        {
            id: "3",
            question: "Will you liaise with my child’s school?",
            answer: "Yes — as part of our transition support, we communicate with your child’s upcoming school (with your permission), prepare handover notes, and align on supports.",
        },
        {
            id: "4",
            question: "What if my child doesn’t have any diagnosed delay?",
            answer: "A referral isn't always required, but in some cases (e.g., co-existing medical conditions), one may be recommended to ensure safety.",
        },
        {
            id: "5",
            question: "Is this suitable for all ages?",
            answer: "Yes, programs are tailored to respect age, ability, and personal health needs.",
        },
        {
            id: "6",
            question: "Can I combine this with other therapies?",
            answer: "Absolutely, Anaya Therapy provides coordinated services, allowing you to integrate exercise physiology with other supports when needed.",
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