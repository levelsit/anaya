"use client";

import KeysAreaCard from "@/components/keys-area-card";

interface KeyArea {
    title: string;
    description: string;
}

export default function KeysAreaSection() {
    const assessments: KeyArea[] = [
        {
            title: "Comprehensive Functional Assessments",
            description: "Evaluating strength, balance, coordination, posture, and mobility to guide therapy plans",
        },
        {
            title: "Mobility and Gait Assessments",
            description: "Analysing walking patterns, transfers, and wheelchair use for safe and effective movement",
        },
        {
            title: "Posture and Positioning Assessments",
            description: "Assessing alignment, seating, and positioning to improve comfort, function, and safety",
        },
        {
            title: "Falls Risk Assessments",
            description: "Identifying factors that increase risk of falls and recommending prevention strategies",
        },
        {
            title: "Sports and Physical Activity Assessments",
            description: "Measuring movement capacity, performance, and injury risk to support participation in sport or exercise",
        },
        {
            title: "Manual Handling and Carer Training Assessments",
            description: "Evaluating safe lifting, transferring, and handling requirements for carers and support teams",
        }
    ];

    const reports: KeyArea[] = [
        {
            title: "Individualised Physiotherapy Reports",
            description: "Clear documentation of assessment findings, functional observations, and recommended interventions",
        },
        {
            title: "Equipment Recommendations",
            description: "Guidance on wheelchairs, adaptive seating, mobility aids, or exercise equipment",
        },
        {
            title: "Therapy Plans",
            description: "Specific strategies and exercises addressing identified functional goals",
        },
        {
            title: "NDIS-Compliant Documentation",
            description: "Reports aligned with NDIS Quality and Safeguards Commission requirements",
        },
        {
            title: "Progress and Review Reports",
            description: "Structured updates to track improvement and guide ongoing care",
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-purple-50">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Physiotherapy Assessments Section */}
                <div className="mb-12 md:mb-16">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold text-brand-dark-purple mb-8">
                        Physiotherapy Assessments <span className="text-brand-light-purple">We Provide</span>
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                        {assessments.map((area, index) => (
                            <KeysAreaCard
                                key={index}
                                title={area.title}
                                description={area.description}
                            />
                        ))}
                    </div>
                </div>

                {/* Reports Section */}
                <div>
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold text-brand-dark-purple mb-8">
                        Reports <span className="text-brand-light-purple">We Prepare</span>
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                        {reports.map((area, index) => (
                            <KeysAreaCard
                                key={index}
                                title={area.title}
                                description={area.description}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
