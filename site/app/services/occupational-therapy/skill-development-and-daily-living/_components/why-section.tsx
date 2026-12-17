import Image from "next/image";
import SkillWhyMattersImage from "@/assets/images/services/ot/subservice-ot-skill-development-why-school.webp";

export default function WhySection() {
    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Main Heading */}
                <div className="mb-6 text-center text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-2">
                        <span className="text-brand-dark-purple">Why School Development &</span>
                        <br  />
                        <span className="text-brand-light-purple">Daily Living Support Matters</span>
                    </h2>
                </div>

                {/* Introductory Paragraph */}
                <p className="text-base md:text-lg text-gray-700 font-poppins mb-8 md:mb-12 leading-relaxed">
                Daily living skills are the foundation of independence and participation at every stage of life. These skills enable individuals to care for themselves, manage routines, engage in meaningful activities, and participate fully at home, work, education, and in the community. 
                </p>


                {/* Two Column Layout */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 items-center">
                    {/* Left Column - Image with Yellow Backdrop */}
                    <div className="relative w-full aspect-[4/3] md:col-span-1 rounded-xl overflow-hidden">
                        <Image
                            src={SkillWhyMattersImage.src}
                            alt="Daily living and skill development in home, education, and community settings"
                            fill
                            className="object-cover rounded-xl"
                            loading="lazy"
                            unoptimized={true}
                        />
                    </div>

                    {/* Right Column - Text Content */}
                    <div className="space-y-4 md:space-y-6 md:col-span-2">
                        <p className="text-base md:text-lg text-gray-700 font-poppins leading-relaxed">
                        When daily living or functional skills are impacted — whether due to developmental differences, injury, illness, disability, or life transitions — targeted occupational therapy support can make a meaningful difference. Skill development interventions focus on building practical abilities, improving confidence, and reducing barriers so clients can live more independently and engage in the activities that matter to them. 
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}