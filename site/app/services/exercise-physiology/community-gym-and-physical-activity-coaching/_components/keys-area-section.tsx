"use client";

import KeysAreaCard from "@/components/keys-area-card";

interface KeyArea {
    title: string;
    description: string;
}

export default function KeysAreaSection() {
    const keyAreas: KeyArea[] = [
        {
            title: "Beginner Fitness Coaching",
            description: "Learn foundational skills and build confidence in movement.",
        },
        {
            title: "Gym Independence Training",
            description: "Develop the skills to use gym equipment safely and effectively.",
        },
        {
            title: "Strength & Conditioning in Community Settings",
            description: "Build strength and functional capacity with targeted coaching.",
        },
        {
            title: "Group Activity Integration",
            description: "Connect with suitable group programs and activities in your community.",
        },
        {
            title: "Motivation & Habit Formation",
            description: "Build sustainable activity routines that support long-term health.",
        },
        {
            title: "Support for Diverse Abilities",
            description: "Inclusive coaching tailored to individual physical and health needs.",
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-purple-50">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold text-brand-dark-purple mb-4">
                        Key Areas We <span className="text-brand-light-purple">Support</span>
                    </h2>
                </div>

                {/* 2x3 Grid of Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    {keyAreas.map((area, index) => (
                        <KeysAreaCard
                            key={index}
                            title={area.title}
                            description={area.description}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
