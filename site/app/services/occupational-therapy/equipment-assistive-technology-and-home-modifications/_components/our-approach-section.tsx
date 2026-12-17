"use client";

import Image from "next/image";
import { ClipboardCheck, Search, Building2, HeartHandshake } from "lucide-react";
import EquipmentAndAssistiveImage from "@/assets/images/services/ot/subservice-ot-equipment-and-assistive.webp";
import ApproachCard from "@/components/approach-card";

export default function OurApproachSection() {
    const approaches = [
        {
            icon: ClipboardCheck,
            title: "Comprehensive Assessment & Needs Analysis",
            description: "We assess functional abilities, daily routines, environments, and goals to determine what equipment or modifications will best support independence and participation."
        },
        {
            icon: Search,
            title: "Evidence-Based Recommendations",
            description: "All recommendations are grounded in evidence-based practice, functional need, and funding requirements. We consider practicality, sustainability, and long-term use."
        },
        {
            icon: Building2,
            title: "Trial, Justification & Reporting",
            description: "Where required, we support trials of equipment and prepare clear, detailed reports to justify recommendations for funding bodies such as the NDIS."
        },
        {
            icon: HeartHandshake,
            title: "Collaboration & Implementation Support ",
            description: "We work collaboratively with clients, families, carers, builders, suppliers, and other professionals to support safe and effective implementation. "
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12 text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-4">
                        <span className="text-brand-light-purple">Equipment & Assistive </span>{" "}
                        <span className="text-brand-dark-purple">Technology We Support </span>
                    </h2>
                </div>

                {/* Single Grid: Image and 4 Approach Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {/* Main Image - spans 2 columns on desktop */}
                    <div className="md:col-span-2">
                        <div className="relative w-full aspect-[8/3] rounded-xl overflow-hidden">
                            <Image
                                src={EquipmentAndAssistiveImage.src}
                                alt="Assistive technology and equipment supported by occupational therapy assessment"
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