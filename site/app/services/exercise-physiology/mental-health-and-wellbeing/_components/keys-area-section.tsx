"use client";

import KeysAreaCard from "@/components/keys-area-card";

interface KeyArea {
    title: string;
    description: string;
}

export default function KeysAreaSection() {
    const keyAreas: KeyArea[] = [
        {
            title: "Stress & Anxiety Management",
            description: "Support nervous system regulation and reduce stress through structured, supported movement.",
        },
        {
            title: "Depression & Low Mood",
            description: "Improve mood, energy levels, and engagement in daily activities through tailored exercise.",
        },
        {
            title: "Emotional Regulation",
            description: "Build body awareness and resilience to better manage emotional responses.",
        },
        {
            title: "Motivation & Confidence",
            description: "Develop confidence, self-efficacy, and positive self-belief through achievable movement goals.",
        },
        {
            title: "Sleep & Energy Levels",
            description: "Support healthier sleep patterns and improved daily energy through regular physical activity.",
        },
        {
            title: "Routine & Participation",
            description: "Create structure and routine to support participation in work, study, and community life.",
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
