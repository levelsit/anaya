"use client";

import KeysAreaCard from "@/components/keys-area-card";

interface ReportType {
    title: string;
    description: string;
}

export default function RightSupportSection() {
    const reportTypes: ReportType[] = [
        {
            title: "Comprehensive Psychological Reports",
            description: "Clear interpretation of results with practical recommendations.",
        },
        {
            title: "NDIS-Ready Assessment Reports",
            description: "Evidence-aligned reports to support funding and planning decisions.",
        },
        {
            title: "School and Education Reports",
            description: "Written to inform learning support and adjustments.",
        },
        {
            title: "Progress and Review Reports",
            description: "Track change over time and inform future planning.",
        },
        {
            title: "Functional Impact Summaries",
            description: "Clearly outline how assessed needs affect daily life.",
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold text-brand-dark-purple mb-4">
                        Reports We <span className="text-brand-light-purple">Prepare</span>
                    </h2>
                </div>

                {/* 2x3 Grid of Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    {reportTypes.map((report, index) => (
                        <KeysAreaCard
                            key={index}
                            title={report.title}
                            description={report.description}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
