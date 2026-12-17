import type { Metadata } from "next";
import HeroSection from "./_components/hero-section";
import WhySection from "./_components/why-section";
import OurApproachSection from "./_components/our-approach-section";
import KeysAreaSection from "./_components/keys-area-section";
import RightSupportSection from "./_components/right-support-section";
import WhyChooseUsSection from "./_components/why-choose-us-section";
import FAQsSection, { FAQ } from "@/components/faqs-section";
import SupportingYouSection from "@/components/supporting-you-section";

const title = "Skill Development Programs | Occupational Therapy";
const description = "Structured programs to build practical skills for everyday life. NDIS and private-funded occupational therapy skill development.";

export const metadata: Metadata = {
    title: title,
    description: description,
    keywords: [
        "skill development programs",
        "occupational therapy programs",
        "structured therapy programs",
        "time-limited programs",
        "functional skill development",
        "group therapy programs",
        "individual therapy programs",
        "occupational therapy",
        "skill development programs",
        "NDIS programs",
        "allied health programs",
        "functional development",
        "daily living skills development",
        "community participation",
        "work skills development",
        "occupational therapy assessment",
        "Australia",
        "Melbourne",
        "Sydney",
    ],
    openGraph: {
        title: title,
        description: description,
        url: "/services/occupational-therapy/skill-development-programs",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: title,
        description: description
    },
    alternates: {
        canonical: "/services/occupational-therapy/skill-development-programs",
    },
};


export default function SkillDevelopmentProgramsPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "What is the difference between skill development programs and ongoing therapy?",
            answer: "Skill development programs are structured and time-limited, focusing on specific skills or goals, while ongoing therapy may be more flexible and open-ended.",
        },
        {
            id: "2",
            question: "Are skill development programs individual or group-based? ",
            answer: "Programs may be delivered individually or in small groups, depending on goals, needs, and availability."
        },
        {
            id: "3",
            question: "Do I need a diagnosis to access a skill development program?",
            answer: "No. Skill development programs can be accessed with or without a formal diagnosis, depending on goals and funding. ",
        },
        {
            id: "4",
            question: "Do you offer NDIS and private funding options? ",
            answer: "Yes. We provide services under NDIS funding (where aligned with plan goals) as well as private funding options. Our team can assist you in understanding funding pathways and support available.",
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