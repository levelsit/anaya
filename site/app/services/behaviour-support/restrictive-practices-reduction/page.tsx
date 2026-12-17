import type { Metadata } from "next";
import HeroSection from "./_components/hero-section";
import WhySection from "./_components/why-section";
import OurApproachSection from "./_components/our-approach-section";
import KeysAreaSection from "./_components/keys-area-section";
import RightSupportSection from "./_components/right-support-section";
import WhyChooseUsSection from "./_components/why-choose-us-section";
import FAQsSection, { FAQ } from "@/components/faqs-section";
import SupportingYouSection from "@/components/supporting-you-section";

const title = "Restrictive Practices Reduction | NDIS-Compliant Plans AU";
const description = "Expert support to reduce and eliminate restrictive practices for NDIS participants. Evidence-based reduction strategies aligned with NDIS Quality and Safeguards requirements.";

export const metadata: Metadata = {
    title: title,
    description: description,
    keywords: [
        "restrictive practices reduction",
        "restrictive practices",
        "NDIS restrictive practices",
        "reduce restrictive practices",
        "restrictive practice reduction plan",
        "physical restraint reduction",
        "chemical restraint reduction",
        "mechanical restraint reduction",
        "seclusion reduction",
        "NDIS Quality and Safeguards",
        "behaviour support practitioner",
        "restrictive practice authorisation",
        "least restrictive practices",
        "rights-based behaviour support",
        "NDIS compliant reduction",
        "restrictive practice reporting",
        "behaviour support plan",
        "positive behaviour support",
        "PBS",
        "allied health behaviour support",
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
        url: "/services/behaviour-support/restrictive-practices-reduction",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: title,
        description: description,
    },
    alternates: {
        canonical: "/services/behaviour-support/restrictive-practices-reduction",
    },
};


export default function RestrictedPracticesReductionPage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "What are restrictive practices under the NDIS?",
            answer: "Restrictive practices are interventions that limit a person's rights or freedom of movement and include physical, chemical, mechanical restraint, seclusion, and restrictions of access.",
        },
        {
            id: "2",
            question: "Are restrictive practices allowed under the NDIS?",
            answer: "They are permitted only as a last resort, when risk is present, and must meet strict authorisation, reporting, and reduction requirements.",
        },
        {
            id: "3",
            question: "Do you need a Behaviour Support Plan?",
            answer: "Yes. Restrictive practices reduction strategies are embedded within a Behaviour Support Plan informed by a Functional Behaviour Assessment.",
        },
        {
            id: "4",
            question: "Who is responsible for reducing restrictive practices?",
            answer: "Reduction is a shared responsibility between Behaviour Support Practitioners, providers, families, and support teams.",
        },
        {
            id: "5",
            question: "How long does restrictive practice reduction take?",
            answer: "Timeframes vary depending on complexity, but reduction must be actively monitored and reviewed.",
        },
        {
            id: "6",
            question: "Can restrictive practices be completely eliminated?",
            answer: "In many cases, yes. With effective assessment and support, restrictive practices can often be significantly reduced or removed entirely.",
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