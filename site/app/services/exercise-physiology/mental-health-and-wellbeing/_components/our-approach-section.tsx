"use client";

import Image from "next/image";
import { ClipboardCheck, Target, TrendingUp, HeartHandshake } from "lucide-react";
import TherapySample from "@/assets/images/services/therapy-sample.webp";
import ApproachCard from "@/components/approach-card";

export default function OurApproachSection() {
    const approaches = [
        {
            icon: ClipboardCheck,
            title: "Person-Centred Assessment",
            description: "We take time to understand your mental health needs, physical capacity, goals, and daily routine to ensure support feels safe, achievable, and relevant."
        },
        {
            icon: Target,
            title: "Individualised Exercise Programs",
            description: "Your program is tailored to support mood, confidence, and motivation, with a strong focus on gradual progression and consistency."
        },
        {
            icon: TrendingUp,
            title: "Behaviour & Routine Support",
            description: "We use evidence-based strategies to help build healthy routines, improve adherence, and support long-term engagement with movement."
        },
        {
            icon: HeartHandshake,
            title: "Collaborative, Supportive Care",
            description: "Where appropriate, we work alongside other allied health professionals to provide coordinated, holistic support for your wellbeing."
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12 text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-4">
                        <span className="text-brand-light-purple">Our Approach:</span>{" "}
                        <span className="text-brand-dark-purple">Tailored Support for Mental Health & Wellbeing</span>
                    </h2>
                </div>

                {/* Single Grid: Image and 4 Approach Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {/* Main Image - spans 2 columns on desktop */}
                    <div className="md:col-span-2">
                        <div className="relative w-full aspect-[8/3] rounded-xl overflow-hidden">
                            <Image
                                src={TherapySample.src}
                                alt="Exercise physiologist supporting mental health and wellbeing"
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