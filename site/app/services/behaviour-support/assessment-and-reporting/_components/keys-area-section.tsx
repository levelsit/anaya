"use client";

import KeysAreaCard from "@/components/keys-area-card";

interface KeyArea {
    title: string;
    description: string;
}

export default function KeysAreaSection() {
    const keyAreas: KeyArea[] = [
        {
            title: "Behaviour Support Assessment Reports",
            description: "Clear documentation of assessment findings, analysis, and recommendations.",
        },
        {
            title: "Functional Behaviour Assessment Reports",
            description: "Detailed reports outlining behaviour function and evidence-based strategies.",
        },
        {
            title: "NDIS-Compliant Behaviour Reports",
            description: "Reports aligned with NDIS Quality and Safeguards Commission requirements.",
        },
        {
            title: "Behaviour Support Plan Reports",
            description: "Structured plans that guide proactive and reactive behaviour support strategies.",
        },
        {
            title: "Restrictive Practice Documentation (Where Required)",
            description: "Ethical, compliant reporting with clear reduction strategies.",
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-purple-50">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold text-brand-dark-purple mb-4">
                        Reports <span className="text-brand-light-purple">We Prepare</span>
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
