import type { Metadata } from "next";
import HeroSection from "./_components/hero-section";
import WhySection from "./_components/why-section";
import OurApproachSection from "./_components/our-approach-section";
import KeysAreaSection from "./_components/keys-area-section";
import RightSupportSection from "./_components/right-support-section";
import WhyChooseUsSection from "./_components/why-choose-us-section";
import FAQsSection, { FAQ } from "@/components/faqs-section";
import SupportingYouSection from "@/components/supporting-you-section";

export const metadata: Metadata = {
    title: "Physical Activity, Sport and Exercise",
    description:
        "Supporting safe movement and physical performance through evidence-based physiotherapy. Our physiotherapists provide assessments, exercise programs, and injury prevention support.",
    keywords: [
        "physical activity physiotherapy",
        "sport physiotherapy",
        "exercise physiotherapy",
        "sports injury prevention",
        "athletic performance",
        "strength and conditioning",
        "cardiovascular fitness",
        "endurance training",
        "movement quality",
        "biomechanics",
        "injury recovery",
        "sport specific training",
        "exercise programs",
        "physical performance",
        "movement capacity",
        "load management",
        "sport participation",
        "recreational sport",
        "competitive sport",
        "physiotherapy services",
        "NDIS physiotherapy",
        "Medicare physiotherapy",
        "allied health",
        "Australia",
        "Melbourne",
        "Sydney",
    ],
    openGraph: {
        title: "Physical Activity, Sport and Exercise | Anaya Therapy",
        description:
            "Supporting safe movement and physical performance through evidence-based physiotherapy. Our physiotherapists provide assessments, exercise programs, and injury prevention support.",
        url: "/services/physiotherapy/physical-activity-sport-and-exercise",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Physical Activity, Sport and Exercise | Anaya Therapy",
        description:
            "Supporting safe movement and physical performance through evidence-based physiotherapy. Our physiotherapists provide assessments, exercise programs, and injury prevention support.",
    },
    alternates: {
        canonical: "/services/physiotherapy/physical-activity-sport-and-exercise",
    },
};


export default function PhysicalActivitySportAndExercisePage() {
    const faqs: FAQ[] = [
        {
            id: "1",
            question: "Who can benefit from physiotherapy for physical activity and sport?",
            answer: "Children, adolescents, and adults who want to improve movement capacity, safety, or participation in exercise or sport.",
        },
        {
            id: "2",
            question: "Is this suitable for beginners and recreational participants?",
            answer: "Yes. Programs are tailored for all activity levels and experience.",
        },
        {
            id: "3",
            question: "Do you support injury prevention as well as recovery?",
            answer: "Yes. We focus on prevention, safe progression, and return to activity.",
        },
        {
            id: "4",
            question: "Where are sessions delivered?",
            answer: "Sessions can occur in clinic, community, or sport specific environments.",
        },
        {
            id: "5",
            question: "Can this be funded through the NDIS?",
            answer: "Yes. Physiotherapy may be funded when aligned with functional and participation goals.",
        },
        {
            id: "6",
            question: "Do you work with schools or sporting organisations?",
            answer: "Where appropriate, we collaborate to support consistency across settings.",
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