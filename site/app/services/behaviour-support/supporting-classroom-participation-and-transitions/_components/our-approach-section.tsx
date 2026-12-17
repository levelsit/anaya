"use client";

import Image from "next/image";
import { User, ArrowRight, ShieldCheck, GraduationCap, Users } from "lucide-react";
import TherapySample from "@/assets/images/services/therapy-sample.webp";
import ApproachCard from "@/components/approach-card";

export default function OurApproachSection() {
    const approaches = [
        {
            icon: User,
            title: "Understanding the Student and School Context",
            description: "We take time to understand the student's strengths, needs, sensory profile, and the classroom environment."
        },
        {
            icon: ArrowRight,
            title: "Proactive Transition Planning",
            description: "Strategies are developed to prepare students for changes in routines, activities, and settings."
        },
        {
            icon: ShieldCheck,
            title: "Positive Behaviour Support Strategies",
            description: "All supports are grounded in evidence-based Positive Behaviour Support principles."
        },
        {
            icon: GraduationCap,
            title: "Skill-Building for Independence",
            description: "We support the development of self-regulation, communication, and coping skills."
        },
        {
            icon: Users,
            title: "Collaboration with Schools and Families",
            description: "We work closely with educators, families, and support teams to ensure consistency."
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12 text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-4">
                        <span className="text-brand-light-purple">Our Approach:</span>{" "}
                        <span className="text-brand-dark-purple">Supporting Participation and Smooth Transitions</span>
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