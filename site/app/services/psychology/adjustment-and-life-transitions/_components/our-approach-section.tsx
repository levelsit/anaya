"use client";

import Image from "next/image";
import { ClipboardCheck, Brain, Target, BookOpen, Users } from "lucide-react";
import TherapySample from "@/assets/images/services/therapy-sample.webp";
import ApproachCard from "@/components/approach-card";

export default function OurApproachSection() {
    const approaches = [
        {
            icon: ClipboardCheck,
            title: "Comprehensive Assessment",
            description:
                "We explore your current situation, coping strategies, strengths, and areas of challenge to guide intervention.",
        },
        {
            icon: Brain,
            title: "Evidence-Based Strategies",
            description:
                "Our psychologists provide clinically validated tools to manage stress, regulate emotions, and build adaptive skills.",
        },
        {
            icon: Target,
            title: "Individualised Support Plans",
            description:
                "Interventions are tailored to your goals, lifestyle, and the specific challenges of the transition.",
        },
        {
            icon: BookOpen,
            title: "Skill Building and Coping Techniques",
            description:
                "We teach practical skills for problem-solving, emotional regulation, and resilience during change.",
        },
        {
            icon: Users,
            title: "Collaborative Guidance",
            description:
                "We work with families, carers, and support networks to ensure consistent, supportive approaches.",
        },
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12 text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-4">
                        <span className="text-brand-light-purple">Our Approach:</span>{" "}
                        <span className="text-brand-dark-purple">
                            Tailored Support for Adjustment and Life Transitions
                        </span>
                    </h2>
                </div>

                {/* Single Grid: Image and 5 Approach Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {/* Main Image - spans 2 columns on desktop */}
                    <div className="md:col-span-2">
                        <div className="relative w-full aspect-[8/3] rounded-xl overflow-hidden">
                            <Image
                                src={TherapySample.src}
                                alt="Therapist working with client on adjustment and life transitions"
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
