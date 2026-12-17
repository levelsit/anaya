"use client";

import KeysAreaCard from "@/components/keys-area-card";

interface KeyArea {
    title: string;
    description: string;
}

export default function KeysAreaSection() {
    const keyAreas: KeyArea[] = [
        {
            title: "Conversation Skills",
            description: "Improving turn-taking, topic management, and clarity in communication.",
        },
        {
            title: "Reading Social Cues",
            description: "Learning to interpret verbal and non-verbal signals accurately.",
        },
        {
            title: "Perspective-Taking",
            description: "Understanding others' viewpoints to enhance empathy and interaction.",
        },
        {
            title: "Conflict Resolution",
            description: "Building strategies to manage disagreements constructively.",
        },
        {
            title: "Group Participation",
            description: "Increasing confidence and competence in team or social settings.",
        },
        {
            title: "Emotional Expression & Regulation",
            description: "Communicating feelings appropriately and responding to social feedback.",
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-purple-50">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold text-brand-dark-purple mb-4">
                        Types of Social Skills and Awareness We <span className="text-brand-light-purple">Support</span>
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
