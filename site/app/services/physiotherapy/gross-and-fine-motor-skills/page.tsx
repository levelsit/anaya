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
    title: "Gross and Fine Motor Skills",
    description:
        "Evidence-based physiotherapy to support motor development and coordination. Our paediatric physiotherapists improve strength, dexterity, and functional movement in children.",
    keywords: [
        "gross motor skills",
        "fine motor skills",
        "motor development",
        "coordination",
        "balance",
        "strength",
        "dexterity",
        "motor planning",
        "paediatric physiotherapy",
        "children physiotherapy",
        "motor skills therapy",
        "functional movement",
        "postural control",
        "hand-eye coordination",
        "physiotherapy services",
        "NDIS physiotherapy",
        "Medicare physiotherapy",
        "paediatric allied health",
        "motor delays",
        "developmental delays",
        "Australia",
        "Melbourne",
        "Sydney",
    ],
    openGraph: {
        title: "Gross and Fine Motor Skills | Anaya Therapy",
        description:
            "Evidence-based physiotherapy to support motor development and coordination. Our paediatric physiotherapists improve strength, dexterity, and functional movement in children.",
        url: "/services/physiotherapy/gross-and-fine-motor-skills",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Gross and Fine Motor Skills | Anaya Therapy",
        description:
            "Evidence-based physiotherapy to support motor development and coordination. Our paediatric physiotherapists improve strength, dexterity, and functional movement in children.",
    },
    alternates: {
        canonical: "/services/physiotherapy/gross-and-fine-motor-skills",
    },
};


export default function GrossAndFineMotorSkillsPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "What is gross and fine motor skills physiotherapy?",
            answer: "Targeted therapy to improve coordination, strength, dexterity, balance, and functional movement.",
        },
        {
            id: "2",
            question: "At what age can therapy begin?",
            answer: "Support can start at any age, with programs tailored to your child's developmental stage and needs.",
        },
        {
            id: "3",
            question: "How often should my child attend sessions?",
            answer: "Frequency depends on individual goals and needs; typically 1–2 sessions per week, reviewed regularly.",
        },
        {
            id: "4",
            question: "Can therapy support children with developmental delays or neurological conditions?",
            answer: "Yes, programs are customised for a wide range of developmental and neurological needs.",
        },
        {
            id: "5",
            question: "Will exercises be applicable at home and school?",
            answer: "Absolutely, therapy includes practical strategies that can be integrated into daily routines.",
        },
        {
            id: "6",
            question: "Can this service be funded through the NDIS?",
            answer: "Yes, paediatric physiotherapy may be funded under NDIS capacity-building or functional support plans when aligned with goals.",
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