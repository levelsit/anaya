import type { Metadata } from "next";
import HeroSection from "./_components/hero-section";
import WhySection from "./_components/why-section";
import OurApproachSection from "./_components/our-approach-section";
import KeysAreaSection from "./_components/keys-area-section";
import RightSupportSection from "./_components/right-support-section";
import WhyChooseUsSection from "./_components/why-choose-us-section";
import FAQsSection, { FAQ } from "@/components/faqs-section";
import SupportingYouSection from "@/components/supporting-you-section";

const title = "Language Development Therapy | Speech Pathology Services";
const description = "Supporting understanding, expression and communication at every stage of life. Evidence-based language therapy.";

export const metadata: Metadata = {
    title: title,
    description: description,
    keywords: [
        "language development",
        "language therapy",
        "receptive language",
        "expressive language",
        "language development therapy",
        "speech pathology",
        "speech pathologist",
        "language difficulties",
        "language comprehension",
        "vocabulary development",
        "sentence formation",
        "language skills",
        "communication skills",
        "language therapy for children",
        "language therapy for adults",
        "NDIS language therapy",
        "allied health language therapy",
        "understanding language",
        "using language",
        "language assessment",
        "Australia",
        "Melbourne",
        "Sydney",
    ],
    openGraph: {
        title: title,
        description: description,
        url: "/services/speech-pathology/language-development",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: title,
        description: description,
    },
    alternates: {
        canonical: "/services/speech-pathology/language-development",
    },
};


export default function LanguageDevelopmentPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "What is the difference between speech and language?",
            answer: "Speech refers to how sounds are produced and spoken clearly, while language relates to understanding and using words, sentences and meaning. Language development therapy focuses on comprehension and expression rather than pronunciation."
        },
        {
            id: "2",
            question: "When should my child see a speech pathologist for language development?",
            answer: "If your child has difficulty understanding instructions, using words or sentences, learning new vocabulary or expressing ideas, a speech pathology assessment can help determine whether language support is needed."
        },
        {
            id: "3",
            question: "Can language development therapy support learning at school?",
            answer: "Yes. Language skills are closely linked to learning, literacy and classroom participation. Language therapy can support understanding instructions, expressing ideas and engaging more confidently in learning activities."
        },
        {
            id: "4",
            question: "Do you support adults with language difficulties?",
            answer: "Yes. We work with adolescents and adults who experience language difficulties due to developmental differences, neurological conditions, injury or illness.",
        },
        {
            id: "5",
            question: "Is language development therapy covered by the NDIS?",
            answer: "Language development therapy is commonly funded through the NDIS for participants whose plans include capacity-building supports."
        },
        {
            id: "6",
            question: "Do you offer telehealth language development therapy?",
            answer: "Yes. Telehealth can be an effective and flexible option for language development support, depending on individual needs and goals."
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