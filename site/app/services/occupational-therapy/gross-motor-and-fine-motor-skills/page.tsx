import type { Metadata } from "next";
import HeroSection from "./_components/hero-section";
import WhySection from "./_components/why-section";
import OurApproachSection from "./_components/our-approach-section";
import KeysAreaSection from "./_components/keys-area-section";
import RightSupportSection from "./_components/right-support-section";
import WhyChooseUsSection from "./_components/why-choose-us-section";
import FAQsSection, { FAQ } from "@/components/faqs-section";
import SupportingYouSection from "@/components/supporting-you-section";

const title = "Gross Motor & Fine Motor Skills | OT Services";
const description = "Building strength, coordination, and functional movement for everyday life. Occupational therapy for all ages.";

export const metadata: Metadata = {
    title: title,
    description: description,
    keywords: [
        "gross motor skills",
        "fine motor skills",
        "motor skills development",
        "occupational therapy",
        "coordination",
        "dexterity",
        "hand strength",
        "motor control",
        "physical development",
        "occupational therapy for children",
        "occupational therapy for adults",
        "motor skill assessment",
        "motor skill intervention",
        "NDIS occupational therapy",
        "allied health",
        "rehabilitation",
        "functional movement",
        "Australia",
        "Melbourne",
        "Sydney",
    ],
    openGraph: {
        title: title,
        description: description,
        url: "/services/occupational-therapy/gross-motor-and-fine-motor-skills",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: title,
        description: description
    },
    alternates: {
        canonical: "/services/occupational-therapy/gross-motor-and-fine-motor-skills",
    },
};


export default function GrossMotorAndFineMotorSkillsPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "Who can access Gross Motor & Fine Motor Skills support?",
            answer: "This service is suitable for individuals of all ages, including children, adolescents, adults, and older adults.",
        },
        {
            id: "2",
            question: "How often are sessions?",
            answer: "Session frequency is tailored to individual goals and needs and may be weekly, fortnightly, or time-limited."
        },
        {
            id: "3",
            question: "Where are sessions delivered? ",
            answer: "Sessions may be delivered in-clinic, at home, or in community settings, depending on location and needs.",
        },
        {
            id: "4",
            question: "Do I need a diagnosis to access this service? ",
            answer: "No. Occupational therapy can support motor skill development with or without a formal diagnosis."
        },
        {
            id: "5",
            question: "Do you provide claims through NDIS or private health?",
            answer: "Yes. We provide services under NDIS funding (where aligned with plan goals) as well as private funding options. Our team can assist you in understanding funding pathways and support available.",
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