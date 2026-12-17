"use client";

import KeysAreaCard from "@/components/keys-area-card";

interface KeyArea {
    title: string;
    description: string;
}

export default function KeysAreaSection() {
    const keyAreas: KeyArea[] = [
        {
            title: "Communication & Language",
            description: "Expressing needs, understanding directions, social interaction.",
        },
        {
            title: "Motor Skills & Independence",
            description: "Fine motor (writing, cutting), gross motor (movement, coordination), self-help skills (dressing, toileting).",
        },
        {
            title: "Attention & Regulation",
            description: "Sitting for group time, following routines, managing transitions, self-control.",
        },
        {
            title: "Social & Emotional Skills",
            description: "Sharing, turn-taking, coping with frustration, making friends.",
        },
        {
            title: "Routine & Classroom Readiness",
            description: "Understanding the school day flow, managing lunch/snack, separation from carer, following teacher instructions.",
        },
        {
            title: "Collaboration With Schools",
            description: "Liaising with your chosen primary school to support a smooth transition across settings.",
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
