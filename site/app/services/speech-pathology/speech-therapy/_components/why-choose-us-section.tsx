"use client";

import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import SpeechWhyChooseImage from "@/assets/images/services/sp/subservice-SP-speech-why-choose.webp";

export default function WhyChooseUsSection() {
    const benefits = [
        "Experienced, qualified speech pathologists",
        "Individualised therapy - no one-size-fits-all programs",
        "Evidence-based, goal-driven support",
        "Focus on confidence, independence and real-life outcomes",
        "Trusted allied health provider delivering high-quality care",
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
                    {/* Left Column - Image */}
                    <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden">
                        <Image
                            src={SpeechWhyChooseImage.src}
                            alt="Speech pathologist supporting a client"
                            fill
                            className="object-cover rounded-xl"
                            loading="lazy"
                            unoptimized={true}
                        />
                    </div>

                    {/* Right Column - Content */}
                    <div>
                        {/* Heading */}
                        <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-2">
                            <span className="text-brand-dark-purple">Why Choose Anaya Therapy for</span>{" "}
                            <span className="text-brand-light-purple">Speech Therapy</span>
                        </h2>

                        <p className="text-sm text-gray-700 font-poppins mb-4 leading-relaxed">
                            At Anaya Therapy, we deliver speech therapy that is professional, personalised and genuinely supportive.
                        </p>

                        {/* Refer Now Button */}
                        <div className="mb-4 flex justify-center md:justify-start">
                            <Link
                                href="/refer-now"
                                className="px-4 md:px-6 py-1 md:py-2 bg-brand-light-purple hover:bg-brand-dark-purple text-white font-montserrat rounded-full transition-colors text-base"
                            >
                                Refer Now
                            </Link>
                        </div>

                        {/* Benefits List */}
                        <ul className="space-y-4 md:space-y-5">
                            {benefits.map((benefit, index) => (
                                <li key={index} className="flex items-start gap-3">
                                    <Check className="w-5 h-5 md:w-6 md:h-6 text-brand-light-purple mt-0.5 flex-shrink-0" />
                                    <span className="text-sm  text-gray-700 font-poppins leading-relaxed">
                                        {benefit}
                                    </span>
                                </li>
                            ))}
                        </ul>
                        <p className="text-sm md:text-base text-gray-700 font-poppins leading-relaxed mt-4">
                            We do not just work on speech - we support meaningful communication and long-term success.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
