"use client";

import Image from "next/image";
import ServicesHeroBanner from "@/assets/images/services/services-hero-banner.webp";
import ServicesHeroBannerMobile from "@/assets/images/services/services-hero-banner-mobile.webp";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function HeroSection() {
  const router = useRouter();

  const onClickReferNow = () => {
    const mode = process.env.NEXT_PUBLIC_REFER_MODE;
    const url = process.env.NEXT_PUBLIC_REFER_URL;

    if (mode === "redirect" && url) {
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }
    router.push("/refer-now");
  };
  return (
    <section className="relative w-full h-[500px] xl:h-[450px] 2xl:h-[500px] overflow-hidden rounded-2xl xl:mx-8 xl:w-auto 2xl:w-full 2xl:mx-auto mt-4 xl:mt-6 2xl:mt-8">
      <div className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden z-0">
        {/* Mobile Image */}
        <div className="relative w-full h-full min-h-[500px] xl:min-h-[450px] 2xl:min-h-[500px] xl:hidden">
          <Image
            src={ServicesHeroBannerMobile}
            alt="Anaya Therapy Supporting You"
            fill
            className="object-cover rounded-2xl"
            priority
            sizes="100vw"
            unoptimized={true}
          />
        </div>
        {/* Desktop Image */}
        <div className="relative w-full h-full min-h-[500px] xl:min-h-[450px] 2xl:min-h-[500px] hidden xl:block">
          <Image
            src={ServicesHeroBanner}
            alt="Anaya Therapy Supporting You"
            fill
            className="object-cover rounded-2xl"
            priority
            sizes="100vw"
            unoptimized={true}
          />
        </div>
      </div>
      
      {/* Content Container */}
      <div className="relative z-10 w-full mx-auto px-4 xl:px-8 h-full flex items-center pointer-events-none">
        <div className="max-w-2xl pointer-events-auto pt-8 xl:pt-12">
          {/* Breadcrumb Badge */}
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-lg mb-6">
            <span className="text-sm text-white/90 font-poppins">Home</span>
            <span className="text-sm text-white/70 font-poppins mx-2">/</span>
            <span className="text-sm text-white/90 font-poppins">Services</span>
          </div>
          
          {/* Main Heading */}
          <h1 className="text-3xl xl:text-4xl 2xl:text-5xl font-montserrat font-semibold text-white mb-4 leading-tight">
            <span className="text-brand-yellow">Us &amp; You</span>
            <br />
            Allied Health Services To
            <br />
            Support Your Growth
          </h1>
          
          {/* Description */}
          <p className="font-poppins text-sm xl:text-base text-white/90 mb-6 leading-relaxed">
            Join the thousands of people already experiencing the benefits of evidence-based therapy and supportive care.
          </p>
          
          {/* Call-to-Action Button */}
          <Button onClick={onClickReferNow} className="bg-brand-dark-purple text-white px-8 py-6 xl:px-10 rounded-full font-montserrat font-semibold hover:bg-opacity-90 transition-all duration-300 text-sm xl:text-base" variant="default">
            Refer Now
          </Button>
        </div>
      </div>
    </section>
  );
}

