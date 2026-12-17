"use client";

import Image from "next/image";
import Link from "next/link";
import ILoveNDISCard from "@/components/i-love-ndis-card";
import ServiceContactUsCard from "@/components/service-contact-us-card";
import ServiceTextCard from "@/components/service-text-card";
import SpeechPathologyBottomRight from "@/assets/images/services/sp/services-speech-enhancing-bottom-right.webp";
import SpeechPathologyTopLeft from "@/assets/images/services/sp/services-speech-enhancing-top-left.webp";

export default function ServiceAccessSection() {
  return (
    <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
      <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold text-gray-800 mb-2">
            Enhancing Your{" "}
            <span className="text-primary-500">Quality Of Life</span>
            <span className="text-gray-800">– All Ages, All Abilities</span>
          </h2>
        </div>

        {/* Three Column Layout - Following Wireframe */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 md:auto-rows-fr">
          {/* Left Column - Row 1: Top Image */}
          <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-black h-full">
            <Image
              src={SpeechPathologyTopLeft}
              alt="Occupational Therapy Session"
              unoptimized
              fill
              className="object-cover rounded-2xl h-full"
            />
          </div>

          {/* Middle Column - Spans 2 Rows: Single Long Violet Box */}
          <ServiceContactUsCard>
            <ul className="space-y-3 md:space-y-10 font-poppins text-lg md:text-xl leading-relaxed mb-6 md:mb-8">
              <li className="flex items-start">
                <span className="mr-3 mt-2">•</span>
                <span>
                  Access our services in the way that works best for you.
                </span>
              </li>
              <li className="flex items-start mt-2">
                <span className="mr-3 mt-2">•</span>
                <span>
                  Our local Speech Pathologists can visit you at home, school or
                  in the community.
                </span>
              </li>
              <li className="flex items-start mt-2">
                <span className="mr-3 mt-2">•</span>
                <span>
                  For in-person support, you can visit us at our clinic.
                </span>
              </li>
            </ul>
          </ServiceContactUsCard>

          {/* Right Column - Row 1: Top Yellow Box */}
          <ILoveNDISCard />

          {/* Left Column - Row 2: Bottom Violet Text Box */}
          <ServiceTextCard>
            Our passionate team of{" "}
            <Link 
              href="https://www.ahpra.gov.au/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white font-semibold underline"
            >
              Ahpra
            </Link>{" "}
            and{" "} 
            <Link 
              href="https://www.speechpathologyaustralia.org.au/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white font-semibold underline"
            >
              SPA
            </Link>{" "}
            registered Speech Pathologists across Australia work with people of all ages and
            abilities. We provide speech pathology for children, teens and adults,
            supporting skills for daily living, learning, work and leisure.
          </ServiceTextCard>

          {/* Right Column - Row 2: Bottom Image */}
          <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden h-full">
            <Image
              src={SpeechPathologyBottomRight}
              alt="Occupational Therapy Consultation"
              unoptimized
              fill
              className="object-cover rounded-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
