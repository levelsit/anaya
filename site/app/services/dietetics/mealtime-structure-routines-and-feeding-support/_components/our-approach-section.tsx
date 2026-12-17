"use client";

import Image from "next/image";
import { ClipboardCheck, Target, Activity, Home, Users } from "lucide-react";
import TherapySample from "@/assets/images/services/therapy-sample.webp";
import ApproachCard from "@/components/approach-card";

export default function OurApproachSection() {
    const approaches = [
        {
            icon: ClipboardCheck,
            title: "Routine-building without rigidity",
            description: "Supporting consistency while allowing flexibility."
        },
        {
            icon: Target,
            title: "Developmentally and capacity-aware care",
            description: "Strategies tailored to age, sensory needs, and energy levels."
        },
        {
            icon: Activity,
            title: "Low-pressure feeding support",
            description: "Reducing stress, conflict, and power struggles around food."
        },
        {
            icon: Home,
            title: "Neuro-affirming and sensory-aware strategies",
            description: "Respecting individual preferences, routines, and nervous system needs."
        },
        {
            icon: Users,
            title: "Family-centred, practical guidance",
            description: "Support that fits household and family routines and daily life."
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12 text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-4">
                        <span className="text-brand-light-purple">Our Approach:</span>{" "}
                        <span className="text-brand-dark-purple">Tailored Support for Mealtime Structure, Routines, and Feeding Support</span>
                    </h2>
                </div>

                {/* Single Grid: Image and 5 Approach Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {/* Main Image - spans 2 columns on desktop */}
                    <div className="md:col-span-2">
                        <div className="relative w-full aspect-[8/3] rounded-xl overflow-hidden">
                            <Image
                                src={TherapySample.src}
                                alt="Mealtime structure and feeding support"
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