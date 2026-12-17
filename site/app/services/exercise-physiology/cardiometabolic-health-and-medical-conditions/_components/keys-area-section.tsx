"use client";

import KeysAreaCard from "@/components/keys-area-card";

interface KeyArea {
    title: string;
    description: string;
}

export default function KeysAreaSection() {
    const keyAreas: KeyArea[] = [
        {
            title: "Type 2 Diabetes Management",
            description: "Improve blood glucose regulation through structured movement.",
        },
        {
            title: "High Blood Pressure (Hypertension)",
            description: "Support cardiovascular health and reduce cardiac risk.",
        },
        {
            title: "Cholesterol & Lipid Optimization",
            description: "Contribute to healthy lipid profiles with targeted exercise.",
        },
        {
            title: "Heart Disease Rehabilitation",
            description: "Safe, graded activity to support cardiac recovery and function.",
        },
        {
            title: "Weight & Metabolic Health",
            description: "Support metabolic balance and long-term weight management.",
        },
        {
            title: "Mobility & Functional Capacity",
            description: "Improve physical ability and independence in daily life.",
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
