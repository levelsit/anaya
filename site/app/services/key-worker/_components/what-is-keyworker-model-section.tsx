"use client";

import KeyworkerModelImage from "@/assets/images/services/kw/services-key-worker-what-is.webp";
import ImageWithBackdrop from "@/components/image-back-drop";

export default function WhatIsKeyworkerModelSection() {
  return (
    <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
      <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8 md:mb-12">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold text-gray-800 mb-3">
            What is the{" "}
            <span className="text-primary-500">Key Worker</span> model?
          </h2>
          <p className="text-sm md:text-base text-gray-500 font-poppins">
            Whether you're looking for paediatric, teen or adult support, our practitioners can help guide you
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 items-center">
          <div className="relative w-full aspect-[4/3] md:col-span-1">
            <ImageWithBackdrop 
              imageUrl={KeyworkerModelImage.src} 
              backdropColor="#E6C27A" 
              className="w-full h-full"
              offset={14}
              alt="What is the Key Worker model?"
            />
          </div>

          {/* Right Column - Text Content */}
          <div className="space-y-4 md:space-y-6 md:col-span-2">
            <p className="text-lg font-medium md:text-lg text-gray-700 font-poppins leading-relaxed">
              In line with national guidelines for best practice in Early Childhood Intervention, a key worker is a dedicated therapist who becomes the primary point of contact for your child and your family.
            </p>
            <p className="text-base md:text-lg text-gray-700 font-poppins leading-relaxed">
              They are an early childhood intervention professional, specialising in a collaborative, holistic and personalised approach to therapeutic intervention for children and their families.
            </p>
          </div>
          
        </div>
      </div>
    </section>
  );
}