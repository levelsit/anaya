"use client";

import ServiceFeatureCard from "@/components/service-feature-card";
import MoodThumbnail from "@/assets/images/services/psy/psych-subservice-mood-thumbnail.webp";
import AnxietyThumbnail from "@/assets/images/services/psy/psych-subservice-anxiety-thumbnail.webp";
import SelfEsteemThumbnail from "@/assets/images/services/psy/psych-subservice-selfesteem-thumbnail.webp";
import TraumaThumbnail from "@/assets/images/services/psy/psych-subservice-trauma-thumbnail.webp";
import MindfulnessThumbnail from "@/assets/images/services/psy/psych-subservice-mindfulness-thumbnail.webp";
import SocialSkillsThumbnail from "@/assets/images/services/psy/psych-subservice-social-skills-thumbnail.webp";
import ParentThumbnail from "@/assets/images/services/psy/psych-subservice-parent-thumbnail.webp";
import AdjustmentThumbnail from "@/assets/images/services/psy/psych-subservice-adjustment-thumbnail.webp";
import PsychometricThumbnail from "@/assets/images/services/psy/psych-subservice-psychometric-thumbnail.webp";

export default function ServiceFeaturesSection() {
  const features = [
    {
      title: "Mood and Emotional Regulation",
      description: "Discover evidence-based strategies to create a deeper understanding in managing emotions, reduce stress, and build resilience.",
      image: MoodThumbnail,
      imageAlt: "Mood and Emotional Regulation ",
      link: "/services/psychology/mood-and-emotional-regulation"
    },
    {
      title: "Anxiety and Stress Management ",
      description: "Learn practical tools and relaxation techniques that support calmness, focus and confidence. ",
      image: AnxietyThumbnail,
      imageAlt: "Anxiety and Stress Management ",
      link: "/services/psychology/anxiety-and-stress-management"
    },
    {
      title: "Self-Esteem and Confidence Building ",
      description: "Strengthen self-worth and resilience through supportive guidance designed to unlock potential and foster a positive sense of self. ",
      image: SelfEsteemThumbnail,
      imageAlt: "Self-Esteem and Confidence Building ",
      link: "/services/psychology/self-esteem-and-confidence-building"
    },
    {
      title: "Trauma-Informed Support ",
      description: "Receive compassionate care that acknowledges past experiences, helping to rebuild confidence, develop coping skills, and enhance wellbeing.",
      image: TraumaThumbnail, 
      imageAlt: "Trauma-Informed Support ",
      link: "/services/psychology/trauma-informed-support"
    },
    {
      title: "Mindfulness and Relaxation Techniques",
      description: "Explore simple, effective practices that encourage calmness, focus, and emotional balance in daily life.",
      image: MindfulnessThumbnail, 
      imageAlt: "Mindfulness and Relaxation Techniques ",
      link: "/services/psychology/mindfulness-and-relaxation-techniques"
    },
    {
      title: "Social Skills and Awareness",
      description: "Enhance communication, build stronger relationships, and grow confidence with personalised support.",
      image: SocialSkillsThumbnail, 
      imageAlt: "Social Skills and Awareness",
      link: "/services/psychology/social-skills-and-awareness"
    },
    {
      title: "Parent and Caregiver Support",
      description: "Gain tailored strategies and reassurance to support your child’s development and success.",
      image: ParentThumbnail, 
      imageAlt: "Parent and Caregiver Support",
      link: "/services/psychology/parent-and-caregiver-support"
    },
    {
      title: "Adjustment and Life Transitions",
      description: "Navigate major life changes with confidence through supportive strategies that promote resilience, balance, and emotional stability.",
      image: AdjustmentThumbnail,
      imageAlt: "Adjustment and Life Transitions",
      link: "/services/psychology/adjustment-and-life-transitions"
    },
    {
      title: "Psychometric and Psychological Assessments",
      description: "Gain insights into personal strengths and challenges through thorough, standardised psychological evaluations.",
      image: PsychometricThumbnail,
      imageAlt: "Psychometric and Psychological Assessments",
      link: "/services/psychology/psychometric-and-psychological-assessments"
    },
  ];

  return (
    <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
      <div className="mx-auto px-4 max-w-7xl">
        {/* Header Section */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold text-gray-800 mb-4">
            What can your{" "}
            <span className="text-primary-500">Psychologist</span> help
            you with?
          </h2>
          <p className="text-base md:text-lg text-brand-lighter-purple font-poppins max-w-3xl mx-auto leading-relaxed">
            Whether you're looking for paediatric, teen or adult psychology, our practitioners can help guide you.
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
