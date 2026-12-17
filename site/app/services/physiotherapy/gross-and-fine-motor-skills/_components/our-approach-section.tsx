"use client";

import Image from "next/image";
import { ClipboardCheck, Target, Activity, Home, Users } from "lucide-react";
import TherapySample from "@/assets/images/services/therapy-sample.webp";
import ApproachCard from "@/components/approach-card";

export default function OurApproachSection() {
    const approaches = [
        {
            icon: ClipboardCheck,
            title: "Comprehensive Assessment of Motor Function",
            description: "We evaluate gross and fine motor abilities, balance, strength, posture, coordination, and functional capacity to create a detailed understanding of your child's needs."
        },
        {
            icon: Target,
            title: "Individualised Therapy Programs",
            description: "Programs are tailored to address specific motor challenges and goals, supporting development across home, school, and community settings."
        },
        {
            icon: Activity,
            title: "Evidence-Based Exercises and Activities",
            description: "Children engage in clinically validated exercises and activities to improve strength, coordination, dexterity, and motor planning."
        },
        {
            icon: Home,
            title: "Functional, Real-World Focus",
            description: "Therapy is designed to help skills transfer to everyday tasks, promoting independence and confidence."
        },
        {
            icon: Users,
            title: "Collaborative, Family-Centred Approach",
            description: "We work alongside families, schools, and allied health teams to ensure consistent support and optimal outcomes."
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12 text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-4">
                        <span className="text-brand-light-purple">Our Approach:</span>{" "}
                        <span className="text-brand-dark-purple">Structured Motor Skill Support That Works</span>
                    </h2>
                </div>

                {/* Single Grid: Image and 5 Approach Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {/* Main Image - spans 2 columns on desktop */}
                    <div className="md:col-span-2">
                        <div className="relative w-full aspect-[8/3] rounded-xl overflow-hidden">
                            <Image
                                src={TherapySample.src}
                                alt="Physiotherapist working with child on motor skills"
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