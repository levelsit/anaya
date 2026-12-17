"use client";

import Image from "next/image";
import { ClipboardCheck, Search, Building2, HeartHandshake, Brain, FileText } from "lucide-react";
import AssessmentsReportsWeImage from "@/assets/images/services/sp/subservice-SP-assessments-reports-we.webp";
import ApproachCard from "@/components/approach-card";

export default function OurApproachSection() {
    const approaches = [
        {
            icon: ClipboardCheck,
            title: "NDIS access, plan reviews and progress reporting",
            description: "",
        },
        {
            icon: Search,
            title: "Therapy planning and goal setting",
            description: "",
        },
        {
            icon: Building2,
            title: "Education and school support documentation",
            description: "",
        },
        {
            icon: HeartHandshake,
            title: "Workplace or vocational support needs",
            description: "",
        },
        {
            icon: Brain,
            title: "Multidisciplinary care and referral pathways",
            description: "",
        },
        {
            icon: FileText,
            title: "Clear results with practical recommendations",
            description: "",
        },
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12 text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-4">
                        <span className="text-brand-light-purple">Reports We</span>{" "}
                        <span className="text-brand-dark-purple">Prepare</span>
                    </h2>
                    <p className="text-base md:text-lg text-gray-700 font-poppins leading-relaxed max-w-4xl mx-auto">
                        Our reports are clear, professional and aligned with the purpose they are written for.
                    </p>
                </div>

                {/* Single Grid: Image and 4 Approach Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {/* Main Image - spans 2 columns on desktop */}
                    <div className="md:col-span-2">
                        <div className="relative w-full aspect-[8/3] rounded-xl overflow-hidden">
                            <Image
                                src={AssessmentsReportsWeImage.src}
                                alt="Speech pathology reports we prepare"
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