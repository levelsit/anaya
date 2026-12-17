import type { Metadata } from "next";
import HeroSection from "./_components/hero-section";
import WhySection from "./_components/why-section";
import OurApproachSection from "./_components/our-approach-section";
import KeysAreaSection from "./_components/keys-area-section";
import RightSupportSection from "./_components/right-support-section";
import FAQsSection, { FAQ } from "@/components/faqs-section";
import SupportingYouSection from "@/components/supporting-you-section";
import WhyChooseUsSection from "./_components/why-choose-us-section";

const title = "Assessment and Reports | Speech Pathology Services NDIS";
const description = "Clear, evidence-based assessments to support decision-making, funding, and planning across all ages.";

export const metadata: Metadata = {
    title: title,
    description: description,
    keywords: [
        "speech pathology assessment",
        "speech pathology reports",
        "speech assessment",
        "communication assessment",
        "NDIS reports",
        "functional capacity assessment",
        "initial assessment reports",
        "progress reports",
        "school reports",
        "speech pathologist",
        "speech pathology assessment for children",
        "speech pathology assessment for adults",
        "NDIS speech pathology reports",
        "allied health assessment",
        "speech and language assessment",
        "comprehensive assessment",
        "evidence-based assessment",
        "assessment reports",
        "Australia",
        "Melbourne",
        "Sydney",
    ],
    openGraph: {
        title: title,
        description: description,
        url: "/services/speech-pathology/assessment-and-reports",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: title,
        description: description,
    },
    alternates: {
        canonical: "/services/speech-pathology/assessment-and-reports",
    },
};


export default function AssessmentAndReportsPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "Do I need a referral for a speech pathology assessment?",
            answer: "No referral is required. You can contact Anaya Therapy directly to book an assessment.",
        },
        {
            id: "2",
            question: "Are assessments and reports available for all ages?",
            answer: "Yes. We provide speech pathology assessments and reports for children, adolescents and adults.",
        },
        {
            id: "3",
            question: "Can reports be used for NDIS funding or plan reviews?",
            answer: "Yes. Our reports are suitable for NDIS access, reviews and ongoing support documentation.",
        },
        {
            id: "4",
            question: "How long does a speech pathology assessment take?",
            answer: "Assessment length varies depending on the areas being assessed. This will be discussed when booking.",
        },
        {
            id: "5",
            question: "How long does it take to receive the report?",
            answer: "Report timeframes depend on assessment complexity. Your speech pathologist will confirm delivery timelines during the assessment process.",
        },
        {
            id: "6",
            question: "Will the results be explained to me?",
            answer: "Yes. We ensure you understand the findings and recommendations before finalising next steps.",
        },
        {
            id: "7",
            question: "Will I receive a written report?",
            answer: "Yes. All assessments include a clear, professional written report outlining assessment findings, functional impact and practical recommendations tailored to your needs and goals.",
        },
        {
            id: "8",
            question: "Can you complete reports for NDIS access or plan reviews?",
            answer: "Yes. We complete speech pathology reports to support NDIS access requests, plan reviews and ongoing funding needs, aligned with current NDIS requirements.",
        },
        {
            id: "9",
            question: "Do you liaise with other professionals or supports?",
            answer: "Yes. With your consent, we can collaborate with educators, support coordinators, allied health professionals and medical providers to ensure consistent, coordinated care.",
        },
        {
            id: "10",
            question: "Do you offer NDIS and private funding options?",
            answer: "Yes. We support NDIS-funded, Medicare (with a care plan), private health insurance and self-funded clients. Our team can help you understand the most suitable funding options.",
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