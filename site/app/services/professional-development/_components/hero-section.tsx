import Image from "next/image";
import Link from "next/link";
import ProfessionalDevelopmentHeroBanner from "@/assets/images/services/services-pd-hero-banner.webp";

export default function HeroSection() {
  return (
    <section
      className="
        relative
        w-[calc(100%-40px)]
        xl:w-[calc(100%-64px)]
        h-[500px]
        xl:h-[450px]
        2xl:h-[500px]
        overflow-hidden
        rounded-2xl
        mx-auto
        mt-4
        xl:mt-6
        2xl:mt-8
      "
    >

      {/* Background */}
      <div className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden">

        <Image
          src={ProfessionalDevelopmentHeroBanner.src}
          alt="Anaya Therapy Professional Development"
          width={1200}
          height={600}
          className="
            absolute
            inset-0
            w-full
            h-full
            object-cover
            rounded-2xl
          "
          priority
          unoptimized
        />


        <div
          className="
            absolute
            inset-0
            bg-gradient-to-r
            from-violet-950
            via-violet-900/60
            to-transparent
            rounded-2xl
          "
        />

      </div>




      {/* Content */}
      <div
        className="
          relative
          z-10
          h-full
          flex
          items-center
          px-8
          xl:px-10
        "
      >

        <div className="max-w-3xl pt-8 xl:pt-0">


          {/* Breadcrumb */}
          <div
            className="
              inline-flex
              items-center
              px-4
              py-2
              rounded-full
              bg-white/10
              backdrop-blur-md
              border
              border-white/20
              shadow-lg
              mb-4
            "
          >

            <Link
              href="https://anayatherapy.com.au/"
              className="text-sm text-white font-poppins hover:text-white/80 transition"
            >
              Home
            </Link>


            <span className="mx-2 text-white/70">
              /
            </span>



            <Link
              href="https://anayatherapy.com.au/services"
              className="text-sm text-white font-poppins hover:text-white/80 transition"
            >
              Services
            </Link>



            <span className="mx-2 text-white/70">
              /
            </span>



            <Link
              href="https://anayatherapy.com.au/services/professional-development"
              className="text-sm text-white font-poppins hover:text-white/80 transition"
            >
              Professional Development
            </Link>


          </div>





          <h1
            className="
              text-3xl
              md:text-4xl
              lg:text-5xl
              font-montserrat
              font-semibold
              text-white
              leading-tight
              mb-4
            "
          >
            Professional Development
          </h1>





          <p
            className="
              font-poppins
              text-sm
              xl:text-base
              text-white/90
              leading-relaxed
              max-w-2xl
            "
          >
            Enhancing our knowledge through ongoing learning, training, and
            evidence-informed practice.
          </p>



        </div>

      </div>


    </section>
  );
}
