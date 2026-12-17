import type { Metadata } from "next";
import HeroSection from "./_components/hero-section";
import WhySection from "./_components/why-section";
import OurApproachSection from "./_components/our-approach-section";
import KeysAreaSection from "./_components/keys-area-section";
import RightSupportSection from "./_components/right-support-section";
import WhyChooseUsSection from "./_components/why-choose-us-section";
import FAQsSection, { FAQ } from "@/components/faqs-section";
import SupportingYouSection from "@/components/supporting-you-section";

const title = "Early Intervention & School Readiness | OT Services";
const description = "Empowering your child to thrive at school from day one. Evidence-based, play-focused, family-centred approach.";

export const metadata: Metadata = {
    title: title,
    description: description,
    keywords: [
        "early intervention",
        "school readiness",
        "early childhood intervention",
        "school transition support",
        "occupational therapy for children",
        "paediatric therapy",
        "developmental delays",
        "communication skills",
        "motor skills development",
        "social skills",
        "emotional regulation",
        "school preparation",
        "NDIS early intervention",
        "allied health for children",
        "play-based therapy",
        "family-centred approach",
        "Australia",
        "Melbourne",
        "Sydney",
    ],
    openGraph: {
        title: title,
        description: description,
        url: "/services/occupational-therapy/early-intervention-strategies",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: title,
        description: description
    },
    alternates: {
        canonical: "/services/occupational-therapy/early-intervention-strategies",
    },
};


export default function EarlyInterventionSchoolReadinessPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "What age should we start school readiness support?",
            answer: "While children often begin school around age 5 in Australia, early readiness support can begin from age 3–4 when foundational skills are developing. ",
        },
        {
            id: "2",
            question: "How often are the sessions?",
            answer: "If you're concerned about your child's readiness, our early intervention team can provide a comprehensive assessment to identify any areas for improvement. This may include developmental screenings or functional capacity assessments to support your child's transition to school.",
        },
        {
            id: "3",
            question: "Will you liaise with my child’s school?",
            answer: "Yes — as part of our transition support, we communicate with your child’s upcoming school (with your permission), prepare handover notes, and align on supports.",
        },
        {
            id: "4",
            question: "What if my child doesn’t have any diagnosed delay?",
            answer: "Many children simply benefit from targeted readiness support (e.g., greater independence, confidence, social skills) even without diagnosis.",
        },
        {
            id: "5",
            question: "Do you provide claims through NDIS or private health?",
            answer: "Yes. We provide services under NDIS funding (where aligned with plan goals) as well as private funding options. Our team can assist you in understanding funding pathways and support available.",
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