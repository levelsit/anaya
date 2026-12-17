"use client";

import Image from "next/image";
import { ClipboardCheck, Search, Building2, HeartHandshake } from "lucide-react";
import SdaOurApproachImage from "@/assets/images/services/ot/subservice-ot-sda-our-aproach.webp";
import ApproachCard from "@/components/approach-card";

export default function OurApproachSection() {
    const approaches = [
        {
            icon: ClipboardCheck,
            title: "Functional Capacity & SDA-Focused Assessment ",
            description: "We assess functional capacity as it relates to daily living, mobility, transfers, personal care, and environmental access. Assessments consider both current and anticipated needs to determine whether SDA is appropriate and what level of environmental support is required."
        },
        {
            icon: Search,
            title: "Environmental & Housing Suitability Considerations ",
            description: "Occupational therapy input supports decisions about housing suitability by identifying environmental features that promote safety, accessibility, and functional independence. This may include consideration of layout, accessibility features, assistive technology integration, and alignment with SDA design requirements."
        },
        {
            icon: Building2,
            title: "Evidence-Based Reporting & Documentation ",
            description: "We prepare clear, functional, and evidence-based reports to support SDA eligibility, planning, or review processes. Reports focus on functional impact, environmental needs, and how specialist accommodation supports long-term safety and independence."
        },
        {
            icon: HeartHandshake,
            title: "Collaborative, Multi-Disciplinary Support",
            description: "SDA-related occupational therapy is highly collaborative. We work with participants, families, support coordinators, SIL providers, SDA providers, designers, builders, and other professionals to ensure housing solutions are practical, appropriate, and sustainable."
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12 text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-4">
                        <span className="text-brand-light-purple">Our Approach:</span>{" "}
                        <span className="text-brand-dark-purple">Occupational Therapy Support for SDA </span>
                    </h2>
                </div>

                {/* Single Grid: Image and 4 Approach Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {/* Main Image - spans 2 columns on desktop */}
                    <div className="md:col-span-2">
                        <div className="relative w-full aspect-[8/3] rounded-xl overflow-hidden">
                            <Image
                                src={SdaOurApproachImage.src}
                                alt="Occupational therapy approach for specialist disability accommodation"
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