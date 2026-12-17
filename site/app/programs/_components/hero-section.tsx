"use client";

import Image from "next/image";
import ProgramsHeroBanner from "@/assets/images/programs/programs-hero-banner.webp";

export default function HeroSection() {
    return (
        <div className="w-full px-4 md:px-5 lg:px-[20px] mt-4 xl:mt-6 2xl:mt-8">
            <section className="relative w-full h-[500px] xl:h-[450px] 2xl:h-[500px] overflow-hidden rounded-2xl">

                {/* Background */}
                <div className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden z-0">

                    {/* Mobile Image */}
                    <div className="relative w-full h-full min-h-[500px] xl:min-h-[450px] 2xl:min-h-[500px] xl:hidden">
                        <Image
                            src={ProgramsHeroBanner.src}
                            alt="Anaya Therapy Supporting You"
                            width={1200}
                            height={600}
                            className="absolute inset-0 w-full h-full object-cover rounded-2xl"
                            loading="eager"
                            unoptimized={true}
                        />
                    </div>

                    {/* Desktop Image */}
                    <div className="relative w-full h-full min-h-[500px] xl:min-h-[450px] 2xl:min-h-[500px] hidden xl:block">
                        <Image
                            src={ProgramsHeroBanner.src}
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

                {/* Content */}
                <div className="relative z-10 w-full mx-auto px-4 xl:px-8 h-full flex items-center pointer-events-none">
                    <div className="max-w-2xl pointer-events-auto pt-8 xl:pt-2">

                        {/* Breadcrumb */}
                        <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-lg mb-2">
                            <span className="text-sm text-white/90 font-poppins">
                                Home
                            </span>

                            <span className="text-sm text-white/70 font-poppins mx-2">
                                /
                            </span>

                            <span className="text-sm text-white/90 font-poppins">
                                Programs
                            </span>
                        </div>

                        {/* Title */}
                        <h1 className="text-3xl xl:text-4xl 2xl:text-5xl font-montserrat font-semibold text-white mb-4 leading-tight">
                            Our Programs
                        </h1>

                        {/* Description */}
                        <p className="font-poppins text-sm xl:text-base text-white/90 mb-6 leading-relaxed">
                            Fun, inclusive, and growth-focused programs designed
                            to help every child learn, play, and shine.
                        </p>

                    </div>
                </div>

            </section>
        </div>
    );
}
