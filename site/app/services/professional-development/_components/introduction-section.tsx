import Link from "next/link";

export default function IntroductionSection() {
  return (
    <section className="w-full bg-white py-16 md:py-20 lg:py-24 xl:py-28">
      <div className="mx-auto w-full max-w-[1500px] px-6 text-center md:px-10 lg:px-12">
        {/* First Paragraph */}
        <p
          className="
            mx-auto
            max-w-[1400px]
            font-poppins
            text-[17px]
            font-normal
            leading-[1.8]
            text-[#7D8679]
            md:text-[20px]
            lg:text-[23px]
            xl:text-[25px]
          "
        >
          At Anaya Therapy, ongoing learning is part of how we deliver high-quality,
          evidence-informed support. Our clinicians continue to build their
          knowledge through additional training, certifications, and
          professional development across a range of therapy approaches and
          support areas.
        </p>

        {/* Second Paragraph */}
        <p
          className="
            mx-auto
            mt-10
            max-w-[1400px]
            font-poppins
            text-[17px]
            font-normal
            leading-[1.8]
            text-[#7D8679]
            md:mt-12
            md:text-[20px]
            lg:text-[23px]
            xl:text-[25px]
          "
        >
          Supporting children, adults, families, schools, and support teams
          with practical strategies and up-to-date clinical knowledge.
        </p>

        {/* Buttons */}
        <div
          className="
            mx-auto
            mt-14
            flex
            w-full
            max-w-[1200px]
            flex-col
            items-center
            justify-between
            gap-5
            sm:flex-row
            md:mt-16
            lg:mt-20
            lg:gap-20
          "
        >
          <Link
            href="/contact-us"
            className="
              flex
              h-[58px]
              w-full
              items-center
              justify-center
              rounded-full
              bg-[#5F7552]
              px-8
              font-poppins
              text-[16px]
              font-normal
              text-white
              transition-all
              duration-300
              hover:bg-[#5F7552]
              sm:w-[46%]
              lg:h-[62px]
              lg:text-[18px]
            "
          >
            Enquire About Services
          </Link>

          <Link
            href="/team"
            className="
              flex
              h-[58px]
              w-full
              items-center
              justify-center
              rounded-full
              bg-[#5F7552]
              px-8
              font-poppins
              text-[16px]
              font-normal
              text-white
              transition-all
              duration-300
              hover:bg-[#5F7552]
              sm:w-[46%]
              lg:h-[62px]
              lg:text-[18px]
            "
          >
            Meet Our Team
          </Link>
        </div>
      </div>
    </section>
  );
}
