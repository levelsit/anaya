"use client";

import ImageWithBackdrop from "@/components/image-back-drop";
import ServicesTelehealthWeKnowImage from "@/assets/images/services/tl/services-telehealth-we-know.webp";

export default function WhyChooseUsSection() {
  return (
    <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
      <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        {/* Two Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 items-center">
          {/* Left Column - Image with Yellow Backdrop */}
          <div className="relative w-full aspect-[4/3] md:col-span-1">
            <ImageWithBackdrop
              imageUrl={ServicesTelehealthWeKnowImage.src}
              backdropColor="#E6C27A"
              className="w-full h-full"
              offset={14}
              alt="Telehealth consultation session"
            />
          </div>

          {/* Right Column - Text Content */}
          <div className="space-y-4 md:space-y-6 md:col-span-2">
            <p className="text-lg md:text-xl text-gray-700 font-poppins font-medium leading-relaxed">
              We know that{" "}
              <span className="text-primary-500 font-semibold">
                accessing health services
              </span>{" "}
              can be challenging, whether you live remotely, or would prefer to
              access assistance from the comfort of your own space. That is why
              we connect our qualified allied health practitioners with you via
              our online sessions.
            </p>
            <p className="text-base md:text-lg text-gray-700 font-poppins leading-relaxed">
              We can deliver OT, speech, behaviour support, psychological and
              physiotherapy therapies via secure online sessions. Please speak to
              one of our friendly staff to find out more.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}