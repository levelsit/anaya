"use client";

import KeysAreaCard from "@/components/keys-area-card";

interface KeyArea {
    title: string;
    description: string;
}

export default function KeysAreaSection() {
    const keyAreas: KeyArea[] = [
        {
            title: "Anxiety and depression-related eating challenges",
            description: "Support for low appetite, emotional eating, or inconsistent intake.",
        },
        {
            title: "Trauma and stress-impacted nutrition",
            description: "Gentle strategies that reduce nervous system load around food.",
        },
        {
            title: "Medication side-effects on nutrition",
            description: "Addressing appetite suppression, weight changes, and digestive symptoms.",
        },
        {
            title: "Disordered eating (mental health-informed)",
            description: "Compassionate, non-judgemental care that avoids rigid rules and focuses on feeling safe and supported.",
        },
        {
            title: "Low energy, fatigue, and burnout",
            description: "Nutrition approaches designed for reduced capacity and fluctuating motivation.",
        },
        {
            title: "Mood, focus, and cognitive support",
            description: "Evidence-based nutrition strategies that support brain health and emotional regulation.",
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
