"use client";

import KeysAreaCard from "@/components/keys-area-card";

interface KeyArea {
    title: string;
    description: string;
}

export default function KeysAreaSection() {
    const keyAreas: KeyArea[] = [
        {
            title: "Receptive Language",
            description: "Improving understanding of spoken and written language.",
        },
        {
            title: "Expressive Language",
            description: "Supporting clear and effective expression of thoughts and ideas.",
        },
        {
            title: "Vocabulary Development",
            description: "Building word knowledge for learning and communication.",
        },
        {
            title: "Sentence Structure & Grammar",
            description: "Developing age-appropriate language organisation.",
        },
        {
            title: "Language Processing",
            description: "Supporting how language is understood, organised and used.",
        },
        {
            title: "Functional Communication",
            description: "Building practical language skills for everyday interactions.",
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
