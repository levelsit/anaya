"use client";

import KeysAreaCard from "@/components/keys-area-card";

interface KeyArea {
    title: string;
    description: string;
}

export default function KeysAreaSection() {
    const keyAreas: KeyArea[] = [
        {
            title: "Gross Motor Skills",
            description: "Balance, posture, strength, coordination, mobility, endurance, and body awareness.",
        },
        {
            title: "Fine Motor Skills",
            description: "Hand strength, dexterity, coordination, precision, and tool use.",
        },
        {
            title: "Bilateral Coordination",
            description: "Coordinated use of both sides of the body for functional tasks.",
        },
        {
            title: "Motor Planning & Control",
            description: "Sequencing movements, timing, accuracy, and movement efficiency.",
        },
        {
            title: "Functional Task Performance",
            description: "Applying motor skills to self-care, work tasks, education, and leisure activities.",
        },
        {
            title: "Task & Environmental Adaptatio",
            description: "Modifying activities or environments to support safe and effective movement.",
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
