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
    title: "Bike Riding and Adaptive Bikes",
    description:
        "Supporting safe, confident cycling through evidence-based physiotherapy. Our physiotherapists provide assessments, bike riding programs, and adaptive bike prescription.",
    keywords: [
        "bike riding therapy",
        "adaptive bikes",
        "cycling support",
        "bike riding physiotherapy",
        "adaptive bike assessment",
        "balance bike",
        "tricycle",
        "tandem bike",
        "cycling skills",
        "bike handling",
        "cycling confidence",
        "motor learning",
        "cycling safety",
        "functional mobility",
        "recreational cycling",
        "community participation",
        "cycling training",
        "pedalling skills",
        "steering and braking",
        "physiotherapy services",
        "NDIS physiotherapy",
        "Medicare physiotherapy",
        "allied health",
        "Australia",
        "Melbourne",
        "Sydney",
    ],
    openGraph: {
        title: "Bike Riding and Adaptive Bikes | Anaya Therapy",
        description:
            "Supporting safe, confident cycling through evidence-based physiotherapy. Our physiotherapists provide assessments, bike riding programs, and adaptive bike prescription.",
        url: "/services/physiotherapy/bike-riding-and-adaptive-bikes",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Bike Riding and Adaptive Bikes | Anaya Therapy",
        description:
            "Supporting safe, confident cycling through evidence-based physiotherapy. Our physiotherapists provide assessments, bike riding programs, and adaptive bike prescription.",
    },
    alternates: {
        canonical: "/services/physiotherapy/bike-riding-and-adaptive-bikes",
    },
};


export default function BikeRidingAndAdaptiveBikesPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "Who can benefit from bike riding physiotherapy?",
            answer: "Children and adults who experience difficulty with balance, coordination, strength, or confidence when riding a bike.",
        },
        {
            id: "2",
            question: "Do you help with adaptive bike selection?",
            answer: "Yes, we assess needs and recommend appropriate adaptive bikes and supports.",
        },
        {
            id: "3",
            question: "Can this be funded through the NDIS?",
            answer: "Yes, adaptive bike assessments and physiotherapy may be funded when aligned with NDIS goals.",
        },
        {
            id: "4",
            question: "Where do sessions take place?",
            answer: "Sessions may occur in clinic, community spaces, or appropriate outdoor environments.",
        },
        {
            id: "5",
            question: "Is bike riding therapy suitable for beginners?",
            answer: "Absolutely, programs are tailored to all skill levels, from beginners to advanced riders.",
        },
        {
            id: "6",
            question: "Will skills transfer to independent riding?",
            answer: "Where appropriate, therapy focuses on building skills that support safe, independent cycling.",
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