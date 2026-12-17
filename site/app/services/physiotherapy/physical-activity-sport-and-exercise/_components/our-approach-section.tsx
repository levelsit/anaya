"use client";

import Image from "next/image";
import { ClipboardCheck, Target, Activity, GraduationCap, Users } from "lucide-react";
import TherapySample from "@/assets/images/services/therapy-sample.webp";
import ApproachCard from "@/components/approach-card";

export default function OurApproachSection() {
    const approaches = [
        {
            icon: ClipboardCheck,
            title: "Comprehensive Movement and Physical Capacity Assessment",
            description: "We assess strength, mobility, endurance, coordination, biomechanics, and functional movement to guide intervention."
        },
        {
            icon: Target,
            title: "Individualised Exercise and Activity Programs",
            description: "Programs are tailored to individual abilities, goals, and activity demands to support safe progression."
        },
        {
            icon: Activity,
            title: "Injury Prevention and Load Management",
            description: "Intervention focuses on reducing injury risk through graded exposure, technique correction, and appropriate load progression."
        },
        {
            icon: GraduationCap,
            title: "Skill Development and Movement Efficiency",
            description: "We support improved movement quality, control, and efficiency for sport and daily physical activity."
        },
        {
            icon: Users,
            title: "Collaborative and Goal Focused Care",
            description: "We work alongside families, coaches, and support teams to ensure consistent and effective support."
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12 text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-4">
                        <span className="text-brand-light-purple">Our Approach:</span>{" "}
                        <span className="text-brand-dark-purple">Movement Support That Works</span>
                    </h2>
                </div>

                {/* Single Grid: Image and 5 Approach Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {/* Main Image - spans 2 columns on desktop */}
                    <div className="md:col-span-2">
                        <div className="relative w-full aspect-[8/3] rounded-xl overflow-hidden">
                            <Image
                                src={TherapySample.src}
                                alt="Physiotherapist supporting physical activity, sport and exercise"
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