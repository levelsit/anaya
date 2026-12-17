"use client";

import Image from "next/image";
import { ClipboardCheck, Search, Building2, HeartHandshake, Brain } from "lucide-react";
import LiteracyOurApproachImage from "@/assets/images/services/sp/subservice-SP-literacy-our-approach.webp";
import ApproachCard from "@/components/approach-card";

export default function OurApproachSection() {
    const approaches = [
        {
            icon: ClipboardCheck,
            title: "Comprehensive Literacy Assessment",
            description: "We assess reading, spelling, writing and underlying language skills to identify strengths and areas of need.",
        },
        {
            icon: Search,
            title: "Individualised Literacy Programs",
            description: "Therapy plans are tailored to age, goals, educational or workplace demands and learning style.",
        },
        {
            icon: Building2,
            title: "Evidence-Based Intervention",
            description: "We use research-supported approaches to target phonological awareness, language processing and comprehension.",
        },
        {
            icon: HeartHandshake,
            title: "Functional & Practical Focus",
            description: "Therapy supports literacy skills that translate into real-world learning, work and daily tasks.",
        },
        {
            icon: Brain,
            title: "Collaborative Support",
            description: "We work alongside families, educators and support teams to reinforce progress across environments.",
        },
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12 text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-4">
                        <span className="text-brand-light-purple">Our Approach: Tailored Support for </span>{" "}
                        <span className="text-brand-dark-purple">Literacy Development</span>
                    </h2>
                </div>

                {/* Single Grid: Image and 4 Approach Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {/* Main Image - spans 2 columns on desktop */}
                    <div className="md:col-span-2">
                        <div className="relative w-full aspect-[8/3] rounded-xl overflow-hidden">
                            <Image
                                src={LiteracyOurApproachImage.src}
                                alt="Literacy support session in a supportive environment"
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