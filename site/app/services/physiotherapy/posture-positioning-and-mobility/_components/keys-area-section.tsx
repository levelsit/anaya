"use client";

import KeysAreaCard from "@/components/keys-area-card";

interface KeyArea {
    title: string;
    description: string;
}

export default function KeysAreaSection() {
    const keyAreas: KeyArea[] = [
        {
            title: "Postural Assessment and Alignment",
            description: "Improving spinal trunk and limb alignment to support comfort and function",
        },
        {
            title: "Seating and Positioning Solutions",
            description: "Recommending appropriate supports to enhance posture reduce fatigue and prevent injury",
        },
        {
            title: "Mobility Training",
            description: "Developing safe and efficient strategies for walking transfers and wheelchair use",
        },
        {
            title: "Strength and Functional Capacity",
            description: "Building physical capacity to support independent movement and daily activities",
        },
        {
            title: "Environmental Considerations",
            description: "Assessing home school and community environments to optimise posture and mobility",
        },
        {
            title: "Equipment Recommendations",
            description: "Supporting appropriate use of aids orthoses and adaptive tools to enhance independence",
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-purple-50">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold text-brand-dark-purple mb-4">
                        Key Areas Covered in Posture Positioning and Mobility <span className="text-brand-light-purple">Support</span>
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
