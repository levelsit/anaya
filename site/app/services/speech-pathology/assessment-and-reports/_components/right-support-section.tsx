"use client";

import Image from "next/image";
import AssessmentsWhatYouCanImage from "@/assets/images/services/sp/subservice-SP-assessments-what-you-can.webp";

export default function RightSupportSection() {
    const criteria = [
        {
            title: "Purpose-Driven Assessments",
            description: "We tailor assessments to your goals - not generic testing.",
        },
        {
            title: "Evidence-Based Tools",
            description: "We use validated, best-practice assessment methods.",
        },
        {
            title: "Clear Communication",
            description: "Results are explained in plain language, with time for questions.",
        },
        {
            title: "Actionable Recommendations",
            description: "Practical next steps that guide therapy, supports or planning.",
        },
        {
            title: "Respectful, Person-Centred Care",
            description: "We work collaboratively with individuals, families and support teams.",
        },
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-12 items-center mb-4">
                    <div>
                        <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-1 md:mb-6">
                            <span className="text-gray-700">What You Can Expect From an </span>{" "}
                            <span className="text-brand-light-purple">Anaya Therapy Assessment</span>
                        </h2>
                    </div>
                    <div>
                        <p className="text-sm text-brand-lighter-purple font-poppins leading-relaxed">
                            When you choose Anaya Therapy, you can expect a transparent, supportive and thorough assessment process.
                        </p>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
                    {/* Left Column - Text Content */}
                    <div>
                        {/* Bullet Points */}
                        <ul className="space-y-3 md:space-y-4">
                            {criteria.map((item, index) => (
                                <li key={index} className="flex items-start gap-3 border-b border-gray-200 pb-3">
                                    <span className="text-brand-light-purple font-semibold  flex-shrink-0">•</span>
                                    <span className="text-sm md:text-base text-gray-700 font-poppins leading-relaxed">
                                        <span className="font-semibold">{item.title}</span> {item.description}
                                    </span>
                                </li>
                            ))}
                        </ul>

                        <p className="text-sm md:text-base text-gray-700 font-poppins leading-relaxed mt-4">
                            Our aim is to ensure assessments and reports are meaningful, useful and easy to understand.
                        </p>
                    </div>

                    {/* Right Column - Image */}
                    <div className="flex flex-col gap-4">
                        {/* Image */}
                        <div className="relative w-full aspect-[5/3] rounded-xl overflow-hidden">
                            <Image
                                src={AssessmentsWhatYouCanImage.src}
                                alt="What you can expect from an Anaya Therapy speech pathology assessment"
                                fill
                                className="object-cover rounded-xl"
                                loading="lazy"
                                unoptimized={true}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
