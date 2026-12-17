import type { Metadata } from "next";
import HeroSection from "./_components/hero-section";
import WhySection from "./_components/why-section";
import OurApproachSection from "./_components/our-approach-section";
import KeysAreaSection from "./_components/keys-area-section";
import RightSupportSection from "./_components/right-support-section";
import WhyChooseUsSection from "./_components/why-choose-us-section";
import FAQsSection, { FAQ } from "@/components/faqs-section";
import SupportingYouSection from "@/components/supporting-you-section";

const title = "Skills Development | NDIS Capacity Building Support Services";
const description = "Professional skills development support for NDIS participants. Building independence, daily living skills, communication, and social skills with person-centred approach.";

export const metadata: Metadata = {
    title: title,
    description: description,
    keywords: [
        "skills development",
        "NDIS skills development",
        "capacity building",
        "NDIS capacity building",
        "daily living skills",
        "communication skills development",
        "social skills training",
        "emotional regulation skills",
        "community access skills",
        "functional skills development",
        "behaviour support skills",
        "independence building",
        "life skills training",
        "NDIS funded skills development",
        "allied health skills development",
        "behaviour support practitioner",
        "person-centred skills development",
        "strength-based learning",
        "real-world skills training",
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
        url: "/services/behaviour-support/skills-development",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: title,
        description: description,
    },
    alternates: {
        canonical: "/services/behaviour-support/skills-development",
    },
};


export default function SkillsDevelopmentPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "What is skills development under the NDIS?",
            answer: "Skills development focuses on building abilities that support independence, participation, and wellbeing across daily life.",
        },
        {
            id: "2",
            question: "Who is skills development suitable for?",
            answer: "Children, adolescents, and adults who want to develop practical, social, emotional, or functional skills.",
        },
        {
            id: "3",
            question: "How is skills development different from therapy?",
            answer: "Skills development focuses on applying and practising skills in real-world settings, often alongside therapeutic supports.",
        },
        {
            id: "4",
            question: "Is skills development funded by the NDIS?",
            answer: "Yes. Skills development is commonly funded under Capacity Building categories depending on goals and supports.",
        },
        {
            id: "5",
            question: "How long does skills development take?",
            answer: "Timeframes vary based on goals and complexity, with ongoing review to support sustained progress.",
        },
        {
            id: "6",
            question: "Can skills development reduce behaviours of concern?",
            answer: "Yes. Developing alternative skills can reduce frustration and reliance on challenging behaviours.",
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