"use client";

import KeysAreaCard from "@/components/keys-area-card";

interface KeyArea {
    title: string;
    description: string;
}

export default function KeysAreaSection() {
    const keyAreas: KeyArea[] = [
        {
            title: "Reading Skills",
            description: "Supporting decoding, fluency and reading accuracy.",
        },
        {
            title: "Reading Comprehension",
            description: "Improving understanding and meaning from text.",
        },
        {
            title: "Spelling & Written Expression",
            description: "Supporting accurate spelling and clear written communication.",
        },
        {
            title: "Phonological Awareness",
            description: "Building sound awareness essential for reading and spelling.",
        },
        {
            title: "Language-Based Literacy Difficulties",
            description: "Addressing underlying language challenges impacting literacy.",
        },
        {
            title: "Functional Literacy Skills",
            description: "Supporting literacy for everyday, academic and workplace tasks.",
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
