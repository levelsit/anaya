"use client";

import Image from "next/image";
import SupportingYouBanner from "@/assets/images/landing-page/supporting-you-banner.webp";
import SupportingYouBannerMobile from "@/assets/images/landing-page/supporting-you-banner-mobile.webp";
import { Button } from "@/components/ui/button";

export default function ReadyToAccelerateYourCareerSection() {

  return (
    <section className="relative bg-transparent w-full lg:h-[500px] overflow-hidden rounded-2xl md:mx-8 md:w-auto lg:w-full lg:mx-auto  mt-4 md:mt-6 lg:mt-8 p-4">
      <div className="absolute inset-0 rounded-2xl overflow-hidden z-0">
        <Image
          src={SupportingYouBannerMobile}
          alt="Anaya Therapy Supporting You"
          className="object-cover block md:hidden"
          priority
          unoptimized={true}
          sizes="(max-width: 768px) 100vw, 0px"
        />
        <Image
          src={SupportingYouBanner}
          alt="Anaya Therapy Supporting You"
          unoptimized={true}
          className="object-cover hidden md:block"
          priority
        />
      </div>
      
      {/* Content Container */}
      <div className="relative z-10 w-full mx-auto px-4 md:px-8 h-full flex items-center pointer-events-none">
        <div className="max-w-2xl pointer-events-auto pt-8 md:pt-12">
          {/* Main Heading */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-montserrat font-semibold text-white mb-4 leading-tight">
           Ready to <span className="text-brand-yellow">Accelerate</span>
           <br /> Your Career?
           
          </h2>
          
          {/* Description */}
          <p className="font-poppins text-sm md:text-base text-white/90 mb-6 leading-relaxed">
            Join the thousands of people already experiencing the benefits of evidence-based therapy and supportive care.
          </p>
          
          {/* Call-to-Action Button */}
          <Button className="bg-brand-dark-purple text-white px-8 py-6 md:px-10 rounded-full font-montserrat font-semibold hover:bg-opacity-90 transition-all duration-300 text-sm md:text-base" variant="default">
            Refer Now
          </Button>
        </div>
      </div>
    </section>
  );
}

