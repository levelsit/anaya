"use client";

import ServiceFeatureCard from "@/components/service-feature-card";
import ServiceFeatureImage from "@/assets/images/services/service-feature-sample.webp";
import EarlyInterventionStrategiesImage from "@/assets/images/services/ot/ot-subservice-early-intervention-thumbnail.webp";
import SkillDevelopmentAndDailyLivingImage from "@/assets/images/services/ot/ot-subservice-skill-development-thumbnail.webp";
import GrossMotorAndFineMotorSkillsImage from "@/assets/images/services/ot/ot-subservice-gross-motor-thumbnail.webp";
import ExecutiveFunctioningImage from "@/assets/images/services/ot/ot-subservice-executive-functioning-thumbnail.webp";
import EquipmentAssistiveTechnologyAndHomeModificationsImage from "@/assets/images/services/ot/ot-subservice-equipment-thumbnail.webp";
import SupportedIndependentLivingImage from "@/assets/images/services/ot/ot-subservice-supported-independent-thumbnail.webp";
import SpecialistDisabilityAccommodationImage from "@/assets/images/services/ot/ot-subservice-specialist-disability-thumbnail.webp";
import SkillDevelopmentProgramsImage from "@/assets/images/services/ot/ot-subservice-skill-training-thumbnail.webp";
import AssessmentAndReportsImage from "@/assets/images/services/ot/ot-subservice-assessments-thumbnail.webp";

export default function ServiceFeaturesSection() {
  const features = [
    {
      title: "Early Intervention Strategies",
      description:
        "Evidence-based interventions and programs to help young children develop essential skills for school readiness and school success. ",
      image: EarlyInterventionStrategiesImage,
      imageAlt: "Early Intervention Strategies",
      link: "/services/occupational-therapy/early-intervention-strategies"
    },
    {
      title: "Skill Development & Daily Living",
      description:
        "Supporting everyday living skills such as personal care, cooking, domestic tasks, shopping and community access to promote independence and social participation. ",
      image: SkillDevelopmentAndDailyLivingImage,
      imageAlt: "Skill Development",
      link: "/services/occupational-therapy/skill-development-and-daily-living"
    },
    {
      title: "Gross Motor and Fine Motor Skills ",
      description:
        "Improving coordination, balance, strength, hand-eye skills and use of the hands for daily activities and functional tasks.",
      image: GrossMotorAndFineMotorSkillsImage,
      imageAlt: "Gross Motor and Fine Motor Skills",
      link: "/services/occupational-therapy/gross-motor-and-fine-motor-skills"
    },
    {
      title: "Executive Functioning ",
      description:
        "Enhancing organisational, prioritisation, planning and problem-solving skills for daily life and work to be able to do the things that you want to be able to do. ",
      image: ExecutiveFunctioningImage,
      imageAlt: "Executive Functioning",
      link: "/services/occupational-therapy/executive-functioning"
    },
    {
      title: "Equipment, Assistive Technology and Home Modifications ",
      description:
        "Assessments, analysis and recommendations to find the most suitable equipment or assistive technology and/or home modifications for individual needs, goals and priorities. ",
      image: EquipmentAssistiveTechnologyAndHomeModificationsImage, 
      imageAlt: "Equipment, Assistive Technology and Home Modifications",
      link: "/services/occupational-therapy/equipment-assistive-technology-and-home-modifications"
    },
    {
      title: "Supported Independent Living (SIL)",
      description:
        "Helping people to receive the support they require through a home and living assessment and report, based on comprehensive assessment and data analysis.",
      image: SupportedIndependentLivingImage, 
      imageAlt: "Supported Independent Living (SIL)",
      link: "/services/occupational-therapy/supported-independent-living"
    },
    {
      title: "Specialist Disability Accommodation (SDA)",
      description:
        "Assistance to obtain funding for accommodation that meets your disability needs through recommendations and solutions, informed by comprehensive assessment and data analysis.",
      image: SpecialistDisabilityAccommodationImage, 
      imageAlt: "Specialist Disability Accommodation (SDA",
      link: "/services/occupational-therapy/specialist-disability-accommodation"
    },
    {
      title: "Skill Development Programs ",
      description:
        "Targeted programs for toileting, sleeping, self-care, life skills, handwriting and fatigue management to enable people to engage in the tasks that they want to.",
      image: SkillDevelopmentProgramsImage, 
      imageAlt: "Skill Development Programs",
      link: "/services/occupational-therapy/skill-development-programs"
    },
    {
      title: "Assessment and Reports ",
      description:
        "Comprehensive assessments, evaluations, analysis and recommendations to outline functional capacity, recommend supported independent living (SIL), specialist disability accommodation (SDA), or manual handling plans.  ",
      image: AssessmentAndReportsImage,
      imageAlt: "Assessment and Reports",
      link: "/services/occupational-therapy/assessment-and-reports"
    },
  ];

  return (
    <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
      <div className="mx-auto px-4 max-w-7xl">
        {/* Header Section */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold text-gray-800 mb-4">
            What can your{" "}
            <span className="text-primary-500">Occupational Therapist</span> help
            you with?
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
              link={feature.link}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
