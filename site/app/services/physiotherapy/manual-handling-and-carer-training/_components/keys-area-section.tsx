"use client";

import KeysAreaCard from "@/components/keys-area-card";

interface KeyArea {
    title: string;
    description: string;
}

export default function KeysAreaSection() {
    const keyAreas: KeyArea[] = [
        {
            title: "Safe Lifting and Transfers",
            description: "Teaching correct techniques to reduce strain and prevent injury",
        },
        {
            title: "Posture and Body Mechanics",
            description: "Improving alignment for carers and care recipients during handling tasks",
        },
        {
            title: "Equipment Use",
            description: "Training in hoists, slide sheets, wheelchairs, and other mobility aids",
        },
        {
            title: "Positioning Strategies",
            description: "Supporting comfort and function during seating, lying, or movement",
        },
        {
            title: "Environmental Safety",
            description: "Adapting spaces to reduce risk and improve access for carers and recipients",
        },
        {
            title: "Education and Practical Skills",
            description: "Hands-on training to promote confidence, independence, and safety in daily care",
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-purple-50">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold text-brand-dark-purple mb-4">
                        Key Areas Covered in Manual Handling and Carer Training <span className="text-brand-light-purple">Support</span>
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
