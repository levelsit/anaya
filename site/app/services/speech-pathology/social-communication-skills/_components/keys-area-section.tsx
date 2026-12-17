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
            description: "Supporting turn-taking, topic maintenance and appropriate responses.",
        },
        {
            title: "Non-Verbal Communication",
            description: "Developing understanding and use of body language, facial expression and eye contact.",
        },
        {
            title: "Social Understanding",
            description: "Supporting awareness of social rules, expectations and perspectives.",
        },
        {
            title: "Emotional Regulation & Expression",
            description: "Supporting recognition and communication of emotions.",
        },
        {
            title: "Peer & Relationship Skills",
            description: "Building skills for forming and maintaining relationships.",
        },
        {
            title: "Functional Social Communication",
            description: "Supporting confident communication in everyday social settings.",
        },
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-purple-50">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                <div className="mb-8 md:mb-12">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold text-brand-dark-purple mb-4">
                        Key Areas We <span className="text-brand-light-purple">Support</span>
                    </h2>
                </div>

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
