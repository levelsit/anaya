"use client";

import KeysAreaCard from "@/components/keys-area-card";

interface KeyArea {
    title: string;
    description: string;
}

export default function KeysAreaSection() {
    const keyAreas: KeyArea[] = [
        {
            title: "Emotional Awareness",
            description: "Helping individuals recognise, label and understand their emotions.",
        },
        {
            title: "Impulse Control",
            description: "Building strategies to pause, think and respond rather than react.",
        },
        {
            title: "Anxiety and Worry Management",
            description: "Supporting emotional regulation during stress, uncertainty and transitions.",
        },
        {
            title: "Anger and Frustration Regulation",
            description: "Learning safe ways to express and manage intense emotions.",
        },
        {
            title: "Emotional Regulation at School or Work",
            description: "Improving focus, resilience and coping in structured environments.",
        },
        {
            title: "Self Esteem and Emotional Confidence",
            description: "Strengthening emotional safety and self trust.",
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-purple-50">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold text-brand-dark-purple mb-4">
                        Types of Mood and Emotional Regulation We <span className="text-brand-light-purple">Support</span>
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
