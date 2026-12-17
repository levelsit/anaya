"use client";

import ServiceFeatureCard from "@/components/service-feature-card";
import GrossThumbnail from "@/assets/images/services/phy/physio-gross-thumbnail.webp";
import EarlyChildhoodThumbnail from "@/assets/images/services/phy/physio-early-childhood-thumbnail.webp";
import AssistiveThumbnail from "@/assets/images/services/phy/physio-assistive-thumbnail.webp";
import BikeThumbnail from "@/assets/images/services/phy/physio-bike-thumbnail.webp";
import PhysicalActivityThumbnail from "@/assets/images/services/phy/physio-physical-activity-thumbnail.webp";
import PostureThumbnail from "@/assets/images/services/phy/physio-posture-thumbnail.webp";
import FallsThumbnail from "@/assets/images/services/phy/physio-falls-thumbnail.webp";
import ManualThumbnail from "@/assets/images/services/phy/physio-manual-thumbnail.webp";
import AssessmentThumbnail from "@/assets/images/services/phy/physio-assessment-thumbnail.webp";

export default function ServiceFeaturesSection() {
  const features = [
    {
      title: "Gross and Fine Motor Skills",
      description: "Develop movement, coordination and motor control to build independence in self-care, learning, play and community participation.",
      image: GrossThumbnail,
      imageAlt: "Gross and Fine Motor Skills",
      link: "/services/physiotherapy/gross-and-fine-motor-skills"
    },
    {
      title: "Early Childhood Development",
      description: "Milestone achievement and physical development in young children to promote participation in play, learning and everyday routines.",
      image: EarlyChildhoodThumbnail,
      imageAlt: "Early Childhood Development ",
      link: "/services/physiotherapy/early-childhood-development"
    },
    {
      title: "Assistive Technology and Mobility Aids ",
      description: "Assess, prescribe and capacity build participants to use equipment and technology that increases independence, mobility and access to daily life and the community.",
      image: AssistiveThumbnail,
      imageAlt: "Assistive Technology and Mobility Aids ",
      link: "/services/physiotherapy/assistive-technology-and-mobility-aids"
    },
    {
      title: "Bike Riding and Adaptive Bikes ",
      description: "Develop cycling skills and explore adaptive options so participants of all abilities can safely enjoy riding for recreation, fitness and social inclusion.",
      image: BikeThumbnail,
      imageAlt: "Bike Riding and Adaptive Bikes ",
      link: "/services/physiotherapy/bike-riding-and-adaptive-bikes"
    },
    {
      title: "Physical Activity, Sport and Exercise",
      description: "Tailored exercise programs to improve strength, fitness and wellbeing, supporting safe participation in sport, recreation and community activities.",
      image: PhysicalActivityThumbnail,
      imageAlt: "Physical Activity, Sport and Exercise ",
      link: "/services/physiotherapy/physical-activity-sport-and-exercise"
    },
    {
      title: "Posture, Positioning and Mobility",
      description: "Assess and embed strategies in posture, seating, transfers and walking to support safe mobility, reduce pain, and improve independence in daily activities and community access. movement patterns.",
      image: PostureThumbnail,
      imageAlt: "Posture, Positioning and Mobility ",
      link: "/services/physiotherapy/posture-positioning-and-mobility"
    },
    {
      title: "Falls Prevention",
      description: "Assess balance and mobility, and implement strategies and exercise programs that reduce fall risk, promote safety, and maintain independence at home and in the community.",
      image: FallsThumbnail,
      imageAlt: "Falls Prevention",
      link: "/services/physiotherapy/falls-prevention"
    },
    {
      title: "Manual Handling and Carer Training",
      description: "Education and strategies for families and support staff to safely assist with transfers, positioning and exercise programs. ",
      image: ManualThumbnail,
      imageAlt: "Manual Handling and Carer Training",
      link: "/services/physiotherapy/manual-handling-and-carer-training"
    },
    {
      title: "Assessment and Reports ",
      description: "Comprehensive evaluations and tailored treatment plans to guide therapy and goals.",
      image: AssessmentThumbnail,
      imageAlt: "Assessment and Reports ",
      link: "/services/physiotherapy/assessment-and-reports"
    },
  ];

  return (
    <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
      <div className="mx-auto px-4 max-w-7xl">
        {/* Header Section */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold text-gray-800 mb-4">
            What can your{" "}
            <span className="text-primary-500">Physiotherapist</span> help
            you with?
          </h2>
          <p className="text-base md:text-lg text-brand-lighter-purple font-poppins max-w-3xl mx-auto leading-relaxed">
            Whether you're looking for paediatric, teen or adult physiotherapy, our practitioners can help guide you.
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
              link={feature.link}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
