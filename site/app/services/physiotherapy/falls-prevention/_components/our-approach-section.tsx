"use client";

import Image from "next/image";
import { ClipboardCheck, Target, FileText, Home, RefreshCw } from "lucide-react";
import TherapySample from "@/assets/images/services/therapy-sample.webp";
import ApproachCard from "@/components/approach-card";

export default function OurApproachSection() {
    const approaches = [
        {
            icon: ClipboardCheck,
            title: "Comprehensive Balance and Mobility Assessment",
            description: "We evaluate strength, balance, coordination, gait, and functional movement to identify risk factors and guide intervention"
        },
        {
            icon: Target,
            title: "Individualised Exercise and Mobility Programs",
            description: "Programs are tailored to your abilities, goals, and daily activities to improve stability and confidence"
        },
        {
            icon: FileText,
            title: "Evidence-Based Strategies",
            description: "Interventions include strength training, balance exercises, functional mobility practice, and safe movement techniques"
        },
        {
            icon: Home,
            title: "Environmental Assessment and Modification",
            description: "We assess home, school, and community environments to reduce hazards and improve safety"
        },
        {
            icon: RefreshCw,
            title: "Ongoing Monitoring and Support",
            description: "Progress is regularly reviewed and programs adjusted to meet changing needs and goals"
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12 text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-4">
                        <span className="text-brand-light-purple">Our Approach:</span>{" "}
                        <span className="text-brand-dark-purple">Practical Falls Prevention Support That Works</span>
                    </h2>
                </div>

                {/* Single Grid: Image and 5 Approach Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {/* Main Image - spans 2 columns on desktop */}
                    <div className="md:col-span-2">
                        <div className="relative w-full aspect-[8/3] rounded-xl overflow-hidden">
                            <Image
                                src={TherapySample.src}
                                alt="Physiotherapist supporting falls prevention"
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