"use client";

import ServiceFeatureCard from "@/components/service-feature-card";
import ServiceFeatureImage from "@/assets/images/services/service-feature-sample.webp";

export default function WhyChooseUsSection() {
  const features = [
    {
      title: "Affordable Therapy, No Waitlist ",
      description: "Get immediate access to therapy through our Allied Health Assistants (AHAs). With lower rates than fully qualified allied health professionals, AHAs make it easier for you to access more sessions, more often.",
      image: ServiceFeatureImage,
      imageAlt: "Affordable Therapy, No Waitlist ",
    },
    {
      title: "Expertly Supervised",
      description: "Our AHAs work under the guidance of experienced allied health professionals, providing safe, effective therapy across all areas of allied health in line with best practice.",
      image: ServiceFeatureImage,
      imageAlt: "Expertly Supervised",
    },
    {
      title: "Flexible Therapy, Your Way ",
      description: "Whether at our clinics, your school, home, or in the community, AHAs bring therapy to you.",
      image: ServiceFeatureImage,
      imageAlt: "Flexible Therapy, Your Way",
    },
  ];

  return (
    <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
      <div className="mx-auto px-4 max-w-7xl">
        {/* Header Section */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold text-gray-800 mb-4">
            Why should you choose an{" "}
            <span className="text-primary-500">Allied Health Assistant</span>?
          </h2>
          <p className="text-base md:text-lg text-brand-lighter-purple font-poppins max-w-3xl mx-auto leading-relaxed">
            Whether you're looking for paediatric, teen or adult occupational
            therapy, our practitioners can help guide you.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-4">
          {features.map((feature, index) => (
            <ServiceFeatureCard
              key={index}
              title={feature.title}
              description={feature.description}
              image={feature.image}
              imageAlt={feature.imageAlt}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
