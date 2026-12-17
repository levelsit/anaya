"use client";

import KeysAreaCard from "@/components/keys-area-card";

interface KeyArea {
    title: string;
    description: string;
}

export default function KeysAreaSection() {
    const keyAreas: KeyArea[] = [
        {
            title: "Mobility Aids",
            description: "Walking frames, crutches, wheelchairs, and mobility scooters.",
        },
        {
            title: "Postural Support",
            description: "Seating, positioning, and pressure management solutions.",
        },
        {
            title: "Transfers and Access",
            description: "Hoists, transfer aids, and environmental adaptations.",
        },
        {
            title: "Orthoses and Supports",
            description: "Bracing and supports to enhance stability and alignment.",
        },
        {
            title: "Daily Living Equipment",
            description: "Tools to support functional independence and safety.",
        },
        {
            title: "Environmental Considerations",
            description: "Home, school, and community access recommendations.",
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-purple-50">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold text-brand-dark-purple mb-4">
                        Key Areas Covered in Assistive Technology and Mobility <span className="text-brand-light-purple">Support</span>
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
