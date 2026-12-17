"use client";

import KeysAreaCard from "@/components/keys-area-card";

interface KeyArea {
    title: string;
    description: string;
}

export default function KeysAreaSection() {
    const keyAreas: KeyArea[] = [
        {
            title: "Stuttering",
            description: "Supporting management of speech disruptions and communication confidence.",
        },
        {
            title: "Speech Flow & Timing",
            description: "Improving smoothness and coordination of speech.",
        },
        {
            title: "Communication Confidence",
            description: "Supporting comfortable participation in speaking situations.",
        },
        {
            title: "Emotional & Social Impact",
            description: "Addressing anxiety or avoidance related to fluency difficulties.",
        },
        {
            title: "Functional Communication Skills",
            description: "Supporting effective communication in daily life.",
        },
        {
            title: "Fluency Across the Lifespan",
            description: "Supporting children, adolescents and adults.",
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
