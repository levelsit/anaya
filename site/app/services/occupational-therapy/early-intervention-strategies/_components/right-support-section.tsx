"use client";

import Image from "next/image";
import EisRightSupportImage from "@/assets/images/services/ot/subservice-ot-eis-is-this-the-right-support.webp";

export default function RightSupportSection() {
    const criteria = [
        "Be starting school soon and you'd like them to feel more confident, ready and independent.",
        "Be showing delays or concerns in communication, motor skills, self-help or social interaction",
        "Struggle with transitions, changes in routine or group participation",
        "Have a diagnosis or are under assessment for conditions impacting development (e.g, speech delay, sensory processing, etc) and benefit from targeted support."
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-12 items-center mb-4">
                    <div>
                        <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-1 md:mb-6">
                            <span className="text-gray-700">Is This the Right Support</span>{" "}
                            <span className="text-brand-light-purple">for Your Child?</span>
                        </h2>
                    </div>
                    <div>
                        <p className="text-sm text-brand-lighter-purple font-poppins leading-relaxed">
                            Our Early Intervention & School Readiness service is ideal for children aged approximately 3-6 years who may:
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
                    </div>

                    {/* Right Column - Image with Text */}
                    <div className="flex flex-col gap-4">               
                        {/* Image */}
                        <div className="relative w-full aspect-[5/3] rounded-xl overflow-hidden">
                            <Image
                                src={EisRightSupportImage.src}
                                alt="Therapist working with child in educational activity"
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
