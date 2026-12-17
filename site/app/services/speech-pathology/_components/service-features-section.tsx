"use client";

import ServiceFeatureCard from "@/components/service-feature-card";
import ServiceFeatureImage from "@/assets/images/services/service-feature-sample.webp";
import SpeechTherapyImage from "@/assets/images/services/sp/speech-subservice-speech-thumbnail.webp";
import LanguageDevelopmentImage from "@/assets/images/services/sp/speech-subservice-language-thumbnail.webp";
import SocialCommunicationAndSkillsImage from "@/assets/images/services/sp/speech-subservice-social-skills-thumbnail.webp";
import SwallowingAndFeedingImage from "@/assets/images/services/sp/speech-subservice-swallowing-thumbnail.webp";
import LiteracySupportImage from "@/assets/images/services/sp/speech-subservice-literacy-thumbnail.webp";
import VoiceTherapyImage from "@/assets/images/services/sp/speech-subservice-voice-thumbnail.webp";
import AugmentativeAndAlternativeCommunicationImage from "@/assets/images/services/sp/speech-subservice-aac-thumbnail.webp";
import FluencyImage from "@/assets/images/services/sp/speech-subservice-fluency-thumbnail.webp";
import AssessmentAndReportsImage from "@/assets/images/services/sp/speech-subservice-assessments-thumbnail.webp";

export default function ServiceFeaturesSection() {
  const features = [
    {
      title: "Speech Therapy",
      description:
        "Helping you communicate effectively, with speech therapy for kids through to adults.",
      image: SpeechTherapyImage,
      imageAlt: "Speech Therapy",
      link: "/services/speech-pathology/speech-therapy"
    },
    {
      title: "Language Development ",
      description: "Supporting vocabulary, grammar, comprehension and overall language skills. ",
      image: LanguageDevelopmentImage,
      imageAlt: "Language Development ",
      link: "/services/speech-pathology/language-development"
    },
    {
      title: "Social Communication and Skills ",
      description: "Enhancing social interaction, understanding and effective communication in daily life. ",
      image: SocialCommunicationAndSkillsImage,
      imageAlt: "Social Communication and Skills ",
      link: "/services/speech-pathology/social-communication-skills"
    },
    {
      title: "Swallowing and Feeding ",
      description: "Addressing swallowing difficulties, dysphagia and mealtime challenges to improve safety and nutrition. ",
      image: SwallowingAndFeedingImage,
      imageAlt: "Addressing swallowing difficulties, dysphagia and mealtime challenges to improve safety and nutrition. ",
      link: "/services/speech-pathology/swallowing-and-feeding"
    },
    {
      title: "Literacy Support ",
      description: "Supporting reading and writing development for children and adults. ",
      image: LiteracySupportImage,
      imageAlt: "Supporting reading and writing development for children and adults. ",
      link: "/services/speech-pathology/literacy-support"
    },
    {
      title: "Voice Therapy",
      description: "Improving voice quality, volume and pitch for confident and effective communication. ",
      image: VoiceTherapyImage, 
      imageAlt: "Voice Therapy",
      link: "/services/speech-pathology/voice-therapy"
    },
    {
      title: "Augmentative and Alternative Communication (AAC)",
      description: "Assessments, implementation and training to support individuals with complex communication needs.",
      image: AugmentativeAndAlternativeCommunicationImage, 
      imageAlt: "Augmentative and Alternative Communication (AAC)",
      link: "/services/speech-pathology/augmentative-and-alternative-communication"
    },
    {
      title: "Fluency",
      description: "Managing stuttering, cluttering and other dysfluency to promote clear and confident speech.",
      image: FluencyImage, 
      imageAlt: "Fluency",
      link: "/services/speech-pathology/fluency"
    },
    {
      title: "Assessment and Reports",
      description: "Comprehensive evaluations and detailed reports to guide therapy and personalised support plans.",
      image: AssessmentAndReportsImage, 
      imageAlt: "Assessment and Reports",
      link: "/services/speech-pathology/assessment-and-reports"
    },
  ];

  return (
    <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
      <div className="mx-auto px-4 max-w-7xl">
        {/* Header Section */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold text-gray-800 mb-4">
            What can your{" "}
            <span className="text-primary-500">Speech Pathologist</span> help
            you with?
          </h2>
          <p className="text-base md:text-lg text-brand-lighter-purple font-poppins max-w-3xl mx-auto leading-relaxed">
           Whether you're looking for paediatric, teen or adult speech services, or support through private or eligible NDIS funding, our practitioners can help guide you.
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
