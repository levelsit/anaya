"use client";

import Image from "next/image";
import { ClipboardCheck, Target, FileText, GraduationCap, RefreshCw } from "lucide-react";
import TherapySample from "@/assets/images/services/therapy-sample.webp";
import ApproachCard from "@/components/approach-card";

export default function OurApproachSection() {
    const approaches = [
        {
            icon: ClipboardCheck,
            title: "Comprehensive Functional Assessment",
            description: "We assess mobility, strength, balance, posture, endurance, and environmental factors to determine the most appropriate supports."
        },
        {
            icon: Target,
            title: "Individualised Equipment Prescription",
            description: "Recommendations are tailored to the individual's physical abilities, functional goals, and daily environments."
        },
        {
            icon: FileText,
            title: "Evidence-Based Clinical Reasoning",
            description: "All prescriptions are grounded in physiotherapy assessment, risk management, and functional outcomes."
        },
        {
            icon: GraduationCap,
            title: "Training and Safe Use Education",
            description: "We provide guidance on correct use, transfers, and mobility techniques to maximise safety and effectiveness."
        },
        {
            icon: RefreshCw,
            title: "Ongoing Review and Adjustment",
            description: "Equipment needs are reviewed as functional abilities, environments, or goals change."
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12 text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-4">
                        <span className="text-brand-light-purple">Our Approach:</span>{" "}
                        <span className="text-brand-dark-purple">Assistive Technology Support That Works</span>
                    </h2>
                </div>

                {/* Single Grid: Image and 5 Approach Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {/* Main Image - spans 2 columns on desktop */}
                    <div className="md:col-span-2">
                        <div className="relative w-full aspect-[8/3] rounded-xl overflow-hidden">
                            <Image
                                src={TherapySample.src}
                                alt="Physiotherapist assessing assistive technology and mobility aids"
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