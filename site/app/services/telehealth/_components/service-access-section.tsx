"use client";

import Image from "next/image";
import Link from "next/link";
import ILoveNDISCard from "@/components/i-love-ndis-card";
import ServiceContactUsCard from "@/components/service-contact-us-card";
import ServiceTextCard from "@/components/service-text-card";
import ServicesTelehealthEnhancingTopLeftImage from "@/assets/images/services/tl/services-telehealth-enhancing-top-left.webp";
import ServicesTelehealthEnhancingBottomRightImage from "@/assets/images/services/tl/services-telehealth-enhancing-bottom-right.webp";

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
              src={ServicesTelehealthEnhancingTopLeftImage}
              alt="Anaya Therapy Telehealth Enhancing Your Quality Of Life"
              unoptimized
              fill
              className="object-cover rounded-2xl h-full"
            />
          </div>

          {/* Middle Column - Spans 2 Rows: Single Long Violet Box */}
          <ServiceContactUsCard>
            <div className="space-y-3 md:space-y-10 font-poppins text-lg md:text-xl leading-relaxed mb-6 md:mb-8">
             <p>With our telehealth sessions, you can access our services even if you cannot attend in-person.</p>
            </div>
          </ServiceContactUsCard>

          {/* Right Column - Row 1: Top Yellow Box */}
          <ILoveNDISCard />

          {/* Left Column - Row 2: Bottom Violet Text Box */}
         <ServiceTextCard>
  We offer flexible telehealth support across OT, Speech Pathology, Behaviour Support, Psychology, Physiotherapy, and Exercise Physiology. Services are available across Australia under the{" "}
  <Link 
    href="https://www.ndis.gov.au" 
    target="_blank" 
    rel="noopener noreferrer"
    className="text-white font-semibold underline"
  >
    NDIS
  </Link>
  {" "}or privately.
</ServiceTextCard>

          {/* Right Column - Row 2: Bottom Image */}
          <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden h-full">
            <Image
              src={ServicesTelehealthEnhancingBottomRightImage}
              alt="Anaya Therapy Telehealth Enhancing Your Quality Of Life"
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
