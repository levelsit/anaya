"use client";

import Image from "next/image";
import { ClipboardCheck, Search, Building2, HeartHandshake, Brain } from "lucide-react";
import SwallowingOurApproachImage from "@/assets/images/services/sp/subservice-SP-swallowing-our-approach.webp";
import ApproachCard from "@/components/approach-card";

export default function OurApproachSection() {
    const approaches = [
        {
            icon: ClipboardCheck,
            title: "Comprehensive Swallowing & Feeding Assessment",
            description: "We assess swallowing safety, feeding skills, oral motor function and mealtime challenges.",
        },
        {
            icon: Search,
            title: "Individualised Therapy Programs",
            description: "Therapy plans are tailored to age, medical history, goals and daily eating environments.",
        },
        {
            icon: Building2,
            title: "Evidence-Based Intervention",
            description: "We use clinically proven techniques to support safe swallowing and functional feeding.",
        },
        {
            icon: HeartHandshake,
            title: "Functional, Real-World Focus",
            description: "Therapy targets practical skills for everyday eating, drinking and mealtime participation.",
        },
        {
            icon: Brain,
            title: "Collaborative Care",
            description: "We work closely with families, carers, medical professionals and support teams to ensure safe, consistent outcomes.",
        },
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12 text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-4">
                        <span className="text-brand-light-purple">Our Approach: Tailored Support for </span>{" "}
                        <span className="text-brand-dark-purple">Swallowing & Feeding</span>
                    </h2>
                </div>

                {/* Single Grid: Image and 4 Approach Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {/* Main Image - spans 2 columns on desktop */}
                    <div className="md:col-span-2">
                        <div className="relative w-full aspect-[8/3] rounded-xl overflow-hidden">
                            <Image
                                src={SwallowingOurApproachImage.src}
                                alt="Swallowing and feeding session in a supportive environment"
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