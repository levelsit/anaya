"use client";

import KeysAreaCard from "@/components/keys-area-card";

interface KeyArea {
    title: string;
    description: string;
}

export default function KeysAreaSection() {
    const keyAreas: KeyArea[] = [
        {
            title: "Balance & Fall Prevention",
            description: "Reduce the risk of falls and improve confidence through targeted balance training.",
        },
        {
            title: "Strength & Mobility",
            description: "Maintain muscle strength and mobility to support independence.",
        },
        {
            title: "Brain Health & Cognitive Engagement",
            description: "Support cognitive function through movement and structured activity.",
        },
        {
            title: "Functional Daily Living Skills",
            description: "Enhance ability to perform meaningful daily tasks safely.",
        },
        {
            title: "Mood & Emotional Wellbeing",
            description: "Improve mood, reduce anxiety, and support social participation.",
        },
        {
            title: "Routine & Structure",
            description: "Build personalised routines to support consistency, motivation, and engagement.",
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
