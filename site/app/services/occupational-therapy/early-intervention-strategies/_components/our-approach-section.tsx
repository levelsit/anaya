"use client";

import Image from "next/image";
import { ClipboardCheck, Search, Building2, HeartHandshake } from "lucide-react";
import EisOurApproachImage from "@/assets/images/services/ot/subservice-ot-eis-our-approach.webp";
import ApproachCard from "@/components/approach-card";

export default function OurApproachSection() {
    const approaches = [
        {
            icon: ClipboardCheck,
            title: "Comprehensive Assessment & Individualised Plan",
            description: "We begin with a thorough assessment of your child's strengths and areas for development. Our allied health professionals work together to create a personalised plan that addresses your child's unique needs and goals."
        },
        {
            icon: Search,
            title: "Play-based, Evidence-Driven Intervention",
            description: "Our programs are based on the latest research and delivered through play, routine-based learning, and real-life contexts. This approach ensures that learning is meaningful, engaging, and directly applicable to your child's daily life."
        },
        {
            icon: Building2,
            title: "Partnering with Families & Educators",
            description: "We recognise that parents and carers are central to their child's development. We provide coaching, resources, and ongoing support to families, while also collaborating with early years settings and future schools to ensure a smooth transition."
        },
        {
            icon: HeartHandshake,
            title: "Supporting Transition to School",
            description: "We prepare children for the routines, expectations, and social environment of school. Our goal is to reduce anxiety, build independence, and develop the peer relationships and self-regulation skills needed for a successful start to school."
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12 text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-4">
                        <span className="text-brand-light-purple">Our Approach:</span>{" "}
                        <span className="text-brand-dark-purple">Tailored Support for School Readiness</span>
                    </h2>
                </div>

                {/* Single Grid: Image and 4 Approach Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {/* Main Image - spans 2 columns on desktop */}
                    <div className="md:col-span-2">
                        <div className="relative w-full aspect-[8/3] rounded-xl overflow-hidden">
                            <Image
                                src={EisOurApproachImage.src}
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