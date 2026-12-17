"use client";

import ServiceFeatureCard from "@/components/service-feature-card";
import EpWeightThumbnail from "@/assets/images/services/ep/ep-weight-thumbnail.webp";
import EpMentalThumbnail from "@/assets/images/services/ep/ep-mental-thumbnail.webp";
import EpCognitiveThumbnail from "@/assets/images/services/ep/ep-cognitive-thumbnail.webp";
import EpChronicPainThumbnail from "@/assets/images/services/ep/ep-chronic-pain-thumbnail.webp";
import EpCardioThumbnail from "@/assets/images/services/ep/ep-cardio-thumbnail.webp";
import EpStrengthThumbnail from "@/assets/images/services/ep/ep-strength-thumbnail.webp";
import EpCommunityThumbnail from "@/assets/images/services/ep/ep-community-thumbnail.webp";
import EpFunctionalThumbnail from "@/assets/images/services/ep/ep-functional-thumbnail.webp";
import EpAssessmentsThumbnail from "@/assets/images/services/ep/ep-assessments-thumbnail.webp";

export default function ServiceFeaturesSection() {
  const features = [
    {
      title: "Weight Management & Healthy Lifestyle",
      description: "Personalised exercise physiology for sustainable weight management ",
      image: EpWeightThumbnail,
      imageAlt: "Weight Management & Healthy Lifestyle",
      link: "/services/exercise-physiology/weight-management-and-healthy-lifestyle"
    },
    {
      title: "Mental Health & Wellbeing ",
      description: "Exercise physiology for mental health, resilience, and wellbeing",
      image: EpMentalThumbnail,
      imageAlt: "Mental Health & Wellbeing ",
      link: "/services/exercise-physiology/mental-health-and-wellbeing"
    },
    {
      title: "Cognitive Decline & Dementia",
      description: "Exercise physiology for cognitive decline and dementia",
      image: EpCognitiveThumbnail,
      imageAlt: "Cognitive Decline & Dementia",
      link: "/services/exercise-physiology/cognitive-decline-and-dementia"
    },
    {
      title: "Chronic Pain & Fatigue Management ",
      description: "Long-term, sustainable strategies through personalised exercise and lifestyle support to improve health, mobility and participation in meaningful activities. ",
      image: EpChronicPainThumbnail,
      imageAlt: "Chronic Pain & Fatigue Management ",
      link: "/services/exercise-physiology/chronic-pain-and-fatigue-management"
    },
    {
      title: "Cardiometabolic Health & Medical Conditions ",
      description: "Evidence-based exercise physiology supporting cardiometabolic health and wellbeing ",
      image: EpCardioThumbnail,
      imageAlt: "Cardiometabolic Health & Medical Conditions ",
      link: "/services/exercise-physiology/cardiometabolic-health-and-medical-conditions"
    },
    {
      title: "Strength, Fitness & Conditioning Programs",
      description: "Safe, structured physical activity to maintain mobility, slow functional decline and support quality of life, independence and social engagement. ",
      image: EpStrengthThumbnail,
      imageAlt: "Strength, Fitness & Conditioning Programs",
      link: "/services/exercise-physiology/strength-fitness-and-conditioning-programs"
    },
    {
      title: "Community Gym & Physical Activity Coaching",
      description: "Personalised community gym coaching to build strength, confidence and long-term health ",
      image: EpCommunityThumbnail,
      imageAlt: "Community Gym & Physical Activity Coaching",
      link: "/services/exercise-physiology/community-gym-and-physical-activity-coaching"
    },
    {
      title: "Functional Capacity Building",
      description: "Personalised exercise physiology to build your functional capacity, support independence, and boost everyday performance.",
      image: EpFunctionalThumbnail,
      imageAlt: "Functional Capacity Building",
      link: "/services/exercise-physiology/functional-capacity-building"
    },
    {
      title: "Assessments and Reports ",
      description: "Comprehensive exercise physiology assessments and reports to guide personalised care and improve health outcomes.",
      image: EpAssessmentsThumbnail,
      imageAlt: "Assessments and Reports ",
      link: "/services/exercise-physiology/assessments-and-reports"
    },
  ];

  return (
    <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
      <div className="mx-auto px-4 max-w-7xl">
        {/* Header Section */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold text-gray-800 mb-4">
            What can your{" "}
            <span className="text-primary-500">Exercise Physiologist</span> help
            you with?
          </h2>
          <p className="text-base md:text-lg text-brand-lighter-purple font-poppins max-w-3xl mx-auto leading-relaxed">
            Whether you're looking for paediatric, teen or adult exercise physiology, our practitioners can help guide you.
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
