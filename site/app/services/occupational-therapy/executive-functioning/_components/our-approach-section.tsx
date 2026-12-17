"use client";

import Image from "next/image";
import { ClipboardCheck, Search, Building2, HeartHandshake } from "lucide-react";
import EfOurApproachImage from "@/assets/images/services/ot/subservice-ot-ef-our-approach.webp";
import ApproachCard from "@/components/approach-card";

export default function OurApproachSection() {
    const approaches = [
        {
            icon: ClipboardCheck,
            title: "Executive Function Assessment & Goal-Focused Planning",
            description: "We begin by understanding how executive functioning impacts day-to-day life. This includes assessing planning, organisation, time management, attention, working memory, emotional regulation, task initiation, and follow-through, as well as the environments and routines in which these skills are used. Goals are developed collaboratively to ensure they are practical, meaningful, and directly linked to everyday demands."
        },
        {
            icon: Search,
            title: "Functional, Evidence-Based Strategies",
            description: "Intervention focuses on building executive functioning skills through practical strategies that can be applied in real-world contexts. Therapy may include establishing effective routines, breaking tasks into manageable steps, using visual and organisational systems, developing time-management approaches, and adjusting environments to reduce cognitive load. All strategies are evidence-based and tailored to individual needs and goals."
        },
        {
            icon: Building2,
            title: "Supporting Skill Use Across Daily Contexts ",
            description: "A key focus of therapy is helping clients apply strategies consistently beyond sessions. Supports are designed to promote independence, reduce overwhelm, and improve reliability in managing daily responsibilities. Where appropriate, we introduce tools, systems, or resources that support long-term use of executive functioning strategies. "
        },
        {
            icon: HeartHandshake,
            title: "Collaborative, Environment-Aware Support",
            description: "Executive functioning is shaped by expectations, routines, and environments. We work collaboratively with families, carers, workplaces, education providers, and other professionals to ensure strategies are realistic, consistent, and effectively embedded across settings."
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12 text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-4">
                        <span className="text-brand-light-purple">Our Approach:</span>{" "}
                        <span className="text-brand-dark-purple"> Executive Functioning in Everyday Life</span>
                    </h2>
                </div>

                {/* Single Grid: Image and 4 Approach Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {/* Main Image - spans 2 columns on desktop */}
                    <div className="md:col-span-2">
                        <div className="relative w-full aspect-[8/3] rounded-xl overflow-hidden">
                            <Image
                                src={EfOurApproachImage.src}
                                alt="Executive functioning strategies for everyday life with an occupational therapist"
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