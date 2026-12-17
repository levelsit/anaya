"use client";

import Image from "next/image";
import { ClipboardCheck, Target, Activity, Play, Users } from "lucide-react";
import TherapySample from "@/assets/images/services/therapy-sample.webp";
import ApproachCard from "@/components/approach-card";

export default function OurApproachSection() {
    const approaches = [
        {
            icon: ClipboardCheck,
            title: "Comprehensive Developmental Assessment",
            description: "We assess gross motor development, posture, strength, coordination, movement quality, and functional skills in line with developmental milestones."
        },
        {
            icon: Target,
            title: "Individualised Early Intervention Programs",
            description: "Therapy plans are tailored to your child's developmental stage, abilities, and goals, supporting progress at an appropriate pace."
        },
        {
            icon: Activity,
            title: "Evidence-Based Physiotherapy Interventions",
            description: "We use clinically validated strategies to support motor development, postural control, balance, and movement confidence."
        },
        {
            icon: Play,
            title: "Play-Based, Functional Therapy",
            description: "Sessions are engaging and developmentally appropriate, ensuring skills learned transfer into play, daily routines, and family life."
        },
        {
            icon: Users,
            title: "Collaborative, Family-Centred Care",
            description: "We work closely with families, early educators, and allied health teams to promote consistency and maximise developmental outcomes."
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12 text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-4">
                        <span className="text-brand-light-purple">Our Approach:</span>{" "}
                        <span className="text-brand-dark-purple">Early Developmental Support That Works</span>
                    </h2>
                </div>

                {/* Single Grid: Image and 5 Approach Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {/* Main Image - spans 2 columns on desktop */}
                    <div className="md:col-span-2">
                        <div className="relative w-full aspect-[8/3] rounded-xl overflow-hidden">
                            <Image
                                src={TherapySample.src}
                                alt="Physiotherapist supporting early childhood development"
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