"use client";

import KeysAreaCard from "@/components/keys-area-card";

interface KeyArea {
    title: string;
    description: string;
}

export default function KeysAreaSection() {
    const keyAreas: KeyArea[] = [
        {
            title: "Weight Management",
            description: "Develop sustainable habits that help you achieve and maintain a healthy weight.",
        },
        {
            title: "Chronic Disease Prevention",
            description: "Reduce risk factors for diabetes, heart disease, and other lifestyle-related conditions.",
        },
        {
            title: "Metabolic Health Support",
            description: "Improve metabolism through targeted exercise and lifestyle interventions.",
        },
        {
            title: "Cardiovascular Fitness",
            description: "Increase endurance and heart health while supporting weight goals.",
        },
        {
            title: "Strength & Functional Movement",
            description: "Build strength and mobility to support daily activities and confidence.",
        },
        {
            title: "Healthy Lifestyle Habits",
            description: "Develop routines that enhance wellbeing, energy, and long-term health outcomes.",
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
