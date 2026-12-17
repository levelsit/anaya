"use client";

import ServiceFeatureCard from "@/components/service-feature-card";
import FunctionalBehaviourAssessmentImage from "@/assets/images/services/bs/pbs-functional-behaviour-thumbnail.webp";
import SpecialistBehaviourImage from "@/assets/images/services/bs/pbs-specialist-behaviour-thumbnail.webp";
import BehaviourSupportPlansImage from "@/assets/images/services/bs/pbs-behaviour-support-plans-thumbnail.webp";
import RestrictivePracticesImage from "@/assets/images/services/bs/pbs-restrictive-thumbnail.webp";
import SkillsDevelopmentImage from "@/assets/images/services/bs/pbs-skills-development-thumbnail.webp";
import EnvironmentalAdviceImage from "@/assets/images/services/bs/pbs-environmental-thumbnail.webp";
import SupportingClassroomImage from "@/assets/images/services/bs/pbs-supporting-classroom-thumbnail.webp";
import AssessmentsImage from "@/assets/images/services/bs/pbs-assessments-thumbnail.webp";

export default function ServiceFeaturesSection() {
  const features = [
    {
      title: "Functional Behaviour Assessment",
      description: "Comprehensive assessments to identify triggers and deepen the understanding behind the cause of challenging behaviours, laying the foundation for effective support.",
      image: FunctionalBehaviourAssessmentImage,
      imageAlt: "Functional Behaviour Assessment",
      link: "/services/behaviour-support/functional-behaviour-assessment"
    },
    {
      title: "Specialist Behaviour Support/Behaviour Management ",
      description: "Implementation of caring strategies to reduce behaviours of concern while building positive skills, creating a safer and more supportive environment for daily life. \n Interventions tailored to complex needs, including trauma-informed practices and emotional regulation supports, helping to empower individuals and those around them. ",
      image: SpecialistBehaviourImage,
      imageAlt: "Specialist Behaviour Support/Behaviour Management ",
      link: "/services/behaviour-support/specialist-behaviour-support"
    },
    {
      title: "Behaviour Support Plans",
      description: "Development and ongoing review of collaborative, easy to understand behaviour support plans, ensuring clear, practical steps towards positive and enduring change.",
      image: BehaviourSupportPlansImage,
      imageAlt: "Behaviour Support Plans",
      link: "/services/behaviour-support/behaviour-support-plans"
    },
    {
      title: "Restrictive Practices Reduction",
      description: "Support and training to safely minimise restrictive practices, always prioritising a person’s dignity, choice, and wellbeing, in line with best-practice and NDIS standards.",
      image: RestrictivePracticesImage,
      imageAlt: "Restrictive Practices Reduction",
      link: "/services/behaviour-support/restrictive-practices-reduction"
    },
    {
      title: "Skills Development",
      description: "Support to grow essential skills for daily living, communication, problem solving and relationships, fostering greater independence and confidence.",
      image: SkillsDevelopmentImage,
      imageAlt: "Skills Development",
      link: "/services/behaviour-support/skills-development"
    },
    {
      title: "Environmental and Contextual Advice ",
      description: "Practical, expert advice to adapt physical and social environments for positive behaviour change, comfort, and an improved sense of belonging.",
      image: EnvironmentalAdviceImage,
      imageAlt: "Environmental and Contextual Advice",
      link: "/services/behaviour-support/environmental-and-contextual-advice"
    },
    {
      title: "Supporting Classroom Participation and Transitions",
      description: "Practical help to increase engagement with learning and adapt to changes at school, ensuring each person feels supported in their educational journey. ",
      image: SupportingClassroomImage,
      imageAlt: "Supporting Classroom Participation and Transitions",
      link: "/services/behaviour-support/supporting-classroom-participation-and-transitions"
    },
    {
      title: "Assessment and Reporting ",
      description: "Providing recommendations, progress reports and guidance to inform ongoing support and intervention.",
      image: AssessmentsImage,
      imageAlt: "Assessment and Reporting ",
      link: "/services/behaviour-support/assessment-and-reporting"
    },
  ];

  return (
    <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
      <div className="mx-auto px-4 max-w-7xl">
        {/* Header Section */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold text-gray-800 mb-4">
            What can your{" "}
            <span className="text-primary-500">Behaviour Support Practitioner</span> help
            you with?
          </h2>
          <p className="text-base md:text-lg text-brand-lighter-purple font-poppins max-w-3xl mx-auto leading-relaxed">
            Whether you're looking for paediatric, teen or adult behaviour support, our practitioners can help guide you.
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
