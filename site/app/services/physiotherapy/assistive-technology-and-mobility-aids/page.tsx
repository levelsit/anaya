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
    title: "Assistive Technology and Mobility Aids",
    description:
        "Improving safety and independence through evidence-based physiotherapy. Our physiotherapists provide assessments and equipment prescriptions for mobility aids and assistive technology.",
    keywords: [
        "assistive technology",
        "mobility aids",
        "walking frames",
        "wheelchairs",
        "crutches",
        "mobility scooters",
        "postural support",
        "seating solutions",
        "transfer aids",
        "hoists",
        "orthoses",
        "bracing",
        "daily living equipment",
        "NDIS assistive technology",
        "equipment prescription",
        "mobility assessment",
        "physiotherapy assessment",
        "functional independence",
        "safety equipment",
        "environmental adaptations",
        "physiotherapy services",
        "NDIS physiotherapy",
        "Medicare physiotherapy",
        "allied health",
        "Australia",
        "Melbourne",
        "Sydney",
    ],
    openGraph: {
        title: "Assistive Technology and Mobility Aids | Anaya Therapy",
        description:
            "Improving safety and independence through evidence-based physiotherapy. Our physiotherapists provide assessments and equipment prescriptions for mobility aids and assistive technology.",
        url: "/services/physiotherapy/assistive-technology-and-mobility-aids",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Assistive Technology and Mobility Aids | Anaya Therapy",
        description:
            "Improving safety and independence through evidence-based physiotherapy. Our physiotherapists provide assessments and equipment prescriptions for mobility aids and assistive technology.",
    },
    alternates: {
        canonical: "/services/physiotherapy/assistive-technology-and-mobility-aids",
    },
};


export default function AssistiveTechnologyAndMobilityAidsPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "What is assistive technology in physiotherapy?",
            answer: "Equipment or devices prescribed to support mobility, posture, safety, and functional independence.",
        },
        {
            id: "2",
            question: "Do I need an assessment before getting equipment?",
            answer: "Yes, physiotherapy assessment ensures the equipment is safe, appropriate, and effective.",
        },
        {
            id: "3",
            question: "Can you help with NDIS assistive technology funding?",
            answer: "Yes, we provide assessments and reports aligned with NDIS requirements.",
        },
        {
            id: "4",
            question: "Will you train me to use the equipment?",
            answer: "Absolutely, we provide education and guidance to ensure safe and confident use.",
        },
        {
            id: "5",
            question: "Do you review existing equipment?",
            answer: "Yes, we assess whether current equipment remains suitable as needs change.",
        },
        {
            id: "6",
            question: "Can this support be provided in the community or at home?",
            answer: "Yes, assessments can occur in clinic, home, school, or community settings as required.",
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