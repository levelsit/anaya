import type { Metadata } from "next";
import HeroSection from "./_components/hero-section";
import WhySection from "./_components/why-section";
import OurApproachSection from "./_components/our-approach-section";
import KeysAreaSection from "./_components/keys-area-section";
import WhyChooseUsSection from "./_components/why-choose-us-section";
import FAQsSection, { FAQ } from "@/components/faqs-section";
import RightSupportSection from "./_components/right-support-section";  
import SupportingYouSection from "@/components/supporting-you-section";

const title = "Assessment and Reporting | NDIS Behaviour Support Services";
const description = "Expert Behaviour Support Assessment and Reporting services. Thorough, evidence-based assessments including Functional Behaviour Assessments and NDIS-compliant reports. Available Australia.";

export const metadata: Metadata = {
    title: title,
    description: description,
    keywords: [
        "behaviour support assessment",
        "functional behaviour assessment",
        "FBA",
        "behaviour assessment report",
        "NDIS behaviour assessment",
        "behaviour support report",
        "behaviour support plan report",
        "restrictive practice documentation",
        "NDIS-compliant behaviour reports",
        "behaviour assessment and reporting",
        "behaviour support practitioner",
        "positive behaviour support",
        "PBS",
        "NDIS Quality and Safeguards",
        "behaviour assessment documentation",
        "evidence-based assessment",
        "behaviour support evaluation",
        "NDIS assessment reports",
        "behaviour analysis report",
        "allied health assessment",
        "Australia",
        "Melbourne",
        "Sydney",
        "Brisbane",
        "Adelaide",
        "Perth",
    ],
    openGraph: {
        title: title,
        description: description,
        url: "/services/behaviour-support/assessment-and-reporting",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: title,
        description: description,
    },
    alternates: {
        canonical: "/services/behaviour-support/assessment-and-reporting",
    },
};


export default function AssessmentAndReportingPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "Who is this support suitable for?",
            answer: "Children and young people who experience difficulty engaging in class or managing transitions during the school day.",
        },
        {
            id: "2",
            question: "Can this support be delivered in schools?",
            answer: "Yes. Support can be provided within school settings in collaboration with educators.",
        },
        {
            id: "3",
            question: "Does this support help reduce classroom behaviours of concern?",
            answer: "Yes. Proactive strategies often reduce stress, disengagement, and behavioural escalation.",
        },
        {
            id: "4",
            question: "Is this funded through the NDIS?",
            answer: "It may be funded under Capacity Building or Behaviour Support depending on the student's plan and goals.",
        },
        {
            id: "5",
            question: "Do you work with teachers and support staff?",
            answer: "Yes. Collaboration is essential to ensure strategies are implemented consistently.",
        }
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