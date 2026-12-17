import type { Metadata } from "next";
import HeroSection from "./_components/hero-section";
import WhySection from "./_components/why-section";
import OurApproachSection from "./_components/our-approach-section";
import KeysAreaSection from "./_components/keys-area-section";
import RightSupportSection from "./_components/right-support-section";
import WhyChooseUsSection from "./_components/why-choose-us-section";
import FAQsSection, { FAQ } from "@/components/faqs-section";
import SupportingYouSection from "@/components/supporting-you-section";

const title = "Nutrition Education, Skill-Building, and Support Worker Training";
const description = "Practical nutrition education and skill-building for confident, supported care. NDIS-aligned training for participants, families, and support workers.";

export const metadata: Metadata = {
    title: title,
    description: description,
    keywords: [
        "nutrition education",
        "support worker training",
        "NDIS nutrition training",
        "nutrition skill building",
        "nutrition training",
        "support worker education",
        "NDIS capacity building",
        "nutrition education dietitian",
        "practical nutrition training",
        "disability nutrition training",
        "Australia",
    ],
    openGraph: {
        title: title,
        description: description,
        url: "/services/dietetics/nutrition-education-skill-building-and-support-worker-training",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: title,
        description: description,
    },
    alternates: {
        canonical: "/services/dietetics/nutrition-education-skill-building-and-support-worker-training",
    },
};


export default function NutritionEducationSkillBuildingAndSupportWorkerTrainingPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "Who is this training suitable for?",
            answer: "This service is suitable for NDIS participants, families, carers, and support workers involved in daily food support.",
        },
        {
            id: "2",
            question: "Is this training NDIS-funded?",
            answer: "Depending on participant goals and plan type, nutrition education and training may be funded through NDIS Capacity Building supports.",
        },
        {
            id: "3",
            question: "Is the training practical or theoretical?",
            answer: "Training is practical and focused on real-world application rather than theory alone.",
        },
        {
            id: "4",
            question: "Can training be delivered to groups or organisations?",
            answer: "Yes. We offer education for individuals, households, and support worker teams.",
        },
        {
            id: "5",
            question: "Does this replace seeing a dietitian individually?",
            answer: "Education and training can complement individual dietetic care but do not replace personalised clinical assessments when needed.",
        },
        {
            id: "6",
            question: "Can this be tailored to specific participant needs?",
            answer: "Yes. All education and training is adapted to participant goals, environments, and support requirements.",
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