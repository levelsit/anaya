"use client";

import Image from "next/image";
import TherapySample from "@/assets/images/services/therapy-sample.webp";

export default function RightSupportSection() {
    const criteria = [
        "Have been diagnosed with type 2 diabetes, hypertension, or heart disease",
        "Struggle with elevated cholesterol or metabolic syndrome",
        "Want structured, professional support to improve fitness and health markers",
        "Need guidance to integrate exercise safely with existing conditions"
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
                            You may benefit from Cardiometabolic Health & Medical Conditions support if you:{" "}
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
                            Our support focuses on improving cardiometabolic markers, enhancing physical function, and empowering you to lead a healthier, more active life. If cardiometabolic risks are affecting your health, exercise physiology provides safe, effective, and personalised support to help you improve quality of life and health outcomes.
                        </p>
                    </div>

                    {/* Right Column - Image with Text */}
                    <div className="flex flex-col gap-4">
                        {/* Image */}
                        <div className="relative w-full aspect-[5/3] rounded-xl overflow-hidden">
                            <Image
                                src={TherapySample.src}
                                alt="Exercise physiologist supporting cardiometabolic health and medical conditions"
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
