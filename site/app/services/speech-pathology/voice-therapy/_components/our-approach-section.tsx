"use client";

import Image from "next/image";
import { ClipboardCheck, Search, Building2, HeartHandshake, Brain } from "lucide-react";
import VoiceOurApproachImage from "@/assets/images/services/sp/subservice-SP-voice-our-approach.webp";
import ApproachCard from "@/components/approach-card";

export default function OurApproachSection() {
    const approaches = [
        {
            icon: ClipboardCheck,
            title: "Comprehensive Voice Assessment",
            description: "We assess vocal quality, pitch, volume, endurance and contributing factors affecting voice use.",
        },
        {
            icon: Search,
            title: "Individualised Therapy Programs",
            description: "Voice therapy plans are tailored to age, lifestyle, vocal demands and communication goals.",
        },
        {
            icon: Building2,
            title: "Evidence-Based Vocal Techniques",
            description: "We use clinically proven strategies to support efficient, healthy voice production.",
        },
        {
            icon: HeartHandshake,
            title: "Functional & Sustainable Voice Use",
            description: "Therapy focuses on building vocal skills that support daily communication and reduce strain.",
        },
        {
            icon: Brain,
            title: "Collaborative Care",
            description: "We work alongside medical professionals, educators and support teams when appropriate to ensure safe, effective care.",
        },
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12 text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-4">
                        <span className="text-brand-light-purple">Our Approach: Tailored Support for </span>{" "}
                        <span className="text-brand-dark-purple">Voice Therapy</span>
                    </h2>
                </div>

                {/* Single Grid: Image and 4 Approach Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {/* Main Image - spans 2 columns on desktop */}
                    <div className="md:col-span-2">
                        <div className="relative w-full aspect-[8/3] rounded-xl overflow-hidden">
                            <Image
                                src={VoiceOurApproachImage.src}
                                alt="Voice therapy session in a supportive environment"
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