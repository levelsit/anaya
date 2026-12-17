"use client";

import OurTeamIsReadyBanner from "@/assets/images/services/services-our-team-is-ready-banner.webp";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function OurTeamIsReadySection() {
  const router = useRouter();

  return (
    <section className="relative w-full overflow-visible xl:overflow-visible rounded-2xl xl:mx-8 xl:w-auto 2xl:w-full 2xl:mx-auto mt-4 xl:mt-6 2xl:mt-8">
      {/* Vibrant Purple Base Background */}
      <div className="absolute inset-0 w-full h-full rounded-2xl bg-gradient-to-r from-[#1F2D22] via-[#263628] to-[#4E6243]" />

      {/* desktop Content Container */}
      <div className="hidden xl:flex relative z-10 w-full h-full flex flex-col xl:flex-row items-start xl:items-center justify-between ">
        {/* Left Side - Text Content */}
        <div className="flex flex-col items-start justify-center flex-1 px-4 xl:px-8 py-10 gap-2">
          {/* Main Heading */}
          <h2 className="text-xl xl:text-2xl 2xl:text-3xl font-montserrat font-medium text-white mb-3 text-left">
            Our team is ready to support you on your {" "} <br />
            <span className="text-brand-yellow">growth journey.</span> Not sure where to start?
          </h2>

          {/* Description */}

          <Button onClick={() => router.push('/contact-us')} className="bg-brand-light-purple mt-4 text-white px-6 py-6 rounded-full font-montserrat font-semibold hover:bg-opacity-90 transition-all duration-300 text-sm xl:text-base" variant="default">
            Enquire Now
          </Button>
        </div>

        {/* Right Side - Image with overlapping head */}
        <div className="relative flex-shrink-0 z-20" style={{ marginTop: '-3rem' }}>
          <img
            src={OurTeamIsReadyBanner.src}
            alt="Anaya Therapy Logo"
            className="object-contain w-full h-100"
          />
        </div>
      </div>

      {/* mobile Content Container */}
      <div className="flex xl:hidden relative z-10 w-full h-full flex-col items-center justify-between ">
        <div className="flex flex-col w-full px-4 pt-8 gap-8">
          <h1 className="text-2xl font-montserrat font-semibold text-white mb-3 ">
            Our team is ready to support you on your {" "}
            <span className="text-brand-yellow">growth journey.</span> Not sure where to start?
          </h1>

          <Button onClick={() => router.push('/contact-us')} className="bg-brand-light-purple mt-4 text-white w-full h-12 rounded-full font-montserrat font-semibold hover:bg-opacity-90 transition-all duration-300 text-sm xl:text-base" variant="default">
            Enquire Now
          </Button>
        </div>

        {/* Bottom - Image */}
        <div className="w-full flex justify-center">
          <img
            src={OurTeamIsReadyBanner.src}
            alt="Anaya Therapy Logo"
            className="object-contain h-96"
          />
        </div>
      </div>

    </section>
  );
}

