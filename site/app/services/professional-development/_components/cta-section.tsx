import Image from "next/image";
import Link from "next/link";
import CTAImage from "@/assets/images/services/PD-CTA-footer.webp";

export default function CTASection() {
  return (
    <section className="w-full bg-white py-16 xl:py-20">
      {/* Heading Section */}
      <div className="w-full px-6 md:px-10 lg:px-16 xl:px-20">
        <div className="mx-auto max-w-[1650px] text-center">
          <h2 className="mb-12 font-montserrat text-3xl font-semibold leading-tight text-[#1F2D22] md:text-4xl lg:text-[54px]">
            Our Team That Values{" "}
            <span className="text-[#7B2CF2]">Growth</span>
          </h2>

          <div className="mx-auto max-w-[1550px]">
            <p className="font-poppins text-base leading-[1.6] text-[#1F2D22] md:text-lg lg:text-[22px]">
              At Anaya Therapy, we believe strong clinical support starts with
              continuous learning. We encourage ongoing professional development
              and support our clinicians in expanding their skills through
              training, mentoring, collaboration, and evidence-informed
              practice.
            </p>

            <p className="mx-auto mt-8 max-w-[1500px] font-poppins text-base leading-[1.6] text-[#1F2D22] md:mt-10 md:text-lg lg:text-[22px]">
              Whether you’re early in your career or looking to further develop
              your knowledge and experience, we value clinicians who are
              passionate about growth, innovation, and meaningful outcomes for
              the people they support.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Banner */}
      <div className="mx-5 mt-16 overflow-hidden rounded-2xl xl:mx-8 xl:mt-20">
        <div
          className="
            relative
            flex
            min-h-[330px]
            items-center
            overflow-hidden
            rounded-2xl
            lg:min-h-[380px]
          "
          style={{
            background:
              "linear-gradient(90deg, #8733EF 0%, #9949F5 35%, #A45DF9 62%, #B176FF 100%)",
          }}
        >
          {/* Text Content */}
          <div className="relative z-10 w-full px-8 py-12 md:px-12 lg:w-1/2 xl:px-16">
            <h3 className="mb-5 font-montserrat text-4xl font-semibold leading-tight text-white md:text-5xl">
              Looking For The
              <br />
              <span className="text-brand-yellow">Right Support?</span>
            </h3>

            <p className="mb-8 max-w-xl font-poppins text-base leading-relaxed text-white xl:text-lg">
              Our multidisciplinary team works collaboratively to provide
              practical, goal-focused support for children, adults, and families
              across a range of needs.
            </p>

            <Link
              href="/services"
              className="
                inline-block
                rounded-full
                bg-brand-dark-purple
                px-7
                py-3
                font-montserrat
                text-sm
                font-semibold
                text-white
                transition-all
                duration-300
                hover:bg-opacity-90
              "
            >
              Explore Our Services
            </Link>
          </div>

          {/* Desktop and Tablet Image */}
          <div className="absolute bottom-0 right-0 hidden h-full items-end md:flex">
            <Image
              src={CTAImage}
              alt="Anaya Therapy team support"
              width={650}
              height={500}
              className="h-full w-auto object-contain object-bottom"
              unoptimized
            />
          </div>

          {/* Mobile Image */}
          <div className="absolute bottom-0 right-[-70px] flex h-[65%] items-end md:hidden">
            <Image
              src={CTAImage}
              alt="Anaya Therapy team support"
              width={420}
              height={360}
              className="h-full w-auto object-contain object-bottom"
              unoptimized
            />
          </div>
        </div>
      </div>
    </section>
  );
}
