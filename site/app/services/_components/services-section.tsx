"use client";

import Link from "next/link";
import ServiceCard from "@/components/service-card";

import HoverBehaviourSupport from "@/assets/images/landing-page/hover-behaviour-support.webp";
import HoverPsychology from "@/assets/images/landing-page/hover-psychology.webp";
import HoverPhysiotherapy from "@/assets/images/landing-page/hover-physiotherapy.webp";
import HoverExercisePhysiology from "@/assets/images/landing-page/hover-exercise-physiology.webp";
import HoverKeyWorker from "@/assets/images/landing-page/hover-key-worker.webp";
import HoverAlliedHealthAssistants from "@/assets/images/landing-page/hover-allied-health-assistants.webp";
import HoverTelehealth from "@/assets/images/landing-page/hover-telehealth.webp";
import HoverOccupationalTherapy from "@/assets/images/landing-page/hover-occupational-therapy.webp";
import HoverSpeechPathology from "@/assets/images/landing-page/hover-speech-pathology.webp";

import BulbPurple from "@/assets/svg/bulb-purple.svg";
import ConversationPurple from "@/assets/svg/conversation-purple.svg";
import EmotionsPurple from "@/assets/svg/emotions-purple.svg";
import BrainPurple from "@/assets/svg/brain-purple.svg";
import PhysiotherapyPurple from "@/assets/svg/physiotherapy-purple.svg";
import BarbellPurple from "@/assets/svg/barbell-purple.svg";
import ThinkPurple from "@/assets/svg/think-purple.svg";
import UserMdPurple from "@/assets/svg/user-md-purple.svg";
import OnlineDoctorPurple from "@/assets/svg/online-doctor.svg";

const services = [
  {
    id: 1,
    title: "Occupational Therapy",
    description:
      "Helping children, teens and adults to build skills for everyday life.",
    icon: BulbPurple,
    link: "/services/occupational-therapy",
    image: HoverOccupationalTherapy,
  },
  {
    id: 2,
    title: "Speech Pathology",
    description:
      "Supporting you to live comfortably and be understood with confidence.",
    icon: ConversationPurple,
    link: "/services/speech-pathology",
    image: HoverSpeechPathology,
  },
  {
    id: 3,
    title: "Behaviour Support",
    description:
      "Developing positive, practical strategies to make daily life more manageable.",
    icon: EmotionsPurple,
    link: "/services/behaviour-support",
    image: HoverBehaviourSupport,
  },
  {
    id: 4,
    title: "Psychology",
    description:
      "Providing caring support for emotional wellbeing and mental health.",
    icon: BrainPurple,
    link: "/services/psychology",
    image: HoverPsychology,
  },
  {
    id: 5,
    title: "Physiotherapy",
    description:
      "Improving movement, function, and recovery for people of all ages.",
    icon: PhysiotherapyPurple,
    link: "/services/physiotherapy",
    image: HoverPhysiotherapy,
  },
  {
    id: 6,
    title: "Exercise Physiology",
    description:
      "Creating safe, personalised exercise programs to support your health.",
    icon: BarbellPurple,
    link: "/services/exercise-physiology",
    image: HoverExercisePhysiology,
  },
  {
    id: 7,
    title: "Key Worker",
    description:
      "One dedicated point of contact to help your family navigate the therapy journey.",
    icon: ThinkPurple,
    link: "/services/key-worker",
    image: HoverKeyWorker,
  },
  {
    id: 8,
    title: "Allied Health Assistants",
    description:
      "Making therapy more affordable whilst improving independence and wellbeing.",
    icon: UserMdPurple,
    link: "/services/allied-health-assistants",
    image: HoverAlliedHealthAssistants,
  },
  {
    id: 9,
    title: "Telehealth",
    description:
      "Access to our therapists through secure online sessions.",
    icon: OnlineDoctorPurple,
    link: "/services/telehealth",
    image: HoverTelehealth,
  },
];

export default function ServicesSection() {
  return (
    <section className="w-full py-12 md:py-16 lg:py-20">
      <div className="mx-auto px-4">
        <div className="mb-8 md:mb-12">
          <div className="flex flex-col gap-2 mb-8 md:mb-12">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold font-montserrat text-brand-dark-purple">
              Our Allied Health{" "}
              <span className="text-primary-500">Services</span>
            </h2>

            <p className="text-base md:text-lg text-brand-lighter-purple">
              How Can We Help You?
            </p>
          </div>

          {/* Services Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 md:px-4">
            {services.map((service) => (
              <Link
                key={service.id}
                href={service.link}
                aria-label={`View ${service.title}`}
                className="block cursor-pointer rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
              >
                <ServiceCard
                  title={service.title}
                  description={service.description}
                  icon={service.icon}
                  link={service.link}
                  image={service.image}
                />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
