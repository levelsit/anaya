"use client";

import KeysAreaCard from "@/components/keys-area-card";

interface KeyArea {
    title: string;
    description: string;
}

export default function KeysAreaSection() {
    const keyAreas: KeyArea[] = [
        {
            title: "Comprehensive, person-centred assessment",
            description: "Thorough evaluation that considers your whole situation, goals, and individual needs to ensure accurate and meaningful assessment outcomes.",
        },
        {
            title: "Clear explanation of findings and next steps",
            description: "Transparent communication of assessment results with practical guidance on what the findings mean and recommended next steps.",
        },
        {
            title: "Evidence-based recommendations",
            description: "Recommendations grounded in current research, clinical best practice, and proven exercise physiology interventions.",
        },
        {
            title: "Collaborative goal setting",
            description: "Working together with you, your family, and care team to establish meaningful, achievable goals that align with your priorities.",
        },
        {
            title: "Reports aligned with clinical, funding, or referral requirements",
            description: "Professional documentation that meets specific requirements for NDIS, insurance, medical referrals, or workplace needs.",
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-purple-50">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold text-brand-dark-purple mb-4">
                        What can you  <span className="text-brand-light-purple">Expect from an Anaya Therapy Assessment</span>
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
