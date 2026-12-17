"use client";

import KeysAreaCard from "@/components/keys-area-card";

interface KeyArea {
    title: string;
    description: string;
}

export default function KeysAreaSection() {
    const keyAreas: KeyArea[] = [
        {
            title: "Strength and Conditioning",
            description: "Building physical capacity to support activity demands and performance.",
        },
        {
            title: "Cardiovascular Fitness and Endurance",
            description: "Improving stamina and aerobic capacity for sustained participation.",
        },
        {
            title: "Movement Quality and Biomechanics",
            description: "Enhancing efficiency, control, and safety during physical activity.",
        },
        {
            title: "Injury Prevention and Recovery",
            description: "Reducing risk and supporting safe return to activity following injury.",
        },
        {
            title: "Sport Specific Skill Support",
            description: "Addressing movement patterns relevant to individual sports or activities.",
        },
        {
            title: "Functional Physical Participation",
            description: "Supporting confidence and independence in physical activity and sport settings.",
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-purple-50">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold text-brand-dark-purple mb-4">
                        Key Areas Covered in Physical Activity, Sport and Exercise <span className="text-brand-light-purple">Support</span>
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
