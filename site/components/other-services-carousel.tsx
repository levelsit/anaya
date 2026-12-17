"use client";

import { useState, useEffect } from "react";
import { MoveLeft, MoveRight } from "lucide-react";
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
import HoverDietetics from "@/assets/images/landing-page/hover-dietetics.webp";
import BulbPurple from "@/assets/svg/bulb-purple.svg";
import ConversationPurple from "@/assets/svg/conversation-purple.svg";
import EmotionsPurple from "@/assets/svg/emotions-purple.svg";
import BrainPurple from "@/assets/svg/brain-purple.svg";
import PhysiotherapyPurple from "@/assets/svg/physiotherapy-purple.svg";
import BarbellPurple from "@/assets/svg/barbell-purple.svg";
import ThinkPurple from "@/assets/svg/think-purple.svg";
import UserMdPurple from "@/assets/svg/user-md-purple.svg";
import OnlineDoctorPurple from "@/assets/svg/online-doctor.svg";
import HeartPurple from "@/assets/svg/heart-purple.svg";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";


const services = [
  {
    id: 1,
    title: "Occupational Therapy",
    description: "Helping children, teens and adults to build skills for everyday life.",
    icon: BulbPurple,
    link: "/services/occupational-therapy",
    image: HoverOccupationalTherapy,
  },
  {
    id: 2,
    title: "Speech Pathology",
    description: "Supporting you to live comfortably and be understood with confidence.",
    icon:  ConversationPurple,
    link: "/services/speech-pathology",
    image: HoverSpeechPathology,
  },
  {
    id: 3,
    title: "Behaviour Support",
    description: "Developing positive, practical strategies to make daily life more manageable.",
    icon: EmotionsPurple,
    link: "/services/behaviour-support",
    image: HoverBehaviourSupport,
  },
  {
    id: 4,
    title: "Psychology",
    description: "Providing caring support for emotional wellbeing and mental health.",
    icon: BrainPurple,
    link: "/services/psychology",
    image: HoverPsychology,
  },
  {
    id: 5,
    title: "Physiotherapy",
    description: "Improving movement, function, and recovery for people of all ages.",
    icon: PhysiotherapyPurple,
    link: "/services/physiotherapy",
    image: HoverPhysiotherapy,
  },
  {
    id: 6,
    title: "Exercise Physiology",
    description: "Creating safe, personalised exercise programs to support your health.",
    icon: BarbellPurple,
    link: "/services/exercise-physiology",
    image: HoverExercisePhysiology,
  },
  // {
  //   id: 7,
  //   title: "Dietetics",
  //   description: "Evidence-based, client-centred nutrition therapy for all ages.",
  //   icon: HeartPurple,
  //   link: "/services/dietetics",
  //   image: HoverDietetics,
  // },
  {
    id: 8,
    title: "Key Worker",
    description: "One dedicated point of contact to help your family navigate the therapy journey.",
    icon: ThinkPurple,
    link: "/services/key-worker",
    image: HoverKeyWorker,
  },
  {
    id: 9,
    title: "Allied Health Assistants",
    description: "Making therapy more affordable whilst improving independence and wellbeing.",
    icon: UserMdPurple,
    link: "/services/allied-health-assistants",
    image: HoverAlliedHealthAssistants,
  },
  {
    id: 10,
    title: "Telehealth",
    description: "Access to our therapists through secure online sessions.",
    icon: OnlineDoctorPurple,
    link: "/services/telehealth",
    image: HoverTelehealth,
  },
];

interface OtherServicesCarouselProps {
    exceptServiceId?: number;
}

export default function OtherServicesCarousel({ exceptServiceId }: OtherServicesCarouselProps) {
  const [api, setApi] = useState<CarouselApi>();
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  // Filter services to exclude the one with the specified ID
  const filteredServices = exceptServiceId !== undefined
    ? services.filter((service) => service.id !== exceptServiceId)
    : services;

  const handlePrev = () => {
    api?.scrollPrev();
  };

  const handleNext = () => {
    api?.scrollNext();
  };

  useEffect(() => {
    if (!api) return;

    const updateButtonStates = () => {
      setCanScrollPrev(api.canScrollPrev());
      setCanScrollNext(api.canScrollNext());
    };

    // Set initial state
    updateButtonStates();

    // Listen for carousel changes
    api.on("select", updateButtonStates);
    api.on("reInit", updateButtonStates);

    return () => {
      api.off("select", updateButtonStates);
      api.off("reInit", updateButtonStates);
    };
  }, [api]);

  return (
    <section className="w-full py-12 md:py-16 lg:py-20">
      <div className="mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 md:mb-12 gap-4">
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold font-montserrat text-brand-dark-purple">
              Other Allied Health  <span className="text-primary-500"> Services</span> We Offer
            </h2>
            <p className="text-base md:text-lg text-brand-lighter-purple">
            Our Comprehensive Therapy Approach for Person-Centred Growth 
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              disabled={!canScrollPrev}
              className="w-10 h-10 rounded-full border-2 border-secondary-300 flex items-center justify-center text-brand-light-purple hover:bg-secondary-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Previous services"
            >
              <MoveLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              disabled={!canScrollNext}
              className="w-10 h-10 rounded-full bg-brand-light-purple flex items-center justify-center text-white hover:bg-opacity-90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Next services"
            >
              <MoveRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Services Cards Carousel */}
        <Carousel
          setApi={setApi}
          opts={{
            align: "start",
            loop: false,
            dragFree: true,
          }}
          className="mb-8 md:mb-12 "
        >
          <CarouselContent className="-ml-2 md:-ml-4 items-stretch pb-1">
            {filteredServices.map((service) => (
              <CarouselItem
                key={service.id}
                className="pl-2 md:pl-4 basis-full md:basis-1/2 lg:basis-1/4 flex"
              >
                <div className="h-full w-full">
                  <ServiceCard
                    title={service.title}
                    description={service.description}
                    icon={service.icon}
                    link={service.link}
                    image={service.image}
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
}

