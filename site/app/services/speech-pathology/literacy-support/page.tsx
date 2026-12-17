import type { Metadata } from "next";
import HeroSection from "./_components/hero-section";
import WhySection from "./_components/why-section";
import OurApproachSection from "./_components/our-approach-section";
import KeysAreaSection from "./_components/keys-area-section";
import RightSupportSection from "./_components/right-support-section";
import WhyChooseUsSection from "./_components/why-choose-us-section";
import FAQsSection, { FAQ } from "@/components/faqs-section";
import SupportingYouSection from "@/components/supporting-you-section";

const title = "Literacy Support Services | Speech Pathology NDIS Services";
const description = "Building reading, writing and learning skills for everyday success. Evidence-based literacy support for all ages.";

export const metadata: Metadata = {
    title: title,
    description: description,
    keywords: [
        "literacy support",
        "literacy therapy",
        "reading support",
        "writing support",
        "reading difficulties",
        "writing difficulties",
        "literacy skills",
        "phonological awareness",
        "reading comprehension",
        "reading fluency",
        "spelling support",
        "written expression",
        "speech pathology",
        "speech pathologist",
        "literacy assessment",
        "reading therapy",
        "writing therapy",
        "literacy support for children",
        "literacy support for adults",
        "NDIS literacy support",
        "allied health literacy",
        "learning difficulties",
        "academic support",
        "Australia",
        "Melbourne",
        "Sydney",
    ],
    openGraph: {
        title: title,
        description: description,
        url: "/services/speech-pathology/literacy-support",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: title,
        description: description,
    },
    alternates: {
        canonical: "/services/speech-pathology/literacy-support",
    },
};


export default function LiteracySupportPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "How is speech pathology literacy support different from tutoring?",
            answer: "Speech pathologists address the underlying language skills that affect reading and writing, not just surface-level practice."
        },
        {
            id: "2",
            question: "Who can benefit from literacy support?",
            answer: "Children, adolescents and adults with reading, spelling, writing or comprehension difficulties can benefit from speech pathology-led literacy support."
        },
        {
            id: "3",
            question: "Do I need a referral for literacy support?",
            answer: "No referral is required. You can contact Anaya Therapy directly to book an assessment."
        },
        {
            id: "4",
            question: "Can literacy support help adults as well as children?",
            answer: "Yes. Literacy therapy can support adolescents and adults with study, workplace and everyday literacy demands.",
        },
        {
            id: "5",
            question: "Is literacy support funded by the NDIS or other options?",
            answer: "Literacy support may be funded through the NDIS, Medicare care plans, private health insurance or self-funded options. Our team can assist with funding pathways.",
        },
        {
            id: "6",
            question: "How long does literacy therapy take?",
            answer: "Timeframes vary depending on individual goals and needs. Your speech pathologist will discuss progress expectations following assessment.",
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