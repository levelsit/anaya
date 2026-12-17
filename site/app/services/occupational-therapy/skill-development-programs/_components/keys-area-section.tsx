"use client";

import KeysAreaCard from "@/components/keys-area-card";

interface KeyArea {
    title: string;
    description: string;
}

export default function KeysAreaSection() {
    const keyAreas: KeyArea[] = [
        {
            title: "Daily Living & Independence Skills ",
            description: "Personal care, household tasks, and routine management.",
        },
        {
            title: "Executive Function & Organisation",
            description: "Planning, time management, task initiation, and follow-through.",
        },
        {
            title: "Emotional Regulation & Coping Skills",
            description: "Recognising emotions, managing stress, and developing regulation strategies.",
        },
        {
            title: "Social & Communication Skills",
            description: "Social participation, boundaries, and interaction skills.",
        },
        {
            title: "Community & Life Skills",
            description: "Community access, problem-solving, and functional skill use in real-world settings.",
        },
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-purple-50">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold text-brand-dark-purple mb-4">
                        Key Areas Our <span className="text-brand-light-purple"> Skill Development Programs May Address</span>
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
