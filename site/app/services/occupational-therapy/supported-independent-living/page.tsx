import type { Metadata } from "next";
import HeroSection from "./_components/hero-section";
import WhySection from "./_components/why-section";
import OurApproachSection from "./_components/our-approach-section";
import KeysAreaSection from "./_components/keys-area-section";
import RightSupportSection from "./_components/right-support-section";
import WhyChooseUsSection from "./_components/why-choose-us-section";
import FAQsSection, { FAQ } from "@/components/faqs-section";
import SupportingYouSection from "@/components/supporting-you-section";

const title = "Supported Independent Living | NDIS OT Services";
const description = "Occupational therapy support for safe, functional, and sustainable independent living. NDIS-registered SIL assessments and skill development.";

export const metadata: Metadata = {
    title: title,
    description: description,
    keywords: [
        "supported independent living",
        "SIL",
        "NDIS SIL",
        "independent living support",
        "occupational therapy SIL",
        "daily living skills",
        "functional capacity assessment",
        "SIL assessment",
        "SIL funding review",
        "support worker collaboration",
        "independent living skills",
        "daily living support",
        "NDIS occupational therapy",
        "allied health",
        "independent living assessment",
        "SIL provider support",
        "functional skills",
        "Australia",
        "Melbourne",
        "Sydney",
    ],
    openGraph: {
        title: title,
        description: description,
        url: "/services/occupational-therapy/supported-independent-living",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: title,
        description: description,
    },
    alternates: {
        canonical: "/services/occupational-therapy/supported-independent-living",
    },
};


export default function SupportedIndependentLivingPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "What is the role of an occupational therapist in SIL?",
            answer: "Occupational therapists assess functional capacity, support skill development, recommend environmental supports, and collaborate with support teams to promote independence and safety in daily living.",
        },
        {
            id: "2",
            question: "Can occupational therapy support SIL funding reviews? ",
            answer: "Yes. We complete assessments and reports that may support SIL reviews or planning, where appropriate and aligned with NDIS requirements.",
        },
        {
            id: "3",
            question: "Do you work directly with support workers and SIL providers?",
            answer: "Yes. With consent, we collaborate closely with support workers, SIL providers, and other professionals to ensure strategies are practical and consistently implemented."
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