"use client";

import Image from "next/image";
import { ClipboardCheck, Shield, Brain, Target, RefreshCw } from "lucide-react";
import TherapySample from "@/assets/images/services/therapy-sample.webp";
import ApproachCard from "@/components/approach-card";

export default function OurApproachSection() {
    const approaches = [
        {
            icon: ClipboardCheck,
            title: "Comprehensive Assessment",
            description: "Structured, evidence-informed evaluations identify trauma-related symptoms, functional impact, and individual neurological considerations."
        },
        {
            icon: Shield,
            title: "Neuro-Affirming, Trauma-Informed Therapy",
            description: "Sessions are guided by trauma-informed principles and tailored to each client's neurodiversity, creating a safe and supportive environment."
        },
        {
            icon: Brain,
            title: "Evidence-Informed Coping & Regulation Strategies",
            description: "Clients learn practical techniques to manage stress, regulate emotions, and respond adaptively to triggers."
        },
        {
            icon: Target,
            title: "Goal-Oriented, Measurable Care",
            description: "Personalised care plans with clear objectives allow progress tracking and functional improvements over time."
        },
        {
            icon: RefreshCw,
            title: "Ongoing Monitoring & Adjustment",
            description: "Interventions are continuously evaluated and adapted to ensure they remain effective and neuro-affirming."
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12 text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-4">
                        <span className="text-brand-light-purple">Our Approach:</span>{" "}
                        <span className="text-brand-dark-purple">Clinical Support for Trauma</span>
                    </h2>
                </div>

                {/* Single Grid: Image and 5 Approach Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {/* Main Image - spans 2 columns on desktop */}
                    <div className="md:col-span-2">
                        <div className="relative w-full aspect-[8/3] rounded-xl overflow-hidden">
                            <Image
                                src={TherapySample.src}
                                alt="Therapist working with client on trauma-informed support"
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