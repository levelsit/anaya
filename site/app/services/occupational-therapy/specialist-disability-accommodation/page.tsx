import type { Metadata } from "next";
import HeroSection from "./_components/hero-section";
import WhySection from "./_components/why-section";
import OurApproachSection from "./_components/our-approach-section";
import KeysAreaSection from "./_components/keys-area-section";
import RightSupportSection from "./_components/right-support-section";
import WhyChooseUsSection from "./_components/why-choose-us-section";
import FAQsSection, { FAQ } from "@/components/faqs-section";
import SupportingYouSection from "@/components/supporting-you-section";

const title = "Specialist Disability Accommodation | SDA OT Services";
const description = "Occupational therapy support for accessible, safe, and fit-for-purpose housing. NDIS SDA assessments and reports.";

export const metadata: Metadata = {
    title: title,
    description: description,
    keywords: [
        "specialist disability accommodation",
        "SDA",
        "NDIS SDA",
        "SDA assessment",
        "SDA eligibility",
        "occupational therapy SDA",
        "functional needs assessment",
        "SDA reports",
        "disability accommodation",
        "accessible housing",
        "SDA provider support",
        "SDA planning",
        "NDIS accommodation",
        "occupational therapy",
        "allied health",
        "SDA reviews",
        "disability housing",
        "Australia",
        "Melbourne",
        "Sydney",
    ],
    openGraph: {
        title: title,
        description: description,
        url: "/services/occupational-therapy/specialist-disability-accommodation",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: title,
        description: description
    },
    alternates: {
        canonical: "/services/occupational-therapy/specialist-disability-accommodation",
    },
};


export default function SpecialistDisabilityAccommodationPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "What is the role of an occupational therapist in SDA? ",
            answer: "Occupational therapists assess functional needs, provide environmental recommendations, and prepare reports that support SDA eligibility, planning, and ongoing suitability."
        },
        {
            id: "2",
            question: "Can occupational therapy reports support SDA access or reviews?",
            answer: "Yes. We complete assessments and reports that may support SDA eligibility, access, or reviews, where appropriate and aligned with NDIS requirements.",
        },
        {
            id: "3",
            question: "Do you work with SDA providers and builders?",
            answer: "Yes. With consent, we collaborate with SDA providers, designers, builders, and other professionals to support appropriate housing outcomes."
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