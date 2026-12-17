"use client";

import Image from "next/image";
import { User, ClipboardList, Brain, Lightbulb, Users } from "lucide-react";
import TherapySample from "@/assets/images/services/therapy-sample.webp";
import ApproachCard from "@/components/approach-card";

export default function OurApproachSection() {
    const approaches = [
        {
            icon: User,
            title: "Person-Centred Assessment",
            description: "We take time to understand the individual, their environment, strengths, and goals—not just the behaviour itself."
        },
        {
            icon: ClipboardList,
            title: "Comprehensive Data Collection",
            description: "Our team gathers information through observations, interviews, and record reviews to identify patterns, triggers, and maintaining factors."
        },
        {
            icon: Brain,
            title: "Evidence-Based Analysis",
            description: "We apply best-practice behavioural frameworks to accurately determine the function of behaviour."
        },
        {
            icon: Lightbulb,
            title: "Clear, Practical Recommendations",
            description: "You receive actionable strategies that are realistic, easy to implement, and aligned with everyday life."
        },
        {
            icon: Users,
            title: "Collaborative Support Planning",
            description: "We work closely with families, carers, educators, and support teams to ensure consistency and long-term success."
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12 text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-4">
                        <span className="text-brand-light-purple">Our Approach:</span>{" "}
                        <span className="text-brand-dark-purple">Tailored Support for Functional Behaviour Assessment</span>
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