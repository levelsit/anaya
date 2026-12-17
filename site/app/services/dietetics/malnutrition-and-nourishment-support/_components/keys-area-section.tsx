"use client";

import KeysAreaCard from "@/components/keys-area-card";

interface KeyArea {
    title: string;
    description: string;
}

export default function KeysAreaSection() {
    const keyAreas: KeyArea[] = [
        {
            title: "Unintentional weight loss",
            description: "Addressing causes and supporting safe, gradual weight restoration.",
        },
        {
            title: "Poor appetite and low intake",
            description: "Strategies to improve nourishment when eating feels difficult.",
        },
        {
            title: "Illness-related malnutrition",
            description: "Nutrition support during or following acute or chronic illness.",
        },
        {
            title: "Age-related nutritional decline",
            description: "Supporting nourishment in older adults.",
        },
        {
            title: "Disability-related nutrition needs",
            description: "Adapting care for functional, cognitive, or sensory challenges.",
        },
        {
            title: "Recovery from hospitalisation or surgery",
            description: "Supporting healing, strength, and energy through nutrition.",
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
