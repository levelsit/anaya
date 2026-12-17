"use client";

import Image from "next/image";
import { ClipboardCheck, Search, Building2, HeartHandshake, Brain ,Hand, House, } from "lucide-react";
import AssessmentOccupationalTherapyImage from "@/assets/images/services/ot/subservice-ot-assessment-occupational-therapy.webp";
import ApproachCard from "@/components/approach-card";

export default function OurApproachSection() {
    const approaches = [
        {
            icon: ClipboardCheck,
            title: "Functional Capacity Assessments (FCA) ",
            description: "Comprehensive assessment of daily functioning across self-care, mobility, communication, social participation, and task performance. Commonly used for NDIS access requests, plan reviews, and support justification. "
        },
        {
            icon: Search,
            title: "Activities of Daily Living (ADL) Assessments ",
            description: "Assessment of a person’s ability to complete everyday tasks such as personal care, domestic activities, and community participation, with identification of supports or strategies required. "
        },
        {
            icon: Building2,
            title: "Sensory Processing Assessments ",
            description: "Evaluation of sensory processing patterns and how they impact regulation, behaviour, participation, and daily functioning across environments."
        },
        {
            icon: HeartHandshake,
            title: "Executive Functioning Assessments",
            description: "Assessment of planning, organisation, attention, working memory, time management, and emotional regulation in daily contexts."
        },
        {
            icon: Brain,
            title: "Gross & Fine Motor Assessments ",
            description: "Assessment of strength, coordination, balance, posture, hand function, motor planning, and functional movement skills."
        },
        {
            icon: House,
            title: "Environmental & Home Assessments ",
            description: "Assessment of physical environments to identify barriers, safety risks, and opportunities for modification to support independence and participation."
        },
        {
            icon: Hand,
            title: "Assistive Technology & Equipment Assessments ",
            description: "Evaluation of the need for assistive technology, equipment, or adaptive supports, including trialling and justification where required. "
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12 text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-4">
                        <span className="text-brand-light-purple">Occupational Therapy Assessments </span>{" "}
                        <span className="text-brand-dark-purple">We Provide</span>
                    </h2>
                </div>

                {/* Single Grid: Image and 4 Approach Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {/* Main Image - spans 2 columns on desktop */}
                    <div className="md:col-span-2">
                        <div className="relative w-full aspect-[8/3] rounded-xl overflow-hidden">
                            <Image
                                src={AssessmentOccupationalTherapyImage.src}
                                alt="Occupational therapy assessments we provide"
                                fill
                                className="object-cover rounded-xl"
                                loading="lazy"
                                unoptimized={true}
                            />
                        </div>
                    </div>

                    {approaches.map((approach, index) => (
                        <ApproachCard
                            key={index}
                            icon={approach.icon}
                            title={approach.title}
                            description={approach.description}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}