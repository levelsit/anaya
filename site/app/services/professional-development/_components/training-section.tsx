import { withBase } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

import Orofacial from "@/assets/images/services/PD-orofacial-myology.webp";
import HomeModification from "@/assets/images/services/PD-home-modifications.webp";
import MACA from "@/assets/images/services/PD-MACA.webp";
import SOS from "@/assets/images/services/PD-SOS-feeding.webp";
import DIR from "@/assets/images/services/PD-DIR-floortime.webp";

const trainings = [
  {
    image: Orofacial,
    title: "Orofacial Myology",
    description:
      "Training focused on the function and coordination of the muscles of the face, mouth, and tongue. This supports clinicians working with feeding, swallowing, breathing patterns, oral habits, and speech-related concerns.",
    services: [
      {
        name: "Speech Pathology",
        href: "/services/speech-pathology",
      },
    ],
    learnMoreLink: "https://orofacialmyology.com/",
  },
  {
    image: HomeModification,
    title: "Home Modifications",
    description:
      "Training focused on assessing environmental accessibility and recommending modifications that support safety, independence, and daily functioning within the home environment.",
    services: [
      {
        name: "Occupational Therapy",
        href: "/services/occupational-therapy",
      },
    ],
    learnMoreLink:
      "https://www.ndis.gov.au/participants/home-and-living/modifying-your-home/what-are-home-modifications",
  },
  {
    image: MACA,
    title: "MACA – Mobility and Accessibility for Children and Adults",
    description:
      "Training in mobility, accessibility, equipment, and environmental considerations to support participation and independence across daily activities and settings.",
    services: [
      {
        name: "Occupational Therapy",
        href: "/services/occupational-therapy",
      },
    ],
    learnMoreLink: "https://www.macahub.org/",
  },
  {
    image: SOS,
    title: "SOS Approach to Feeding",
    description:
      "The Sequential Oral Sensory (SOS) Approach to Feeding supports children experiencing feeding challenges through sensory, motor, behavioural, developmental, and environmental perspectives.",
    services: [
      {
        name: "Occupational Therapy",
        href: "/services/occupational-therapy",
      },
      {
        name: "Speech Pathology",
        href: "/services/speech-pathology",
      },
    ],
    learnMoreLink: "https://sosapproachtofeeding.com/",
  },
  {
    image: DIR,
    title: "DIR® Floortime",
    description:
      "A relationship-based developmental approach focused on emotional development, regulation, communication, and meaningful engagement through child-led interaction.",
    services: [
      {
        name: "Occupational Therapy",
        href: "/services/occupational-therapy",
      },
      {
        name: "Psychology",
        href: "/services/psychology",
      },
      {
        name: "Behaviour Support",
        href: "/services/behaviour-support",
      },
    ],
    learnMoreLink: "https://www.icdl.com/dir",
  },
];

export default function TrainingSection() {
  return (
    <section className="w-full bg-white py-16 md:py-20 lg:py-24">
      <div className="w-full px-5 md:px-8 lg:px-10">
        {/* =========================
            SECTION HEADING
        ========================== */}
        <div className="mx-auto mb-14 max-w-[1100px] text-center md:mb-16">
          <h2
            className="
              font-montserrat
              text-[34px]
              font-semibold
              leading-[1.15]
              tracking-[-0.02em]
              md:text-[42px]
              lg:text-[48px]
              xl:text-[52px]
            "
          >
            <span className="text-black">Our </span>

            <span className="text-[#5F7552]">
              Certifications
            </span>

            <span className="text-black"> and </span>

            <span className="text-[#5F7552]">
              Trainings
            </span>
          </h2>

          <p
            className="
              mx-auto
              mt-5
              max-w-[900px]
              font-poppins
              text-[16px]
              font-normal
              leading-[1.6]
              text-[#7D8679]
              md:text-[18px]
              lg:text-[20px]
            "
          >
            Our team participates in continued professional development to
            strengthen the support we provide across allied health disciplines.
          </p>
        </div>

        {/* =========================
            TRAINING CARDS
        ========================== */}
        <div className="mx-auto max-w-[1500px] space-y-7">
          {trainings.map((training) => (
            <article
              key={training.title}
              className="
                flex
                w-full
                flex-col
                gap-7
                rounded-[24px]
                border
                border-[#E2E4E7]
                bg-white
                p-6
                shadow-[0_4px_12px_rgba(0,0,0,0.08)]
                transition-all
                duration-300
                hover:-translate-y-[2px]
                hover:shadow-[0_8px_22px_rgba(0,0,0,0.11)]
                md:p-7
                lg:flex-row
                lg:items-center
                lg:gap-10
                lg:p-9
              "
            >
              {/* =========================
                  IMAGE
              ========================== */}
              <div
                className="
                  relative
                  h-[230px]
                  w-full
                  shrink-0
                  overflow-hidden
                  rounded-[18px]
                  md:h-[260px]
                  lg:h-[280px]
                  lg:w-[285px]
                "
              >
                <Image
                  src={training.image}
                  alt={training.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1023px) 100vw, 285px"
                  unoptimized
                />
              </div>

              {/* =========================
                  CONTENT
              ========================== */}
              <div className="w-full flex-1">
                {/* Training Title */}
                <h3
                  className="
                    mb-4
                    font-montserrat
                    text-[26px]
                    font-semibold
                    leading-[1.25]
                    tracking-[-0.01em]
                    text-[#1F2D22]
                    md:text-[29px]
                    lg:text-[32px]
                  "
                >
                  {training.title}
                </h3>

                {/* Description */}
                <p
                  className="
                    mb-6
                    max-w-[1050px]
                    font-poppins
                    text-[16px]
                    font-normal
                    leading-[1.7]
                    text-[#7D8679]
                    md:text-[17px]
                    lg:text-[18px]
                  "
                >
                  {training.description}
                </p>

                {/* Relevant Services */}
                <div
                  className="
                    mb-5
                    flex
                    flex-wrap
                    items-center
                    gap-x-1
                    font-poppins
                    text-[15px]
                    leading-relaxed
                    md:text-[16px]
                    lg:text-[17px]
                  "
                >
                  <span className="text-[#7D8679]">
                    Relevant services:
                  </span>

                  {training.services.map((service, index) => (
                    <span key={service.name}>
                      <Link
                        href={service.href}
                        className="
                          text-[#5F7552]
                          transition-colors
                          duration-200
                          hover:text-[#4E6243]
                          hover:underline
                        "
                      >
                        {service.name}
                      </Link>

                      {index < training.services.length - 1 && (
                        <span className="text-[#7D8679]">
                          ,{" "}
                        </span>
                      )}
                    </span>
                  ))}
                </div>

                {/* Learn More */}
                <a
                  href={withBase(training.learnMoreLink)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    inline-block
                    font-poppins
                    text-[15px]
                    font-normal
                    text-[#5F7552]
                    underline
                    decoration-[1.5px]
                    underline-offset-[5px]
                    transition-colors
                    duration-200
                    hover:text-[#4E6243]
                    md:text-[16px]
                    lg:text-[17px]
                  "
                >
                  Learn more
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
