"use client";

import KeysAreaCard from "@/components/keys-area-card";

interface KeyArea {
    title: string;
    description: string;
}

export default function KeysAreaSection() {
    const keyAreas: KeyArea[] = [
        {
            title: "Emotional Regulation",
            description: "Evidence-informed strategies to manage intense emotions.",
        },
        {
            title: "Stress & Anxiety Responses",
            description: "Reducing trauma-related physiological and psychological reactivity.",
        },
        {
            title: "Interpersonal & Relationship Challenges",
            description: "Rebuilding trust and social engagement skills.",
        },
        {
            title: "Functional Impairment",
            description: "Supporting participation in school, work, and daily life.",
        },
        {
            title: "Trigger Awareness & Management",
            description: "Developing safe, neuro-affirming strategies for trauma triggers.",
        },
        {
            title: "Self-Concept & Personal Agency",
            description: "Supporting recovery of confidence, autonomy, and resilience.",
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-purple-50">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold text-brand-dark-purple mb-4">
                        Types of Trauma-Informed Support We <span className="text-brand-light-purple">Address</span>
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
