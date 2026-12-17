import type { Metadata } from "next";
import HeroSection from "./_components/hero-section";
import WhySection from "./_components/why-section";
import OurApproachSection from "./_components/our-approach-section";
import KeysAreaSection from "./_components/keys-area-section";
import RightSupportSection from "./_components/right-support-section";
import WhyChooseUsSection from "./_components/why-choose-us-section";
import FAQsSection, { FAQ } from "@/components/faqs-section";
import SupportingYouSection from "@/components/supporting-you-section";

const title = "Speech Therapy Services | Speech Pathology NDIS Services";
const description = "Supporting clear, confident communication at every stage of life. Evidence-based speech pathology services for children and adults.";

export const metadata: Metadata = {
    title: title,
    description: description,
    keywords: [
        "speech therapy",
        "speech pathology",
        "speech pathologist",
        "speech and language therapy",
        "speech sounds",
        "language development",
        "fluency therapy",
        "stuttering therapy",
        "voice therapy",
        "communication difficulties",
        "speech therapy for children",
        "speech therapy for adults",
        "NDIS speech therapy",
        "allied health speech therapy",
        "speech clarity",
        "expressive language",
        "receptive language",
        "speech intelligibility",
        "Australia",
        "Melbourne",
        "Sydney",
    ],
    openGraph: {
        title: title,
        description: description,
        url: "/services/speech-pathology/speech-therapy",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: title,
        description: description,
    },
    alternates: {
        canonical: "/services/speech-pathology/speech-therapy",
    },
};


export default function SpeechTherapyPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "What does a speech therapist do?",
            answer: "A speech therapist (speech pathologist) assesses and treats difficulties with speech, language, communication, voice, fluency and social interaction. Therapy focuses on improving clear, confident communication in everyday life.",
        },
        {
            id: "2",
            question: "When should I see a speech therapist?",
            answer: "You should consider speech therapy if communication difficulties are affecting learning, social interaction, confidence or daily functioning - or if you are concerned about speech or language development at any age.",
        },
        {
            id: "3",
            question: "What age should speech therapy start?",
            answer: "Speech therapy can begin as early as toddlerhood and is effective across the lifespan. Early intervention often leads to stronger outcomes, but adults can also benefit significantly from therapy.",
        },
        {
            id: "4",
            question: "Do I need a referral for speech therapy?",
            answer: "No referral is required to access speech therapy at Anaya Therapy. You can contact us directly to book an assessment or appointment.",
        },
        {
            id: "5",
            question: "How long does speech therapy take to work?",
            answer: "Progress varies depending on individual needs, goals and frequency of sessions. Some people notice improvements quickly, while others require longer-term support. Your therapist will discuss expectations after assessment.",
        },
        {
            id: "6",
            question: "Is speech therapy covered by the NDIS or other funding?",
            answer: "Speech therapy may be funded through the NDIS, Medicare (with a care plan), private health insurance or self-funded options. Our team can help you understand your funding options.",
        },
        {
            id: "7",
            question: "What happens in a speech therapy session?",
            answer: "Sessions are tailored to the individual and may include structured activities, conversation practice, skill-building exercises and strategies to use outside therapy in daily life.",
        },
        {
            id: "8",
            question: "Can parents or carers be involved in speech therapy?",
            answer: "Yes. Parent and carer involvement is strongly encouraged, as practising strategies at home supports faster and more consistent progress.",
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