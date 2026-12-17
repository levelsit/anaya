import Image from "next/image";
import SkillDevWhyMattersImage from "@/assets/images/services/ot/subservice-ot-skill-dev-why-skill-dev.webp";

export default function WhySection() {
    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Main Heading */}
                <div className="mb-6 text-center text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-2">
                        <span className="text-brand-dark-purple">Why </span>
                        <br />
                        <span className="text-brand-light-purple">Skill Development Programs Matter?</span>
                    </h2>
                </div>

                {/* Introductory Paragraph */}
                <p className="text-base md:text-lg text-gray-700 font-poppins mb-8 md:mb-12 leading-relaxed">
                    Skill development programs provide structured, goal-focused support to help individuals develop practical skills that support independence, participation, and wellbeing. Delivered by occupational therapists, these programs focus on building real-world skills through guided practice, repetition, and application in meaningful contexts.
                </p>

                {/* Two Column Layout */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 items-center">
                    {/* Left Column - Image with Yellow Backdrop */}
                    <div className="relative w-full aspect-[4/3] md:col-span-1 rounded-xl overflow-hidden">
                        <Image
                            src={SkillDevWhyMattersImage.src}
                            alt="Why structured skill development programs matter for independence and participation"
                            fill
                            className="object-cover rounded-xl"
                            loading="lazy"
                            unoptimized={true}
                        />
                    </div>

                    {/* Right Column - Text Content */}
                    <div className="space-y-4 md:space-y-6 md:col-span-2">
                        <p className="text-base md:text-lg text-gray-700 font-poppins leading-relaxed">
                            Skill development programs are suitable for individuals who benefit from targeted, structured support to develop specific skills — whether related to daily living, organisation, regulation, social participation, or community engagement.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}