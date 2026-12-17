"use client";

import Image from "next/image";
import { ClipboardCheck, Search, Building2, HeartHandshake } from "lucide-react";
import SkillDevOurApproachImage from "@/assets/images/services/ot/subservice-ot-skill-dev-our-approach.webp";
import ApproachCard from "@/components/approach-card";

export default function OurApproachSection() {
    const approaches = [
        {
            icon: ClipboardCheck,
            title: "Assessment-Informed Program Planning ",
            description: "Each skill development program begins with an assessment of strengths, needs, and goals. This ensures programs are tailored, relevant, and aligned with functional outcomes that matter to the individual."
        },
        {
            icon: Search,
            title: "Evidence-Based Skill Development",
            description: "Programs are grounded in occupational therapy best practice and focus on practical, functional skill development. Sessions may involve instruction, guided practice, role-play, and real-life task application to support learning and confidence."
        },
        {
            icon: Building2,
            title: "Skill Practice & Real-World Application ",
            description: "A key focus of skill development programs is transferring skills beyond sessions. Programs are designed to support practice in everyday environments, with strategies that can be applied at home, work, education, or in the community."
        },
        {
            icon: HeartHandshake,
            title: "Collaborative & Supportive Delivery",
            description: "We work collaboratively with individuals, families, carers, and support networks to ensure skills are reinforced consistently. Where appropriate, programs may be delivered individually or in small groups."
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12 text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-4">
                        <span className="text-brand-light-purple">Our Approach:</span>{" "}
                        <span className="text-brand-dark-purple">Structured, Goal-Focused Skill Development</span>
                    </h2>
                </div>

                {/* Single Grid: Image and 4 Approach Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {/* Main Image - spans 2 columns on desktop */}
                    <div className="md:col-span-2">
                        <div className="relative w-full aspect-[8/3] rounded-xl overflow-hidden">
                            <Image
                                src={SkillDevOurApproachImage.src}
                                alt="Structured, goal-focused occupational therapy skill development"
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