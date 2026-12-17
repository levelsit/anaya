"use client";

import KeysAreaCard from "@/components/keys-area-card";

interface KeyArea {
    title: string;
    description: string;
}

export default function KeysAreaSection() {
    const keyAreas: KeyArea[] = [
        {
            title: "Basic nutrition education",
            description: "Building understanding of balanced, everyday nutrition.",
        },
        {
            title: "Meal preparation and food skills",
            description: "Supporting confidence with planning, cooking, and food safety.",
        },
        {
            title: "Support worker nutrition training",
            description: "Practical guidance for supporting participants' nutrition needs.",
        },
        {
            title: "NDIS participant capacity building",
            description: "Skills to support independence and choice around food.",
        },
        {
            title: "Specialised nutrition needs education",
            description: "Training related to disability, sensory needs, or medical conditions.",
        },
        {
            title: "Household and supported living nutrition",
            description: "Strategies for consistent, safe, and supportive food environments.",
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
