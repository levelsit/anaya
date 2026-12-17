"use client";

import KeysAreaCard from "@/components/keys-area-card";

interface KeyArea {
    title: string;
    description: string;
}

export default function KeysAreaSection() {
    const keyAreas: KeyArea[] = [
        {
            title: "Balance and Postural Control",
            description: "Developing the stability required to maintain safe and controlled riding.",
        },
        {
            title: "Strength and Endurance",
            description: "Building the physical capacity needed for sustained pedalling and cycling participation.",
        },
        {
            title: "Coordination and Motor Planning",
            description: "Supporting smooth, efficient movement patterns for riding tasks.",
        },
        {
            title: "Bike Handling Skills",
            description: "Improving steering, braking, speed control, and overall bike management.",
        },
        {
            title: "Adaptive Bike Selection",
            description: "Assessing and recommending tricycles, balance bikes, tandem bikes, and customised cycling supports.",
        },
        {
            title: "Functional Participation",
            description: "Enabling recreational, social, and community engagement through cycling.",
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-purple-50">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold text-brand-dark-purple mb-4">
                        Key Areas Covered in Bike Riding and Adaptive Bike <span className="text-brand-light-purple">Support</span>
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
