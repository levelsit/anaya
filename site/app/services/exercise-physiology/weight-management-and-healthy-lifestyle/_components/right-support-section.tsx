"use client";

import Image from "next/image";
import TherapySample from "@/assets/images/services/therapy-sample.webp";

export default function RightSupportSection() {
    const criteria = [
        "Struggle to lose weight despite diet and exercise efforts",
        "Have been diagnosed with lifestyle-related conditions (e.g. pre-diabetes, high blood pressure)",
        "Want structured, expert guidance to improve fitness and health habits",
        "Need support staying motivated and consistent with lifestyle change"
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-12 items-center mb-4">
                    <div>
                        <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-1 md:mb-6">
                            <span className="text-gray-700">Is This the Right Support</span>{" "}
                            <span className="text-brand-light-purple">for You?</span>
                        </h2>
                    </div>
                    <div>
                        <p className="text-sm text-brand-lighter-purple font-poppins leading-relaxed">
                            You might benefit from Weight Management & Healthy Lifestyle support if you:{" "}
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
                                        {item}
                                    </span>
                                </li>
                            ))}
                        </ul>

                        <p className="text-sm text-brand-dark-purple font-poppins leading-relaxed mt-4">
                            If any of these sound familiar, working with an Exercise Physiologist can provide the structure, guidance, and personalised support needed to create sustainable change and improve your overall health and wellbeing.
                        </p>
                    </div>

                    {/* Right Column - Image with Text */}
                    <div className="flex flex-col gap-4">
                        {/* Image */}
                        <div className="relative w-full aspect-[5/3] rounded-xl overflow-hidden">
                            <Image
                                src={TherapySample.src}
                                alt="Exercise physiologist supporting weight management and healthy lifestyle"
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
