import type { Metadata } from "next";
import HeroSection from "./_components/hero-section";
import WhySection from "./_components/why-section";
import OurApproachSection from "./_components/our-approach-section";
import KeysAreaSection from "./_components/keys-area-section";
import RightSupportSection from "./_components/right-support-section";
import WhyChooseUsSection from "./_components/why-choose-us-section";
import FAQsSection, { FAQ } from "@/components/faqs-section";
import SupportingYouSection from "@/components/supporting-you-section";

const title = "Swallowing and Feeding Therapy | Speech Pathology Services";
const description = "Supporting safe eating, drinking and mealtime confidence. Evidence-based swallowing and feeding therapy for all ages.";

export const metadata: Metadata = {
    title: title,
    description: description,
    keywords: [
        "swallowing therapy",
        "feeding therapy",
        "dysphagia",
        "swallowing difficulties",
        "feeding difficulties",
        "swallowing and feeding",
        "speech pathology",
        "speech pathologist",
        "swallowing assessment",
        "feeding assessment",
        "mealtime difficulties",
        "choking during meals",
        "food texture difficulties",
        "swallowing therapy for children",
        "swallowing therapy for adults",
        "feeding therapy for children",
        "feeding therapy for adults",
        "NDIS swallowing therapy",
        "NDIS feeding therapy",
        "allied health swallowing",
        "safe eating and drinking",
        "mealtime support",
        "Australia",
        "Melbourne",
        "Sydney",
    ],
    openGraph: {
        title: title,
        description: description,
        url: "/services/speech-pathology/swallowing-and-feeding",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: title,
        description: description,
    },
    alternates: {
        canonical: "/services/speech-pathology/swallowing-and-feeding",
    },
};


export default function SwallowingAndFeedingPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "What is dysphagia?",
            answer: "Dysphagia is the medical term used to describe difficulties with swallowing. It can affect the safety and efficiency of eating and drinking and may require assessment and support from a speech pathologist."
        },
        {
            id: "2",
            question: "When should I seek help for swallowing or feeding difficulties?",
            answer: "You should seek support if there are concerns about choking, coughing during meals, prolonged mealtimes, discomfort, restricted intake or changes in swallowing ability."
        },
        {
            id: "3",
            question: "Do speech pathologists work with feeding difficulties in children?",
            answer: "Yes. Speech pathologists support infants and children with feeding and swallowing difficulties, including challenges with textures, transitions to solids and mealtime behaviours."
        },
        {
            id: "4",
            question: "Do you support adults with swallowing difficulties?",
            answer: "Yes. We work with adolescents and adults who experience swallowing difficulties due to neurological conditions, illness, injury or ageing.",
        },
        {
            id: "5",
            question: "Do I need a referral for swallowing or feeding therapy?",
            answer: "No referral is required. You can contact Anaya Therapy directly to book an assessment."
        },
        {
            id: "6",
            question: "Is swallowing and feeding therapy funded by the NDIS or other options?",
            answer: "Swallowing and feeding therapy may be funded through the NDIS, Medicare care plans, private health insurance or self-funded options. Our team can assist with funding pathways."
        },
        {
            id: "7",
            question: "What happens in a swallowing or feeding therapy session?",
            answer: "Sessions may include assessment of swallowing safety, practical feeding strategies, texture recommendations and exercises to support safer eating and drinking."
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