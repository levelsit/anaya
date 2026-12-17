"use client";

import Image from "next/image";
import { ClipboardCheck, Target, Brain, HeartHandshake } from "lucide-react";
import TherapySample from "@/assets/images/services/therapy-sample.webp";
import ApproachCard from "@/components/approach-card";

export default function OurApproachSection() {
    const approaches = [
        {
            icon: ClipboardCheck,
            title: "Comprehensive Functional Assessment",
            description: "We start by understanding cognitive and physical strengths, challenges, and goals to build a program that suits each person's ability and needs."
        },
        {
            icon: Target,
            title: "Targeted Movement Programming",
            description: "Programs are designed to support mobility, balance, posture, strength, and brain health while reducing the risk of falls and injury."
        },
        {
            icon: Brain,
            title: "Cognitive-Movement Integration",
            description: "We incorporate evidence-based dual-task and cognitive-engagement exercises that support memory, attention, and daily functioning."
        },
        {
            icon: HeartHandshake,
            title: "Family & Carer Collaboration",
            description: "We engage families and carers in support strategies, coaching, and practical advice to enhance carry-over into everyday life."
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12 text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-4">
                        <span className="text-brand-light-purple">Our Approach:</span>{" "}
                        <span className="text-brand-dark-purple">Tailored Support for Cognitive Decline & Dementia</span>
                    </h2>
                </div>

                {/* Single Grid: Image and 4 Approach Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {/* Main Image - spans 2 columns on desktop */}
                    <div className="md:col-span-2">
                        <div className="relative w-full aspect-[8/3] rounded-xl overflow-hidden">
                            <Image
                                src={TherapySample.src}
                                alt="Exercise physiologist supporting cognitive decline and dementia"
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