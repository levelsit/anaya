"use client";

import KeysAreaCard from "@/components/keys-area-card";

interface KeyArea {
    title: string;
    description: string;
}

export default function KeysAreaSection() {
    const keyAreas: KeyArea[] = [
        {
            title: "High-Risk or Complex Behaviours",
            description: "Supporting individuals whose behaviours pose safety risks to themselves or others.",
        },
        {
            title: "Aggression and Self-Injury",
            description: "Identifying underlying causes and implementing proactive strategies to reduce harm.",
        },
        {
            title: "Emotional and Behavioural Regulation",
            description: "Building skills to support regulation, coping, and resilience in everyday situations.",
        },
        {
            title: "Trauma-Related Behaviours",
            description: "Providing sensitive, informed strategies that recognise the impact of trauma.",
        },
        {
            title: "Communication and Skill Deficits",
            description: "Addressing behaviours linked to unmet communication or functional skill needs.",
        },
        {
            title: "Restrictive Practice Support and Review",
            description: "Supporting compliant use, documentation, and reduction of restrictive practices under the NDIS.",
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
