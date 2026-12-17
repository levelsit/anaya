"use client";

import KeysAreaCard from "@/components/keys-area-card";

interface KeyArea {
    title: string;
    description: string;
}

export default function KeysAreaSection() {
    const keyAreas: KeyArea[] = [
        {
            title: "Classroom Engagement",
            description: "Supporting attention, participation, and task completion.",
        },
        {
            title: "Transitions Between Activities",
            description: "Reducing anxiety and escalation during changes in tasks or lessons.",
        },
        {
            title: "Movement Between Environments",
            description: "Supporting transitions between classrooms, playgrounds, and specialist areas.",
        },
        {
            title: "Sensory and Environmental Supports",
            description: "Adjusting environments to reduce overwhelm and support focus.",
        },
        {
            title: "Routine and Visual Supports",
            description: "Creating predictability through schedules, cues, and clear expectations.",
        },
        {
            title: "Emotional Regulation in School Settings",
            description: "Building strategies to manage stress and emotions throughout the day.",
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
