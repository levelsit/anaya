"use client";

import KeysAreaCard from "@/components/keys-area-card";

interface KeyArea {
    title: string;
    description: string;
}

export default function KeysAreaSection() {
    const keyAreas: KeyArea[] = [
        {
            title: "Balance and Coordination",
            description: "Activities to improve postural control and fluid movement.",
        },
        {
            title: "Strength and Core Stability",
            description: "Build the foundation for functional mobility and endurance.",
        },
        {
            title: "Gross Motor Skills",
            description: "Support running, jumping, climbing, and whole-body movements.",
        },
        {
            title: "Fine Motor Skills",
            description: "Improve hand-eye coordination, dexterity, and precision for tasks like writing and self-care.",
        },
        {
            title: "Motor Planning and Sequencing",
            description: "Develop the ability to organise and execute complex movement patterns.",
        },
        {
            title: "Functional Independence",
            description: "Enhance participation in school, play, and everyday activities.",
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-purple-50">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold text-brand-dark-purple mb-4">
                        Key Areas Covered in Gross and Fine Motor Skills <span className="text-brand-light-purple">Support</span>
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
