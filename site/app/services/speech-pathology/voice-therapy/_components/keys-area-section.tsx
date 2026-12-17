"use client";

import KeysAreaCard from "@/components/keys-area-card";

interface KeyArea {
    title: string;
    description: string;
}

export default function KeysAreaSection() {
    const keyAreas: KeyArea[] = [
        {
            title: "Voice Strain & Fatigue",
            description: "Supporting efficient voice use to reduce discomfort and vocal tiredness.",
        },
        {
            title: "Hoarseness & Voice Quality",
            description: "Improving clarity, strength and consistency of voice.",
        },
        {
            title: "Vocal Overuse & Misuse",
            description: "Supporting healthy voice habits for high-voice-use individuals.",
        },
        {
            title: "Pitch & Volume Control",
            description: "Developing appropriate control for functional communication.",
        },
        {
            title: "Professional Voice Support",
            description: "Supporting teachers, presenters and voice-dependent professionals.",
        },
        {
            title: "Functional Voice Across the Lifespan",
            description: "Supporting voice health for children, adolescents and adults.",
        },
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-purple-50">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                <div className="mb-8 md:mb-12">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold text-brand-dark-purple mb-4">
                        Key Areas We <span className="text-brand-light-purple">Support</span>
                    </h2>
                </div>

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
