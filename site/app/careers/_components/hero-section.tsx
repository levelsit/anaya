"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import CareersHeroBanner from "@/assets/images/careers/careers-hero-banner.webp";
import CareersHeroBannerMobile from "@/assets/images/careers/careers-hero-banner-mobile.webp";
import { useRouter } from "next/navigation";

export default function HeroSection() {
    const router = useRouter();

    const handleExploreGraduatePrograms = () => {
        router.push("/careers/graduate-programs");
    }

    return (
        <section className="relative w-full h-[500px] xl:h-[450px] 2xl:h-[500px] overflow-hidden rounded-2xl xl:mx-8 xl:w-auto 2xl:w-full 2xl:mx-auto mt-4 xl:mt-6 2xl:mt-8">
            <div className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden z-0">
                {/* Mobile Image */}
                <div className="relative w-full h-full min-h-[500px] xl:min-h-[450px] 2xl:min-h-[500px] xl:hidden">
                    <Image
                        src={CareersHeroBannerMobile.src}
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
                        src={CareersHeroBanner.src}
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

            <div className="relative z-10 w-full mx-auto px-4 xl:px-8 h-full flex items-center pointer-events-none">
                <div className="max-w-2xl pointer-events-auto pt-8 xl:pt-2">
                    <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-lg mb-2">
                        <span className="text-sm text-white/90 font-poppins">Home</span>
                        <span className="text-sm text-white/70 font-poppins mx-2">/</span>
                        <span className="text-sm text-white/90 font-poppins">Careers</span>
                    </div>

                    <h1 className="text-3xl xl:text-4xl 2xl:text-5xl font-montserrat font-semibold text-white mb-4 leading-tight">
                        Accelerate Your <span className="text-brand-yellow">Career</span>
                        <br />
                         With Us
                    </h1>

                    <p className="font-poppins text-sm xl:text-base text-white/90 mb-6 leading-relaxed">
                        Join a team of allied health professionals who are passionate about helping you reach your goals.
                    </p>
                    <Button onClick={handleExploreGraduatePrograms} className="bg-white hover:bg-white/90 rounded-full py-6 text-brand-light-purple hover:text-brand-light-purple/90 font-poppins font-medium">
                        Explore Graduate Programs
                    </Button>
                </div>
            </div>
        </section>
    );
}

