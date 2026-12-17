"use client";

import Image from "next/image";
import { ClipboardCheck, Target, Activity, Home, Users } from "lucide-react";
import TherapySample from "@/assets/images/services/therapy-sample.webp";
import ApproachCard from "@/components/approach-card";

export default function OurApproachSection() {
    const approaches = [
        {
            icon: ClipboardCheck,
            title: "Metabolism-focused, evidence-based care",
            description: "Support grounded in current nutrition science and clinical guidelines."
        },
        {
            icon: Target,
            title: "Individualised weight management strategies",
            description: "Plans tailored to your health goals, medical history, and lifestyle."
        },
        {
            icon: Activity,
            title: "Non-restrictive, sustainable approach",
            description: "No fad diets — just practical strategies designed for long-term success."
        },
        {
            icon: Home,
            title: "Health-first, not weight-obsessed",
            description: "We prioritise metabolic markers, energy, and wellbeing over the number on the scale."
        },
        {
            icon: Users,
            title: "Collaborative and supportive care",
            description: "Ongoing guidance, education, and accountability to support lasting change."
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12 text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-4">
                        <span className="text-brand-light-purple">Our Approach:</span>{" "}
                        <span className="text-brand-dark-purple">Metabolic Health and Weight Management</span>
                    </h2>
                </div>

                {/* Single Grid: Image and 5 Approach Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {/* Main Image - spans 2 columns on desktop */}
                    <div className="md:col-span-2">
                        <div className="relative w-full aspect-[8/3] rounded-xl overflow-hidden">
                            <Image
                                src={TherapySample.src}
                                alt="Metabolic health and weight management support"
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