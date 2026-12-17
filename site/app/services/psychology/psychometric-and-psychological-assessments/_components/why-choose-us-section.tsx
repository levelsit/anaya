"use client";

import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import ClinicSample from "@/assets/images/services/clinic-sample.webp";

export default function WhyChooseUsSection() {
    const benefits = [
        "Evidence-Based Assessment Practices — We use standardised, clinically validated tools aligned with best-practice guidelines to ensure accuracy and reliability.",
        "Clear, Practical Reporting — Our reports translate assessment results into plain language with actionable recommendations.",
        "NDIS and Education-Ready Documentation — Reports are structured to meet the requirements of NDIS, schools, and other funding or support pathways.",
        "Individualised, Goal-Focused Insights — Assessments are tailored to the individual, focusing on functional impact and real-world application.",
        "Collaborative and Ethical Approach — We value input from clients, families, and support networks, delivering assessments with care, transparency, and professionalism."
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
                    {/* Left Column - Image */}
                    <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden">
                        <Image
                            src={ClinicSample.src}
                            alt="Consultation session with therapist and client"
                            fill
                            className="object-cover rounded-xl"
                            loading="lazy"
                            unoptimized={true}
                        />
                    </div>

                    {/* Right Column - Content */}
                    <div>
                        {/* Heading */}
                        <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-2 text-brand-dark-purple">
                            Why Choose Anaya Therapy for{" "}
                            <span className="text-brand-light-purple">Psychometric and Psychological Assessments</span>
                        </h2>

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
                    </div>
                </div>
            </div>
        </section>
    );
}
