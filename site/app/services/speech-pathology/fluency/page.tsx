import type { Metadata } from "next";
import HeroSection from "./_components/hero-section";
import WhySection from "./_components/why-section";
import OurApproachSection from "./_components/our-approach-section";
import KeysAreaSection from "./_components/keys-area-section";
import RightSupportSection from "./_components/right-support-section";
import WhyChooseUsSection from "./_components/why-choose-us-section";
import FAQsSection, { FAQ } from "@/components/faqs-section";
import SupportingYouSection from "@/components/supporting-you-section";

const title = "Fluency Therapy Services | Stuttering Support Speech Path";
const description = "Supporting confident communication and participation through improved fluency. Evidence-based stuttering therapy for all ages.";

export const metadata: Metadata = {
    title: title,
    description: description,
    keywords: [
        "fluency therapy",
        "stuttering therapy",
        "fluency difficulties",
        "stuttering",
        "speech fluency",
        "stammering",
        "speech blocks",
        "speech repetitions",
        "speech prolongations",
        "speech pathology",
        "speech pathologist",
        "fluency assessment",
        "stuttering treatment",
        "fluency therapy for children",
        "fluency therapy for adults",
        "stuttering support",
        "speech tension",
        "communication confidence",
        "NDIS fluency therapy",
        "allied health fluency",
        "early fluency intervention",
        "speech flow",
        "Australia",
        "Melbourne",
        "Sydney",
    ],
    openGraph: {
        title: title,
        description: description,
        url: "/services/speech-pathology/fluency",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: title,
        description: description,
    },
    alternates: {
        canonical: "/services/speech-pathology/fluency",
    },
};


export default function FluencyPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "What is fluency therapy?",
            answer: "Fluency therapy supports individuals who experience disruptions in speech flow, such as stuttering, helping improve communication comfort and confidence.",
        },
        {
            id: "2",
            question: "Who can benefit from fluency therapy?",
            answer: "Children, adolescents and adults who experience stuttering or speech flow difficulties can benefit from fluency therapy.",
        },
        {
            id: "3",
            question: "Does fluency therapy aim to \"cure\" stuttering?",
            answer: "Fluency therapy focuses on effective communication, confidence and managing speech - not eliminating a person's voice or identity.",
        },
        {
            id: "4",
            question: "Do I need a referral for fluency therapy?",
            answer: "No referral is required. You can contact Anaya Therapy directly to book an assessment.",
        },
        {
            id: "5",
            question: "Is fluency therapy funded by the NDIS or other options?",
            answer: "Fluency therapy may be funded through the NDIS, Medicare care plans, private health insurance or self-funded options. Our team can assist with funding pathways.",
        },
        {
            id: "6",
            question: "How long does fluency therapy take?",
            answer: "Therapy duration varies depending on individual goals and needs. Progress is reviewed regularly with your speech pathologist.",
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