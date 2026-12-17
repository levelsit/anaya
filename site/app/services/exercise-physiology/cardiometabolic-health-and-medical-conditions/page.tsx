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
    title: "Cardiometabolic Health & Medical Conditions",
    description:
        "Evidence-based exercise physiology to improve cardiometabolic health, manage chronic conditions, and support long-term wellbeing. NDIS-registered provider.",
    keywords: [
        "cardiometabolic health",
        "type 2 diabetes",
        "hypertension",
        "high blood pressure",
        "high cholesterol",
        "heart disease",
        "exercise physiology",
        "diabetes management",
        "cardiac rehabilitation",
        "metabolic syndrome",
        "cardiovascular health",
        "NDIS cardiometabolic support",
        "exercise physiologist",
        "blood glucose regulation",
        "cholesterol management",
        "heart health",
        "chronic disease management",
        "medical conditions",
        "health improvement",
        "Australia",
        "Melbourne",
        "Sydney",
    ],
    openGraph: {
        title: "Cardiometabolic Health & Medical Conditions | Anaya Therapy",
        description:
            "Evidence-based exercise physiology to improve cardiometabolic health, manage chronic conditions, and support long-term wellbeing.",
        url: "/services/exercise-physiology/cardiometabolic-health-and-medical-conditions",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Cardiometabolic Health & Medical Conditions | Anaya Therapy",
        description:
            "Evidence-based exercise physiology to improve cardiometabolic health, manage chronic conditions, and support long-term wellbeing.",
    },
    alternates: {
        canonical: "/services/exercise-physiology/cardiometabolic-health-and-medical-conditions",
    },
};


export default function CardiometabolicHealthAndMedicalConditionsPage() {
                const faqs: FAQ[] = [
        {
            id: "1",
            question: "Can exercise physiology help with type 2 diabetes?",
            answer: "Yes — tailored exercise helps with blood glucose regulation, insulin sensitivity, and metabolic control when combined with lifestyle strategies.",
        },
        {
            id: "2",
            question: "Is this safe if I have heart disease?",
            answer: "Absolutely. Programs are designed to match your current health status, with clinical precautions and safety monitoring as needed.",
        },
        {
            id: "3",
            question: "How often should I do exercise physiology sessions?",
            answer: "Frequency is personalised — often 1–3 sessions per week initially, with adjustments over time depending on your goals and progress.",
        },
        {
            id: "4",
            question: "Do I need a doctor's referral?",
            answer: "A referral isn't always required, but we recommend coordination with your GP or specialist if you have complex medical conditions.",
        },
        {
            id: "5",
            question: "Can this service improve blood pressure?",
            answer: "Yes — regular, structured exercise is evidence-based for supporting healthy blood pressure levels over time.",
        },
        {
            id: "6",
            question: "Can this be funded through the NDIS?",
            answer: "Yes — exercise physiology for cardiometabolic health may be funded under NDIS capacity building or functional supports when aligned with goals.",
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