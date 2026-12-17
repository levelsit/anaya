"use client";

import KeysAreaCard from "@/components/keys-area-card";

interface KeyArea {
    title: string;
    description: string;
}

export default function KeysAreaSection() {
    const keyAreas: KeyArea[] = [
        {
            title: "Early Warning Signs",
            description: "Identifying behaviours or changes that indicate increased risk.",
        },
        {
            title: "De-Escalation Strategies",
            description: "Practical techniques to reduce intensity and prevent escalation.",
        },
        {
            title: "Safety and Risk Management",
            description: "Clear guidance to protect the individual and others during high-risk situations.",
        },
        {
            title: "Crisis Response Procedures",
            description: "Defined roles, actions, and communication steps for support teams.",
        },
        {
            title: "Post-Crisis Support and Recovery",
            description: "Strategies to support regulation, reflection, and learning after a crisis.",
        },
        {
            title: "Restrictive Practice Guidance (If Required)",
            description: "Clear documentation and reduction strategies aligned with NDIS standards.",
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-purple-50">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold text-brand-dark-purple mb-4">
                        Keys Areas <span className="text-brand-light-purple">Covered in Crisis Prevention & Intervention Plans </span>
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
