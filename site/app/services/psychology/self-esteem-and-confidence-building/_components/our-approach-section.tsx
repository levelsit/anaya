"use client";

import Image from "next/image";
import { ClipboardCheck, Brain, Target, BookOpen, RefreshCw } from "lucide-react";
import TherapySample from "@/assets/images/services/therapy-sample.webp";
import ApproachCard from "@/components/approach-card";

export default function OurApproachSection() {
    const approaches = [
        {
            icon: ClipboardCheck,
            title: "Personalised Assessment",
            description: "We explore your individual strengths, challenges, and experiences to create a customised support plan."
        },
        {
            icon: Brain,
            title: "Evidence-Based Techniques",
            description: "We use CBT, mindfulness, and positive psychology strategies to promote healthy self-perception and resilience."
        },
        {
            icon: Target,
            title: "Goal Setting & Progress Tracking",
            description: "Together we set achievable, measurable goals to help track improvements in confidence and self-esteem."
        },
        {
            icon: BookOpen,
            title: "Practical Skill Building",
            description: "Learn communication, assertiveness, and coping strategies that strengthen your sense of self."
        },
        {
            icon: RefreshCw,
            title: "Ongoing Support & Encouragement",
            description: "We provide continuous guidance, helping you apply strategies in everyday life and maintain progress."
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12 text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-4">
                        <span className="text-brand-light-purple">Our Approach:</span>{" "}
                        <span className="text-brand-dark-purple">Tailored Support for Self-Esteem and Confidence</span>
                    </h2>
                </div>

                {/* Single Grid: Image and 5 Approach Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {/* Main Image - spans 2 columns on desktop */}
                    <div className="md:col-span-2">
                        <div className="relative w-full aspect-[8/3] rounded-xl overflow-hidden">
                            <Image
                                src={TherapySample.src}
                                alt="Therapist working with client on self-esteem and confidence building"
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