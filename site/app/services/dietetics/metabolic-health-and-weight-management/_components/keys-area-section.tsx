"use client";

import KeysAreaCard from "@/components/keys-area-card";

interface KeyArea {
    title: string;
    description: string;
}

export default function KeysAreaSection() {
    const keyAreas: KeyArea[] = [
        {
            title: "Insulin resistance and blood sugar regulation",
            description: "Supporting stable glucose levels and improved metabolic function.",
        },
        {
            title: "Weight management and body composition",
            description: "Sustainable approaches aligned with health goals.",
        },
        {
            title: "Hormonal and metabolic health",
            description: "Nutrition strategies supporting thyroid, reproductive, and metabolic hormones.",
        },
        {
            title: "Cardiovascular health",
            description: "Support for cholesterol, blood pressure, and heart health.",
        },
        {
            title: "Energy levels and fatigue",
            description: "Nutrition to improve energy, focus, and daily functioning.",
        },
        {
            title: "Lifestyle-integrated nutrition habits",
            description: "Building habits that fit work, family, and real life.",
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
