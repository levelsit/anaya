"use client";

import Image from "next/image";
import { ClipboardCheck, Brain, Wind, Home, RefreshCw } from "lucide-react";
import TherapySample from "@/assets/images/services/therapy-sample.webp";
import ApproachCard from "@/components/approach-card";

export default function OurApproachSection() {
    const approaches = [
        {
            icon: ClipboardCheck,
            title: "Assessment of Stress and Regulation Needs",
            description: "We identify individual stress patterns, triggers, and functional impacts to tailor interventions effectively."
        },
        {
            icon: Brain,
            title: "Evidence-Based Mindfulness Training",
            description: "Structured, age-appropriate mindfulness exercises improve present-moment awareness, attention, and emotional regulation."
        },
        {
            icon: Wind,
            title: "Relaxation and Breathing Techniques",
            description: "Clients are taught research-supported methods to reduce physiological stress responses and promote calm."
        },
        {
            icon: Home,
            title: "Integration into Daily Life",
            description: "Techniques are personalised and applied to real-world situations, ensuring practical benefits in school, work, and home environments."
        },
        {
            icon: RefreshCw,
            title: "Ongoing Monitoring and Adjustment",
            description: "Progress is tracked and techniques adapted to ensure continued effectiveness and skill retention."
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12 text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-4">
                        <span className="text-brand-light-purple">Our Approach:</span>{" "}
                        <span className="text-brand-dark-purple">Clinical Support for Mindfulness and Relaxation</span>
                    </h2>
                </div>

                {/* Single Grid: Image and 5 Approach Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {/* Main Image - spans 2 columns on desktop */}
                    <div className="md:col-span-2">
                        <div className="relative w-full aspect-[8/3] rounded-xl overflow-hidden">
                            <Image
                                src={TherapySample.src}
                                alt="Therapist working with client on mindfulness and relaxation techniques"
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