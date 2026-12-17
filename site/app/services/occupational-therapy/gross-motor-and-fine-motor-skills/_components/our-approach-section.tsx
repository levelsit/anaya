"use client";

import Image from "next/image";
import { ClipboardCheck, Search, Building2, HeartHandshake } from "lucide-react";
import GrossMotorOurApproachImage from "@/assets/images/services/ot/subservice-ot-gross-motor-our-approach.webp";
import ApproachCard from "@/components/approach-card";

export default function OurApproachSection() {
    const approaches = [
        {
            icon: ClipboardCheck,
            title: "Comprehensive Motor Assessment & Goal Setting ",
            description: "We begin with a detailed assessment of gross and fine motor skills, including strength, coordination, balance, posture, endurance, hand function, and motor planning. We also consider how movement challenges impact everyday activities such as self-care, work, education, leisure, and community participation. From this, our occupational therapists work collaboratively with the client to establish clear, functional goals that are meaningful and achievable."
        },
        {
            icon: Search,
            title: "Functional, Evidence-Based Motor Intervention ",
            description: "Intervention focuses on developing motor skills through purposeful, task-based activities that reflect real-life demands. Therapy is grounded in evidence-based practice and may include graded movement tasks, strength and coordination activities, fine motor precision work, and motor planning strategies. Skills are built progressively to support confidence, efficiency, and carryover into daily routines."
        },
        {
            icon: Building2,
            title: "Skill Generalisation & Practical Strategies",
            description: "We prioritise skill transfer beyond therapy sessions. Strategies are designed to be used in everyday environments, with practical guidance provided to support continued skill development at home, work, education, or in the community. Where appropriate, we provide programs, resources, or adaptations to reinforce progress."
        },
        {
            icon: HeartHandshake,
            title: "Collaborative & Environment-Focused Support",
            description: "Motor skill development does not occur in isolation. We work collaboratively with families, carers, and relevant supports, and consider environmental or task modifications that may enhance movement, safety, and participation. This ensures intervention is holistic, realistic, and sustainable."
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12 text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-4">
                        <span className="text-brand-light-purple">Our Approach:</span>{" "}
                        <span className="text-brand-dark-purple">Targeted Motor Skill Development </span>
                    </h2>
                </div>

                {/* Single Grid: Image and 4 Approach Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {/* Main Image - spans 2 columns on desktop */}
                    <div className="md:col-span-2">
                        <div className="relative w-full aspect-[8/3] rounded-xl overflow-hidden">
                            <Image
                                src={GrossMotorOurApproachImage.src}
                                alt="Targeted motor skill development with an occupational therapist"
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