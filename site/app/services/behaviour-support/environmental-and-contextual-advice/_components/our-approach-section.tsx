"use client";

import Image from "next/image";
import { User, Shield, ShieldCheck, Users, Wrench } from "lucide-react";
import TherapySample from "@/assets/images/services/therapy-sample.webp";
import ApproachCard from "@/components/approach-card";

export default function OurApproachSection() {
    const approaches = [
        {
            icon: User,
            title: "Person-centred",
            description: "Guided by individual strengths, preferences, and goals."
        },
        {
            icon: Shield,
            title: "Trauma-informed",
            description: "Supporting predictability, choice, and autonomy."
        },
        {
            icon: ShieldCheck,
            title: "Evidence-based",
            description: "Aligned with Positive Behaviour Support principles."
        },
        {
            icon: Users,
            title: "Collaborative",
            description: "Working with families, carers, schools, and providers."
        },
        {
            icon: Wrench,
            title: "Practical",
            description: "Recommendations that can be implemented day to day."
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12 text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-4">
                        <span className="text-brand-light-purple">Our Approach To</span>{" "}
                        <span className="text-brand-dark-purple">Environmental and Contextual Advice at Anaya Therapy</span>
                    </h2>
                </div>

                {/* Single Grid: Image and 4 Approach Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {/* Main Image - spans 2 columns on desktop */}
                    <div className="md:col-span-2">
                        <div className="relative w-full aspect-[8/3] rounded-xl overflow-hidden">
                            <Image
                                src={TherapySample.src}
                                alt="Therapist working with child in learning environment"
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