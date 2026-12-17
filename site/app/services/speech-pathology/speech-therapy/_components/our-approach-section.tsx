"use client";

import Image from "next/image";
import { ClipboardCheck, Search, Building2, HeartHandshake, Brain } from "lucide-react";
import SpeechOurApproachImage from "@/assets/images/services/sp/subservice-SP-speech-our-approach.webp";
import ApproachCard from "@/components/approach-card";

export default function OurApproachSection() {
    const approaches = [
        {
            icon: ClipboardCheck,
            title: "Comprehensive Assessment",
            description: "We begin with a thorough assessment to understand strengths, challenges and functional communication needs.",
        },
        {
            icon: Search,
            title: "Individualised Therapy Plans",
            description: "Therapy programs are tailored to each person's goals, age, environment and communication priorities.",
        },
        {
            icon: Building2,
            title: "Evidence-Based Strategies",
            description: "We use proven, research-backed techniques to support lasting communication improvements.",
        },
        {
            icon: HeartHandshake,
            title: "Functional, Real-World Focus",
            description: "Therapy targets skills that transfer beyond sessions - into daily life, school, work and social settings.",
        },
        {
            icon: Brain,
            title: "Collaborative Support",
            description: "We work alongside families, educators and support networks to reinforce progress outside therapy.",
        },
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12 text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-4">
                        <span className="text-brand-light-purple">Our Approach: </span>{" "}
                        <span className="text-brand-dark-purple">Tailored Support for Speech Therapy</span>
                    </h2>
                </div>

                {/* Single Grid: Image and 4 Approach Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {/* Main Image - spans 2 columns on desktop */}
                    <div className="md:col-span-2">
                        <div className="relative w-full aspect-[8/3] rounded-xl overflow-hidden">
                            <Image
                                src={SpeechOurApproachImage.src}
                                alt="Speech therapy session in a supportive environment"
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