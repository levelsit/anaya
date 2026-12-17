import Image from "next/image";

import LearningImage from "@/assets/images/services/PD-committed-to-learning.webp";

export default function LearningSection() {
  return (
    <section className="w-full bg-[#F3EAFF]">
      <div
        className="
          mx-auto
          flex
          w-full
          max-w-[1920px]
          flex-col
          gap-12
          px-6
          py-16
          md:px-10
          md:py-20
          lg:flex-row
          lg:items-center
          lg:justify-between
          lg:gap-12
          lg:px-16
          lg:py-20
          xl:gap-16
          xl:px-20
          xl:py-24
          2xl:px-24
        "
      >
        {/* =========================
            TEXT CONTENT
        ========================== */}
        <div
          className="
            w-full
            lg:w-[56%]
            xl:w-[57%]
          "
        >
          {/* Heading */}
          <h2
            className="
              mb-9
              font-montserrat
              text-[32px]
              font-semibold
              leading-[1.15]
              tracking-[-0.02em]
              text-[#1F2D22]
              md:text-[38px]
              lg:text-[40px]
              xl:whitespace-nowrap
              xl:text-[46px]
              2xl:text-[50px]
            "
          >
            Committed to{" "}
            <span className="text-[#7E22E8]">
              Continued Learning
            </span>
          </h2>

          {/* Paragraph 1 */}
          <p
            className="
              max-w-[850px]
              font-poppins
              text-[16px]
              font-normal
              leading-[1.55]
              text-[#1F2D22]
              md:text-[18px]
              lg:text-[19px]
              xl:text-[20px]
            "
          >
            Professional development allows our clinicians to stay informed
            with evolving research, therapy approaches, and best practices.
          </p>

          {/* Paragraph 2 */}
          <p
            className="
              mt-8
              max-w-[850px]
              font-poppins
              text-[16px]
              font-normal
              leading-[1.55]
              text-[#1F2D22]
              md:text-[18px]
              lg:text-[19px]
              xl:text-[20px]
            "
          >
            This helps us provide individualised, evidence-informed support
            tailored to each person’s goals, strengths, and needs.
          </p>

          {/* Paragraph 3 */}
          <p
            className="
              mt-8
              max-w-[850px]
              font-poppins
              text-[16px]
              font-normal
              leading-[1.55]
              text-[#1F2D22]
              md:text-[18px]
              lg:text-[19px]
              xl:text-[20px]
            "
          >
            Our commitment to learning reflects our commitment to delivering
            quality care across every stage of support.
          </p>
        </div>

        {/* =========================
            IMAGE
        ========================== */}
        <div
          className="
            relative
            h-[300px]
            w-full
            shrink-0
            overflow-hidden
            rounded-[26px]
            sm:h-[370px]
            lg:h-[400px]
            lg:w-[40%]
            xl:h-[430px]
            xl:w-[39%]
            2xl:h-[460px]
          "
        >
          <Image
            src={LearningImage}
            alt="Anaya Therapy clinicians participating in professional development"
            fill
            className="object-cover"
            sizes="(max-width: 1023px) 100vw, 40vw"
            unoptimized
          />
        </div>
      </div>
    </section>
  );
}
