"use client";

import Image from "next/image";
import { ClipboardCheck, Brain, Users, Shield, Target } from "lucide-react";
import TherapySample from "@/assets/images/services/therapy-sample.webp";
import ApproachCard from "@/components/approach-card";

export default function OurApproachSection() {
    const approaches = [
        {
            icon: ClipboardCheck,
            title: "Comprehensive Social Assessment",
            description: "Identify strengths, challenges, and social learning needs through structured observation and standardised tools."
        },
        {
            icon: Brain,
            title: "Evidence-Informed Skill Development",
            description: "Use clinically supported strategies to teach communication, perspective-taking, and adaptive social behaviours."
        },
        {
            icon: Users,
            title: "Role-Play and Real-Life Practice",
            description: "Clients practice social scenarios in safe, guided sessions to reinforce skills."
        },
        {
            icon: Shield,
            title: "Neuro-Affirming Strategies",
            description: "Interventions are adapted to each client's neurological profile, supporting accessibility and effectiveness."
        },
        {
            icon: Target,
            title: "Goal-Oriented Monitoring",
            description: "Progress is tracked with measurable goals, ensuring skill development translates into real-world outcomes."
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12 text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-4">
                        <span className="text-brand-light-purple">Our Approach:</span>{" "}
                        <span className="text-brand-dark-purple">Tailored Support for Social Skills and Awareness</span>
                    </h2>
                </div>

                {/* Single Grid: Image and 5 Approach Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {/* Main Image - spans 2 columns on desktop */}
                    <div className="md:col-span-2">
                        <div className="relative w-full aspect-[8/3] rounded-xl overflow-hidden">
                            <Image
                                src={TherapySample.src}
                                alt="Therapist working with client on social skills and awareness"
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