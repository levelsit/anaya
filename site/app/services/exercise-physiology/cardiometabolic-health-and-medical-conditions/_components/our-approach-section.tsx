"use client";

import Image from "next/image";
import { ClipboardCheck, Target, BookOpen, HeartHandshake } from "lucide-react";
import TherapySample from "@/assets/images/services/therapy-sample.webp";
import ApproachCard from "@/components/approach-card";

export default function OurApproachSection() {
    const approaches = [
        {
            icon: ClipboardCheck,
            title: "Comprehensive Clinical Assessment",
            description: "We start by understanding your medical history, current health status, medications, risk factors, functional ability and goals — forming the foundation of your personalised plan."
        },
        {
            icon: Target,
            title: "Individualised Movement & Training Plans",
            description: "Your program is designed to improve cardiovascular fitness, metabolic function, strength, and mobility while respecting your current capacity and health needs."
        },
        {
            icon: BookOpen,
            title: "Education & Self-Management Support",
            description: "We provide evidence-based guidance on condition management, pacing, lifestyle integration, and risk reduction, empowering you to make lasting changes."
        },
        {
            icon: HeartHandshake,
            title: "Collaborative, Holistic Care",
            description: "Where appropriate, we work alongside your GP, specialists or allied health team to ensure a coordinated approach that supports your whole-health journey."
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12 text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-4">
                        <span className="text-brand-light-purple">Our Approach:</span>{" "}
                        <span className="text-brand-dark-purple">Tailored Support for Cardiometabolic Health & Medical Conditions</span>
                    </h2>
                </div>

                {/* Single Grid: Image and 4 Approach Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {/* Main Image - spans 2 columns on desktop */}
                    <div className="md:col-span-2">
                        <div className="relative w-full aspect-[8/3] rounded-xl overflow-hidden">
                            <Image
                                src={TherapySample.src}
                                alt="Exercise physiologist supporting cardiometabolic health and medical conditions"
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