"use client";

import KeysAreaCard from "@/components/keys-area-card";

interface KeyArea {
    title: string;
    description: string;
}

export default function KeysAreaSection() {
    const keyAreas: KeyArea[] = [
        {
            title: "Self-Care & Daily Living Skills",
            description: "Dressing, grooming, hygiene, meal preparation, toileting, and personal routines.",
        },
        {
            title: "Motor Skills & Coordination",
            description: "Fine and gross motor skills, strength, coordination, and functional movement.",
        },
        {
            title: "Cognitive & Executive Functioning",
            description: "Planning, organisation, attention, problem-solving, and task completion.",
        },
        {
            title: "Emotional Regulation & Sensory Processing",
            description: "Managing stress, sensory sensitivities, emotional responses, and self-regulation.",
        },
        {
            title: "Participation & Independence",
            description: "Engaging in work, education, leisure, and community activities with confidence.",
        },
        {
            title: "Environmental & Task Adaptation",
            description: "Modifying tasks, routines, or environments to support safe and effective participation.",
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
