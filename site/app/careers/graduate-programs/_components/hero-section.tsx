"use client";

import Image from "next/image";
import GraduateProgramsHeroBanner from "@/assets/images/careers/graduate-program-hero-banner.webp";

export default function HeroSection() {


    return (
        <section className="relative w-full h-[500px] md:h-[450px] lg:h-[500px] overflow-hidden rounded-2xl md:mx-8 md:w-auto lg:w-full lg:mx-auto mt-4 md:mt-6 lg:mt-8">
            <div className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden z-0">
                {/* Mobile Image */}
                <div className="relative w-full h-full min-h-[500px] md:min-h-[450px] lg:min-h-[500px] md:hidden">
                    <Image
                        src={GraduateProgramsHeroBanner.src}
                        alt="Anaya Therapy Supporting You"
                        width={1200}
                        height={600}
                        className="absolute inset-0 w-full h-full object-cover rounded-2xl"
                        loading="eager"
                        unoptimized={true}
                    />
                </div>
                {/* Desktop Image */}
                <div className="relative w-full h-full min-h-[500px] md:min-h-[450px] lg:min-h-[500px] hidden md:block">
                    <Image
                        src={GraduateProgramsHeroBanner.src}
                        alt="Anaya Therapy Supporting You"
                        width={1200}
                        height={600}
                        className="absolute inset-0 w-full h-full object-cover rounded-2xl"
                        loading="eager"
                        unoptimized={true}
                    />
                </div>
                {/* Gradient Overlay */}
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-violet-950 via-violet-900/60 to-transparent rounded-2xl z-[1]"></div>
            </div>

            <div className="relative z-10 w-full mx-auto px-4 md:px-8 h-full flex items-center pointer-events-none">
                <div className="max-w-2xl pointer-events-auto pt-8 md:pt-2">
                    <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-lg mb-2">
                        <span className="text-sm text-white/90 font-poppins">Home</span>
                        <span className="text-sm text-white/70 font-poppins mx-2">/</span>
                        <span className="text-sm text-white/90 font-poppins">Careers</span>
                    </div>

                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-montserrat font-semibold text-white mb-4 leading-tight">
                        {new Date().getFullYear()} Graduate Programs
                    </h2>

                    <p className="font-poppins text-sm md:text-base text-white/90 mb-6 leading-relaxed">
                        As Anaya Therapy has been constantly evolving – we are now looking for the next wave of graduates to be part of our vibrant team
                    </p>

                </div>
            </div>
        </section>
    );
}

