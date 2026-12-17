"use client";

import KeysAreaCard from "@/components/keys-area-card";

interface KeyArea {
    title: string;
    description: string;
}

export default function KeysAreaSection() {
    const keyAreas: KeyArea[] = [
        {
            title: "Gross Motor Milestones",
            description: "Supporting rolling, sitting, crawling, standing, and walking.",
        },
        {
            title: "Posture and Movement Quality",
            description: "Improving alignment, stability, and efficient movement patterns.",
        },
        {
            title: "Balance and Coordination",
            description: "Building the foundations for safe and confident mobility.",
        },
        {
            title: "Strength and Endurance",
            description: "Developing the physical capacity needed for active play.",
        },
        {
            title: "Motor Planning",
            description: "Supporting the ability to organise and execute purposeful movement.",
        },
        {
            title: "Functional Participation",
            description: "Enhancing engagement in play, childcare, and daily routines.",
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-purple-50">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold text-brand-dark-purple mb-4">
                        Key Areas Covered in Early Childhood Development <span className="text-brand-light-purple">Support</span>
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
