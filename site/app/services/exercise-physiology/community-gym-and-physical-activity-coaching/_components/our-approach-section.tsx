"use client";

import Image from "next/image";
import { ClipboardCheck, Target, TrendingUp, HeartHandshake } from "lucide-react";
import TherapySample from "@/assets/images/services/therapy-sample.webp";
import ApproachCard from "@/components/approach-card";

export default function OurApproachSection() {
    const approaches = [
        {
            icon: ClipboardCheck,
            title: "Individualised Assessment & Goal Setting",
            description: "We begin with a detailed review of your current fitness, movement capacity, health goals and preferences to build a coaching plan that fits your life."
        },
        {
            icon: Target,
            title: "Guided Gym & Activity Sessions",
            description: "With hands-on coaching, you get safe, structured workouts and activity guidance that support your goals while reducing risk of injury and improving confidence."
        },
        {
            icon: TrendingUp,
            title: "Skill Building & Confidence Growth",
            description: "We focus on technique, pacing, and progression fundamentals so that you feel capable, empowered and confident in community fitness environments."
        },
        {
            icon: HeartHandshake,
            title: "Motivation & Accountability Support",
            description: "Regular check-ins, tracking and personalised feedback help keep you motivated and consistent, turning activity into lifestyle habit."
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12 text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-4">
                        <span className="text-brand-light-purple">Our Approach:</span>{" "}
                        <span className="text-brand-dark-purple">Tailored Support for Community Gym & Physical Activity Coaching</span>
                    </h2>
                </div>

                {/* Single Grid: Image and 4 Approach Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {/* Main Image - spans 2 columns on desktop */}
                    <div className="md:col-span-2">
                        <div className="relative w-full aspect-[8/3] rounded-xl overflow-hidden">
                            <Image
                                src={TherapySample.src}
                                alt="Exercise physiologist supporting community gym and physical activity coaching"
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