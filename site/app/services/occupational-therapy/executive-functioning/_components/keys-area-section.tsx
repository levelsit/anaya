"use client";

import KeysAreaCard from "@/components/keys-area-card";

interface KeyArea {
    title: string;
    description: string;
}

export default function KeysAreaSection() {
    const keyAreas: KeyArea[] = [
        {
            title: "Planning & Organisation",
            description: "Managing tasks, materials, schedules, and priorities.",
        },
        {
            title: "Time Management & Task Initiation",
            description: "Starting tasks, estimating time, meeting deadlines, and sustaining effort.",
        },
        {
            title: "Attention & Working Memory",
            description: "Maintaining focus, following multi-step instructions, and managing distractions.",
        },
        {
            title: "Emotional Regulation & Self-Monitoring",
            description: "Managing stress, frustration, and emotional responses; recognising and adjusting behaviour.",
        },
        {
            title: "Flexibility & Problem-Solving",
            description: "Adapting to change, shifting between tasks, and responding to unexpected challenges.",
        },
        {
            title: "Routine & Habit Development",
            description: "Establishing consistent routines that support productivity and wellbeing. ",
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
