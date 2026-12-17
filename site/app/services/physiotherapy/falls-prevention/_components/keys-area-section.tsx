"use client";

import KeysAreaCard from "@/components/keys-area-card";

interface KeyArea {
    title: string;
    description: string;
}

export default function KeysAreaSection() {
    const keyAreas: KeyArea[] = [
        {
            title: "Balance and Stability",
            description: "Improving postural control to reduce the risk of falls",
        },
        {
            title: "Strength and Functional Capacity",
            description: "Building physical capacity to support safe movement in daily life",
        },
        {
            title: "Gait and Movement Efficiency",
            description: "Enhancing walking patterns to improve safety and confidence",
        },
        {
            title: "Environmental Safety",
            description: "Assessing and recommending adjustments in home and community spaces",
        },
        {
            title: "Functional Mobility",
            description: "Supporting safe transfers, stair negotiation, and everyday tasks",
        },
        {
            title: "Education and Training",
            description: "Teaching strategies for safe movement and risk awareness",
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-purple-50">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold text-brand-dark-purple mb-4">
                        Key Areas Covered in Falls Prevention <span className="text-brand-light-purple">Support</span>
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
