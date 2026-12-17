"use client";

import Image from "next/image";
import { ClipboardCheck, FileText, Target, Users, CheckCircle } from "lucide-react";
import TherapySample from "@/assets/images/services/therapy-sample.webp";
import ApproachCard from "@/components/approach-card";

export default function OurApproachSection() {
    const approaches = [
        {
            icon: ClipboardCheck,
            title: "Thorough and Evidence-Based Assessment",
            description: "We use best-practice frameworks to understand movement, mobility, and functional needs"
        },
        {
            icon: FileText,
            title: "Clear, Easy-to-Understand Reports",
            description: "Reports are written in accessible language while meeting clinical and professional standards"
        },
        {
            icon: Target,
            title: "Actionable Recommendations",
            description: "Findings translate into practical strategies that can be implemented consistently at home, school, or community"
        },
        {
            icon: Users,
            title: "Person-Centred and Functional Approach",
            description: "We prioritise independence, safety, and meaningful participation"
        },
        {
            icon: CheckCircle,
            title: "Collaborative Information Gathering",
            description: "We work with families, carers, and allied health teams to ensure accuracy and relevance"
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12 text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-4">
                        <span className="text-brand-dark-purple">What You Can Expect From an Anaya Therapy Assessment</span>
                    </h2>
                </div>

                {/* Single Grid: Image and 5 Approach Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {/* Main Image - spans 2 columns on desktop */}
                    <div className="md:col-span-2">
                        <div className="relative w-full aspect-[8/3] rounded-xl overflow-hidden">
                            <Image
                                src={TherapySample.src}
                                alt="Physiotherapy assessment and report preparation"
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