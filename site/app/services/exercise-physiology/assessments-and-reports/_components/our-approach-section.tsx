"use client";

import Image from "next/image";
import { ClipboardCheck, FileText, Activity, Briefcase, Shield, TrendingUp } from "lucide-react";
import TherapySample from "@/assets/images/services/therapy-sample.webp";
import ApproachCard from "@/components/approach-card";

export default function OurApproachSection() {
    const approaches = [
        {
            icon: ClipboardCheck,
            title: "NDIS Exercise Physiology reports",
            description: "Comprehensive reports aligned with NDIS requirements, supporting funding applications and service planning documentation."
        },
        {
            icon: FileText,
            title: "GP & specialist reports",
            description: "Clear, professional reports for medical practitioners to support coordinated care and treatment planning."
        },
        {
            icon: Activity,
            title: "Functional capacity evaluation (FCE) reports",
            description: "Detailed assessments of physical capacity, work readiness, and functional limitations for employment and rehabilitation purposes."
        },
        {
            icon: Briefcase,
            title: "Return-to-work & employer reports",
            description: "Evidence-based reports supporting safe return to work, workplace modifications, and duty of care requirements."
        },
        {
            icon: Shield,
            title: "Insurance & compensable scheme reports",
            description: "Thorough documentation meeting insurance and compensation scheme requirements for claims and support planning."
        },
        {
            icon: TrendingUp,
            title: "Progress & review reports",
            description: "Regular assessment updates tracking improvement, goal achievement, and program effectiveness over time."
        }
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
                </div>

                {/* Grid: Image and 6 Report Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {/* Main Image - spans 2 columns on desktop */}
                    <div className="md:col-span-2">
                        <div className="relative w-full aspect-[8/3] rounded-xl overflow-hidden">
                            <Image
                                src={TherapySample.src}
                                alt="Exercise physiologist conducting assessments and preparing reports"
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