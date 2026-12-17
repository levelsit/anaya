"use client";

import Image from "next/image";
import { ClipboardCheck, Target, FileText, GraduationCap, RefreshCw } from "lucide-react";
import TherapySample from "@/assets/images/services/therapy-sample.webp";
import ApproachCard from "@/components/approach-card";

export default function OurApproachSection() {
    const approaches = [
        {
            icon: ClipboardCheck,
            title: "Comprehensive Assessment of Needs",
            description: "We evaluate mobility, strength, posture, transfers, and environment to identify safe handling requirements"
        },
        {
            icon: Target,
            title: "Individualised Handling Plans",
            description: "Training is tailored to the abilities of the individual and the needs of carers to ensure safe, practical implementation"
        },
        {
            icon: FileText,
            title: "Evidence-Based Techniques",
            description: "We teach clinically validated manual handling strategies that minimise injury risk"
        },
        {
            icon: GraduationCap,
            title: "Carer Education and Practical Training",
            description: "Hands-on training is provided to carers, family members, and support staff for transfers, lifts, and positioning"
        },
        {
            icon: RefreshCw,
            title: "Ongoing Review and Support",
            description: "Training and strategies are reviewed and updated as functional abilities or care needs change"
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12 text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-4">
                        <span className="text-brand-light-purple">Our Approach:</span>{" "}
                        <span className="text-brand-dark-purple">Safe Handling and Carer Support That Works</span>
                    </h2>
                </div>

                {/* Single Grid: Image and 5 Approach Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {/* Main Image - spans 2 columns on desktop */}
                    <div className="md:col-span-2">
                        <div className="relative w-full aspect-[8/3] rounded-xl overflow-hidden">
                            <Image
                                src={TherapySample.src}
                                alt="Physiotherapist supporting manual handling and carer training"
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