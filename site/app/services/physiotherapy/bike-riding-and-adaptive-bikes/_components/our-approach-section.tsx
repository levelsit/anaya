"use client";

import Image from "next/image";
import { ClipboardCheck, Target, Bike, GraduationCap, Shield } from "lucide-react";
import TherapySample from "@/assets/images/services/therapy-sample.webp";
import ApproachCard from "@/components/approach-card";

export default function OurApproachSection() {
    const approaches = [
        {
            icon: ClipboardCheck,
            title: "Comprehensive Cycling and Mobility Assessment",
            description: "We assess balance, strength, coordination, motor planning, endurance, and safety considerations to guide intervention and equipment selection."
        },
        {
            icon: Target,
            title: "Individualised Bike Riding Programs",
            description: "Therapy is tailored to the individual's abilities, goals, and environment, supporting progression from skill development to independent riding where possible."
        },
        {
            icon: Bike,
            title: "Adaptive Bike Prescription and Trial",
            description: "We recommend and trial adaptive bikes and cycling supports to match physical needs, posture, and functional goals."
        },
        {
            icon: GraduationCap,
            title: "Skill Development and Motor Learning",
            description: "Sessions focus on balance, pedalling, steering, braking, and confidence using evidence-based motor learning principles."
        },
        {
            icon: Shield,
            title: "Safety Education and Progression Planning",
            description: "We provide guidance on safe riding, supervision, and gradual progression across environments."
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12 text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-4">
                        <span className="text-brand-light-purple">Our Approach:</span>{" "}
                        <span className="text-brand-dark-purple">Cycling Support That Works</span>
                    </h2>
                </div>

                {/* Single Grid: Image and 5 Approach Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {/* Main Image - spans 2 columns on desktop */}
                    <div className="md:col-span-2">
                        <div className="relative w-full aspect-[8/3] rounded-xl overflow-hidden">
                            <Image
                                src={TherapySample.src}
                                alt="Physiotherapist supporting bike riding and adaptive bike training"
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