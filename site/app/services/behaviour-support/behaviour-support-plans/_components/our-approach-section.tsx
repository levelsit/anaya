"use client";

import Image from "next/image";
import { ClipboardList, Shield, User, Target, RefreshCw } from "lucide-react";
import TherapySample from "@/assets/images/services/therapy-sample.webp";
import ApproachCard from "@/components/approach-card";

export default function OurApproachSection() {
    const approaches = [
        {
            icon: ClipboardList,
            title: "Comprehensive Behaviour Assessment",
            description: "Each plan is informed by a detailed assessment, including functional analysis of behaviours, environmental factors, and individual strengths."
        },
        {
            icon: Shield,
            title: "Positive Behaviour Support Framework",
            description: "Plans are grounded in evidence-based Positive Behaviour Support (PBS) principles and aligned with NDIS best practice."
        },
        {
            icon: User,
            title: "Individualised, Person-Centred Planning",
            description: "Strategies are tailored to the individual's goals, needs, communication style, and daily routines."
        },
        {
            icon: Target,
            title: "Proactive and Reactive Strategies",
            description: "Plans include clear proactive supports to prevent behaviours and safe, consistent responses when behaviours occur."
        },
        {
            icon: RefreshCw,
            title: "Ongoing Review and Adjustment",
            description: "Behaviour Support Plans are regularly reviewed to ensure strategies remain effective, ethical, and relevant."
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12 text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-4">
                        <span className="text-brand-light-purple">Our Approach:</span>{" "}
                        <span className="text-brand-dark-purple">Tailored Support for Behaviour Support Plans</span>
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