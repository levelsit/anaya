import Image from "next/image";
import GrossMotorWhyMattersImage from "@/assets/images/services/ot/subservice-ot-gross-motor-why-gross-motor.webp";

export default function WhySection() {
    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Main Heading */}
                <div className="mb-6 text-center text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-2">
                        <span className="text-brand-dark-purple">Why Gross Motor &</span>
                        <br  />
                        <span className="text-brand-light-purple">Fine Motor Skills Matter </span>
                    </h2>
                </div>

                {/* Introductory Paragraph */}
                <p className="text-base md:text-lg text-gray-700 font-poppins mb-8 md:mb-12 leading-relaxed">
                Gross and fine motor skills are essential for completing everyday tasks, participating in work and education, and engaging in meaningful activities across the lifespan. Gross motor skills support whole-body movement, balance, posture, and coordination, while fine motor skills enable precise hand and finger movements required for daily tasks. 
                </p>

                {/* Two Column Layout */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 items-center">
                    {/* Left Column - Image with Yellow Backdrop */}
                    <div className="relative w-full aspect-[4/3] md:col-span-1 rounded-xl overflow-hidden">
                        <Image
                            src={GrossMotorWhyMattersImage.src}
                            alt="Gross and fine motor skills for everyday movement and participation"
                            fill
                            className="object-cover rounded-xl"
                            loading="lazy"
                            unoptimized={true}
                        />
                    </div>

                    {/* Right Column - Text Content */}
                    <div className="space-y-4 md:space-y-6 md:col-span-2">
                        <p className="text-base md:text-lg text-gray-700 font-poppins leading-relaxed">
                         When motor skills are impacted — due to developmental differences, injury, neurological conditions, disability, or changes across life stages — individuals may experience challenges with independence, confidence, and participation. Occupational therapy supports the development, refinement, and adaptation of motor skills to improve function and engagement in everyday life. 
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}