"use client";

import KeysAreaCard from "@/components/keys-area-card";

interface KeyArea {
    title: string;
    description: string;
}

export default function KeysAreaSection() {
    const keyAreas: KeyArea[] = [
        {
            title: "Daily Living Skills",
            description: "Building independence in personal care, routines, and household tasks."
        },
        {
            title: "Communication Skills",
            description: "Supporting expressive and receptive communication to reduce frustration and increase choice."
        },
        {
            title: "Social Skills and Relationships",
            description: "Developing skills for interaction, boundaries, and meaningful connections."
        },
        {
            title: "Emotional Regulation Skills",
            description: "Supporting coping strategies, self-awareness, and emotional control."
        },
        {
            title: "Community Access Skills",
            description: "Building confidence and skills for safe participation in the community."
        },
        {
            title: "Behavioural and Functional Skills",
            description: "Developing alternative skills that reduce behaviours of concern."
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-purple-50">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold text-brand-dark-purple mb-4">
                        Keys Areas We <span className="text-brand-light-purple">Support</span>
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
