"use client";

import ServicesSupportingYouBanner from "@/assets/images/services/services-supporting-you-banner.webp";
import { Button } from "@/components/ui/button";

const CAREERS_MAILTO = (() => {
  const subject = encodeURIComponent("Career inquiry");
  const body = encodeURIComponent(
    "Hi,\n\nI'm interested in joining the Anaya Therapy team and would like to learn more.\n\nThanks,"
  );
  return `mailto:careers@anayatherapy.com.au?subject=${subject}&body=${body}`;
})();

const title = (
  <span>
    Ready to <span className="text-brand-yellow">Accelerate</span> Your Career?
  </span>
);

const description =
  "Begin your career with the guidance, support, and practical experience needed to build confidence and grow as a clinician.";

/**
 * Graduate programs–only “supporting you” style banner (careers copy + mailto).
 * Site-wide therapy CTA lives in @/components/supporting-you-section.
 */
export default function GraduateProgramsSupportingSection() {
  const desktopButtonClass =
    "bg-brand-dark-purple mt-4 text-white px-6 py-4 rounded-full font-montserrat font-semibold hover:bg-opacity-90 transition-all duration-300 text-sm xl:text-base";
  const mobileButtonClass =
    "bg-brand-dark-purple mt-4 text-white w-full h-12 rounded-full font-montserrat font-semibold hover:bg-opacity-90 transition-all duration-300 text-sm xl:text-base";

  return (
    <section className="relative w-full overflow-visible xl:overflow-visible rounded-2xl xl:mx-8 xl:w-auto 2xl:w-full 2xl:mx-auto mt-4 xl:mt-6 2xl:mt-8">
      <div
        className="absolute inset-0 w-full h-full rounded-2xl"
        style={{
          backgroundColor: "#5F7552",
        }}
      />

      <div className="hidden xl:flex relative z-10 w-full h-full flex flex-col xl:flex-row items-start xl:items-center justify-between ">
        <div className="flex flex-col items-start justify-center flex-1 px-4 xl:px-8 py-10 gap-2">
          <h2 className="text-2xl xl:text-3xl 2xl:text-4xl font-montserrat font-semibold text-white mb-3 text-left">
            {title}
          </h2>
          <p className="text-xs xl:text-sm 2xl:text-lg text-white/90 text-left max-w-3xl leading-relaxed font-poppins">
            {description}
          </p>
          <Button asChild className={desktopButtonClass} variant="default">
            <a href={CAREERS_MAILTO}>Join our team</a>
          </Button>
        </div>

        <div className="relative flex-shrink-0 z-20" style={{ marginTop: "-3rem" }}>
          <img
            src={ServicesSupportingYouBanner.src}
            alt="Anaya Therapy team supporting each other"
            className="object-contain w-full h-100"
          />
        </div>
      </div>

      <div className="flex xl:hidden relative z-10 w-full h-full flex-col items-center justify-between ">
        <div className="flex flex-col w-full px-4 pt-8 gap-8">
          <h2 className="text-4xl font-montserrat font-semibold text-white mb-3 ">{title}</h2>
          <p className="text-lg text-white/90 max-w-3xl font-poppins leading-relaxed">{description}</p>
          <Button asChild className={mobileButtonClass} variant="default">
            <a href={CAREERS_MAILTO}>Join our team</a>
          </Button>
        </div>

        <div className="w-full flex justify-center">
          <img
            src={ServicesSupportingYouBanner.src}
            alt="Anaya Therapy team supporting each other"
            className="object-contain h-96"
          />
        </div>
      </div>
    </section>
  );
}
