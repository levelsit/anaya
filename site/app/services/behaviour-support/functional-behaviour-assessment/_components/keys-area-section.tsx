"use client";

import KeysAreaCard from "@/components/keys-area-card";

interface KeyArea {
    title: string;
    description: string;
}

export default function KeysAreaSection() {
    const keyAreas: KeyArea[] = [
        {
            title: "Emotional Regulation",
            description: "Supporting individuals who struggle to manage strong emotions that impact daily functioning.",
        },
        {
            title: "Aggression or Harmful Behaviours",
            description: "Identifying triggers and reducing behaviours that may pose a risk to the individual or others.",
        },
        {
            title: "Avoidance or Withdrawal",
            description: "Understanding behaviours linked to anxiety, overwhelm, or unmet needs.",
        },
        {
            title: "Communication-Related Behaviours",
            description: "Addressing behaviours that occur when a person has difficulty expressing needs or preferences.",
        },
        {
            title: "Sensory-Driven Behaviours",
            description: "Supporting individuals whose behaviours are influenced by sensory sensitivities or seeking.",
        },
        {
            title: "Skill Deficits and Daily Living Challenges",
            description: "Reducing behaviours linked to unmet skill development or environmental barriers.",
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
