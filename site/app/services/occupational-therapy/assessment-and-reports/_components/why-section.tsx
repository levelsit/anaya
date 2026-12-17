import Image from "next/image";
import AssessmentPurposeDrivenImage from "@/assets/images/services/ot/subservice-ot-assessment-purpose-driven.webp";

export default function WhySection() {
    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Main Heading */}
                <div className="mb-6 text-center text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-2">
                        <span className="text-brand-dark-purple">Purpose-Driven Occupational</span>
                        <br />
                        <span className="text-brand-light-purple">Therapy Assessments</span>
                    </h2>

                </div>

                {/* Introductory Paragraph */}
                <p className="text-base md:text-lg text-gray-700 font-poppins mb-8 md:mb-12 leading-relaxed">
                    Occupational therapy assessments provide a detailed understanding of how a person functions in everyday life. They are used to identify strengths and support needs, guide intervention planning, inform funding decisions, and support communication with families, providers, schools, workplaces, and funding bodies.
                </p>

                {/* Two Column Layout */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 items-center">
                    {/* Left Column - Image with Yellow Backdrop */}
                    <div className="relative w-full aspect-[4/3] md:col-span-1 rounded-xl overflow-hidden">
                        <Image
                            src={AssessmentPurposeDrivenImage.src}
                            alt="Purpose-driven occupational therapy assessments for everyday function"
                            fill
                            className="object-cover rounded-xl"
                            loading="lazy"
                            unoptimized={true}
                        />
                    </div>

                    {/* Right Column - Text Content */}
                    <div className="space-y-4 md:space-y-6 md:col-span-2">
                        <p className="text-base md:text-lg text-gray-700 font-poppins leading-relaxed">
                            At Anaya Therapy, our assessments are practical, evidence-based, and tailored to the purpose of the report — whether for NDIS planning, functional capacity documentation, equipment recommendations, or broader support planning.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}