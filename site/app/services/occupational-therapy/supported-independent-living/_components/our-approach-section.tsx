"use client";

import Image from "next/image";
import { ClipboardCheck, Search, Building2, HeartHandshake } from "lucide-react";
import SilOurApproachImage from "@/assets/images/services/ot/subservice-ot-sil-our-approach.webp";
import ApproachCard from "@/components/approach-card";

export default function OurApproachSection() {
    const approaches = [
        {
            icon: ClipboardCheck,
            title: "Functional Capacity & Daily Living Assessment",
            description: "We assess functional abilities related to daily living, including self-care, household tasks, mobility, communication, regulation, and participation. Assessments consider the person’s living environment, routines, and level of support required to safely and effectively live independently."
        },
        {
            icon: Search,
            title: "Skill Development & Routine Support",
            description: "Therapy focuses on building and strengthening daily living skills through practical, task-based activities. This may include developing routines, increasing independence in personal care or household tasks, and supporting participation in meaningful activities within the home and community."
        },
        {
            icon: Building2,
            title: "Environmental & Support Needs Planning",
            description: "We assess how the physical environment and support structures impact daily functioning. This includes identifying environmental barriers, recommending equipment or modifications where appropriate, and clarifying the type and level of supports required."
        },
        {
            icon: HeartHandshake,
            title: "Collaboration with Support Teams",
            description: "Occupational therapy in SIL is highly collaborative. We work closely with support workers, SIL providers, families, and other professionals to ensure strategies are practical, consistent, and embedded into daily routines."
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12 text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-4">
                        <span className="text-brand-light-purple">Our Approach:</span>{" "}
                        <span className="text-brand-dark-purple">Occupational Therapy Support in SIL Settings</span>
                    </h2>
                </div>

                {/* Single Grid: Image and 4 Approach Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {/* Main Image - spans 2 columns on desktop */}
                    <div className="md:col-span-2">
                        <div className="relative w-full aspect-[8/3] rounded-xl overflow-hidden">
                            <Image
                                src={SilOurApproachImage.src}
                                alt="Occupational therapy approach for supported independent living"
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