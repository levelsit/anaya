import type { Metadata } from "next";
import HeroSection from "./_components/hero-section";
import WhySection from "./_components/why-section";
import OurApproachSection from "./_components/our-approach-section";
import RightSupportSection from "./_components/right-support-section";
import WhyChooseUsSection from "./_components/why-choose-us-section";
import FAQsSection, { FAQ } from "@/components/faqs-section";
import SupportingYouSection from "@/components/supporting-you-section";

const title = "Assessment & Reports | Occupational Therapy OT";
const description = "Clear, evidence-based assessments to support decision-making, funding, and planning. NDIS and private assessments.";

export const metadata: Metadata = {
    title: title,
    description: description,
    keywords: [
        "occupational therapy assessment",
        "functional capacity assessment",
        "FCA",
        "NDIS assessment",
        "NDIS reports",
        "occupational therapy reports",
        "NDIS access reports",
        "NDIS plan review",
        "functional assessment",
        "occupational therapy evaluation",
        "assessment reports",
        "NDIS funding reports",
        "equipment assessment",
        "home modification assessment",
        "assistive technology assessment",
        "allied health assessment",
        "Australia",
        "Melbourne",
        "Sydney",
    ],
    openGraph: {
        title: title,
        description: description,
        url: "/services/occupational-therapy/assessment-and-reports",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: title,
        description: description,
    },
    alternates: {
        canonical: "/services/occupational-therapy/assessment-and-reports",
    },
};


export default function AssessmentAndReportsPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "What is an occupational therapy assessment?",
            answer: "An occupational therapy assessment evaluates how a person functions in everyday activities such as self-care, mobility, communication, regulation, and participation. It identifies strengths, support needs, and practical recommendations to guide planning, funding, or intervention. ",
        },
        {
            id: "2",
            question: "Do I need an assessment or ongoing therapy? ",
            answer: "Some people require an assessment and report only, while others proceed to ongoing therapy. This depends on the purpose of the assessment and your goals. Our team will discuss options with you following the assessment. ",
        },
        {
            id: "3",
            question: "What is a Functional Capacity Assessment (FCA)?",
            answer: "A Functional Capacity Assessment is a comprehensive evaluation of how a person manages daily activities across multiple domains. FCA reports are commonly used for NDIS access requests, plan reviews, and funding justification. "
        },
        {
            id: "4",
            question: "How long does an assessment take?",
            answer: "Assessment length varies depending on the type and purpose. Some assessments may involve a single session, while others require multiple sessions, observations, and information gathering. We will outline timeframes before commencing."
        },
        {
            id: "5",
            question: "What does the assessment process involve?",
            answer: "The process may include interviews, observation, standardised assessment tools, and review of relevant information. Where appropriate, we consider real-life environments such as home, work, education, or community settings.",
        },
        {
            id: "6",
            question: "Will I receive a written report?",
            answer: "Yes. All assessments include a written report outlining findings, functional impacts, and clear recommendations. Reports are tailored to the intended audience, such as the NDIS, families, schools, or service providers.",
        },
        {
            id: "7",
            question: "Can you complete reports for NDIS access or plan reviews? ",
            answer: "Yes. We regularly complete reports to support NDIS access requests, plan reviews, and funding justification, where aligned with plan goals and requirements."
        },
        {
            id: "8",
            question: "Do you liaise with other professionals or supports?",
            answer: "With consent, we can collaborate with families, carers, support coordinators, schools, workplaces, and other professionals to ensure accurate assessment and relevant recommendations.",
        },
        {
            id: "9",
            question: "Do I need a diagnosis to access an assessment? ",
            answer: "No. Assessments can be completed with or without a formal diagnosis, depending on the purpose and funding requirements. We will discuss your specific needs and circumstances."
        },
        {
            id: "10",
            question: "Do you offer NDIS and private funding options? ",
            answer: "Yes. We provide services under NDIS funding (where aligned with plan goals) as well as private funding options. Our team can assist you in understanding funding pathways and support available.",
        }
    ];
    return (
        <div className="min-h-screen bg-white pb-8">
            <div className="mx-4 md:mx-10">
                <HeroSection />
                <WhySection />
                <OurApproachSection />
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