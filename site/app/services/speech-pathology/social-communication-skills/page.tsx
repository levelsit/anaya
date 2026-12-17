import type { Metadata } from "next";
import HeroSection from "./_components/hero-section";
import WhySection from "./_components/why-section";
import OurApproachSection from "./_components/our-approach-section";
import KeysAreaSection from "./_components/keys-area-section";
import RightSupportSection from "./_components/right-support-section";
import WhyChooseUsSection from "./_components/why-choose-us-section";
import FAQsSection, { FAQ } from "@/components/faqs-section";
import SupportingYouSection from "@/components/supporting-you-section";

const title = "Social Communication Skills | Speech Pathology Services";
const description = "Supporting confident, meaningful communication in everyday social situations. Evidence-based social communication therapy.";

export const metadata: Metadata = {
    title: title,
    description: description,
    keywords: [
        "social communication",
        "social communication skills",
        "social communication therapy",
        "conversation skills",
        "social skills",
        "social interaction",
        "non-verbal communication",
        "social cues",
        "body language",
        "speech pathology",
        "speech pathologist",
        "social communication difficulties",
        "pragmatic language",
        "social skills therapy",
        "conversation therapy",
        "social communication for children",
        "social communication for adults",
        "NDIS social communication therapy",
        "allied health social communication",
        "understanding social rules",
        "social communication assessment",
        "Australia",
        "Melbourne",
        "Sydney",
    ],
    openGraph: {
        title: title,
        description: description,
        url: "/services/speech-pathology/social-communication-skills",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: title,
        description: description,
    },
    alternates: {
        canonical: "/services/speech-pathology/social-communication-skills",
    },
};


export default function SocialCommunicationSkillsPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "What is the difference between social communication and language?",
            answer: "Language focuses on understanding and using words and sentences, while social communication focuses on how language and non-verbal communication are used in social interactions."
        },
        {
            id: "2",
            question: "Who benefits from social communication therapy?",
            answer: "Children, adolescents and adults who experience difficulty with social interaction, conversation skills or understanding social cues may benefit from social communication support."
        },
        {
            id: "3",
            question: "Is social communication therapy only for children?",
            answer: "No. Social communication therapy supports individuals of all ages, including adolescents and adults who experience ongoing social communication challenges."
        },
        {
            id: "4",
            question: "Do I need a referral to access social communication therapy?",
            answer: "No referral is required. You can contact Anaya Therapy directly to book an appointment."
        },
        {
            id: "5",
            question: "What happens in a social communication therapy session?",
            answer: "Sessions may include structured activities, role-play, real-life scenarios and strategies to support social interaction outside therapy."
        },
        {
            id: "6",
            question: "Is social communication therapy funded by the NDIS or other options?",
            answer: "Social communication therapy may be funded through the NDIS, Medicare care plans, private health insurance or self-funded options. Our team can help you understand funding pathways."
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