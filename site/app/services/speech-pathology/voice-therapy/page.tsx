import type { Metadata } from "next";
import HeroSection from "./_components/hero-section";
import WhySection from "./_components/why-section";
import OurApproachSection from "./_components/our-approach-section";
import KeysAreaSection from "./_components/keys-area-section";
import RightSupportSection from "./_components/right-support-section";
import WhyChooseUsSection from "./_components/why-choose-us-section";
import FAQsSection, { FAQ } from "@/components/faqs-section";
import SupportingYouSection from "@/components/supporting-you-section";

const title = "Voice Therapy Services | Speech Pathology NDIS Services";
const description = "Supporting healthy, confident and sustainable voice use. Evidence-based voice therapy for all ages and professional voice users.";

export const metadata: Metadata = {
    title: title,
    description: description,
    keywords: [
        "voice therapy",
        "voice problems",
        "hoarseness",
        "vocal fatigue",
        "voice loss",
        "vocal difficulties",
        "voice disorders",
        "speech pathology",
        "speech pathologist",
        "voice assessment",
        "vocal health",
        "professional voice users",
        "voice therapy for teachers",
        "voice therapy for performers",
        "vocal overuse",
        "voice strain",
        "throat discomfort",
        "pitch difficulties",
        "volume difficulties",
        "NDIS voice therapy",
        "allied health voice therapy",
        "vocal wellbeing",
        "Australia",
        "Melbourne",
        "Sydney",
    ],
    openGraph: {
        title: title,
        description: description,
        url: "/services/speech-pathology/voice-therapy",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: title,
        description: description,
    },
    alternates: {
        canonical: "/services/speech-pathology/voice-therapy",
    },
};


export default function VoiceTherapyPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "What is voice therapy?",
            answer: "Voice therapy supports individuals experiencing voice difficulties by improving vocal efficiency, quality and endurance while reducing strain.",
        },
        {
            id: "2",
            question: "What causes voice problems?",
            answer: "Voice problems can result from vocal overuse, illness, reflux, neurological conditions, injury, stress or changes in voice use demands.",
        },
        {
            id: "3",
            question: "Who can benefit from voice therapy?",
            answer: "Children, adolescents and adults with voice strain, hoarseness, vocal fatigue or voice-related communication difficulties can benefit from therapy.",
        },
        {
            id: "4",
            question: "Do I need a referral for voice therapy?",
            answer: "No referral is required. You can contact Anaya Therapy directly to book an assessment or appointment.",
        },
        {
            id: "5",
            question: "Can voice therapy help professionals who use their voice a lot?",
            answer: "Yes. Voice therapy is highly effective for teachers, presenters, singers and others who rely heavily on their voice.",
        },
        {
            id: "6",
            question: "Is voice therapy funded by the NDIS or other options?",
            answer: "Voice therapy may be funded through the NDIS, Medicare care plans, private health insurance or self-funded options. Our team can assist with funding pathways.",
        },
        {
            id: "7",
            question: "How long does voice therapy take?",
            answer: "Therapy duration varies depending on individual needs and goals. Your speech pathologist will discuss progress expectations following assessment.",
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