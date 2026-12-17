"use client";

import Image from "next/image";
import { AlertTriangle, ShieldCheck, FileText, Shield, RefreshCw } from "lucide-react";
import TherapySample from "@/assets/images/services/therapy-sample.webp";
import ApproachCard from "@/components/approach-card";

export default function OurApproachSection() {
    const approaches = [
        {
            icon: AlertTriangle,
            title: "Risk Identification and Assessment",
            description: "We identify early warning signs, triggers, and risk factors that may lead to crisis situations."
        },
        {
            icon: ShieldCheck,
            title: "Prevention-Focused Strategies",
            description: "Plans prioritise early intervention, environmental adjustments, and skill-building to reduce escalation."
        },
        {
            icon: FileText,
            title: "Clear Crisis Response Guidance",
            description: "Step-by-step instructions support consistent, calm, and safe responses during crisis events."
        },
        {
            icon: Shield,
            title: "Least-Restrictive, Rights-Based Approach",
            description: "All strategies align with NDIS requirements, prioritising dignity, choice, and minimal restriction."
        },
        {
            icon: RefreshCw,
            title: "Regular Review and Adaptation",
            description: "Plans are reviewed and updated as needs, environments, or risks change."
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12 text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-4">
                        <span className="text-brand-light-purple">Our Approach:</span>{" "}
                        <span className="text-brand-dark-purple">Proactive Crisis Planning That Works</span>
                    </h2>
                </div>

                {/* Single Grid: Image and 4 Approach Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {/* Main Image - spans 2 columns on desktop */}
                    <div className="md:col-span-2">
                        <div className="relative w-full aspect-[8/3] rounded-xl overflow-hidden">
                            <Image
                                src={TherapySample.src}
                                alt="Therapist working with child in learning environment"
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