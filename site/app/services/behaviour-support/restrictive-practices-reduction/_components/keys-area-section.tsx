"use client";

import KeysAreaCard from "@/components/keys-area-card";

interface KeyArea {
    title: string;
    description: string;
}

export default function KeysAreaSection() {
    const keyAreas: KeyArea[] = [
        {
            title: "Physical Restraint",
            description: "Supporting safe reduction strategies that prioritise de-escalation and prevention.",
        },
        {
            title: "Chemical Restraint",
            description: "Working alongside medical and support teams to reduce reliance on medication for behaviour control.",
        },
        {
            title: "Mechanical Restraint",
            description: "Identifying environmental and behavioural alternatives to reduce mechanical supports.",
        },
        {
            title: "Seclusion",
            description: "Developing proactive strategies to eliminate the need for isolation practices.",
        },
        {
            title: "Environmental Restriction",
            description: "Reducing unnecessary limitations on access to spaces, objects, or activities.",
        },
        {
            title: "Response Restriction",
            description: "Supporting ethical alternatives to withholding rights or activities as behaviour management.",
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-purple-50">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold text-brand-dark-purple mb-4">
                        Types of Restrictive Practices We <span className="text-brand-light-purple">Support</span>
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
