import Image from "next/image";
import KeyWorkerHeroBanner from "@/assets/images/services/kw/services-key-worker-hero-banner.webp";

export default function HeroSection() {


    return (
        <section className="relative w-full h-[500px] xl:h-[450px] 2xl:h-[500px] overflow-hidden rounded-2xl xl:mx-8 xl:w-auto 2xl:w-full 2xl:mx-auto mt-4 xl:mt-6 2xl:mt-8">
            <div className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden z-0">
                {/* Mobile Image */}
                <div className="relative w-full h-full min-h-[500px] xl:min-h-[450px] 2xl:min-h-[500px] xl:hidden">
                    <Image
                        src={KeyWorkerHeroBanner.src}
                        alt="Anaya Therapy Supporting You"
                        width={1200}
                        height={600}
                        className="absolute inset-0 w-full h-full object-cover rounded-2xl"
                        loading="eager"
                        unoptimized={true}
                    />
                </div>
                {/* Desktop Image */}
                <div className="relative w-full h-full min-h-[500px] xl:min-h-[450px] 2xl:min-h-[500px] hidden xl:block">
                    <Image
                        src={KeyWorkerHeroBanner.src}
                        alt="Anaya Therapy Supporting You"
                        width={1200}
                        height={600}
                        className="absolute inset-0 w-full h-full object-cover rounded-2xl"
                        loading="eager"
                        unoptimized={true}
                    />
                </div>
                {/* Gradient Overlay */}
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-violet-950 via-violet-900/60 to-transparent rounded-2xl z-[1]"></div>
            </div>

            <div className="relative z-10 w-full mx-auto px-4 xl:px-8 h-full flex items-center pointer-events-none">
                <div className="max-w-2xl pointer-events-auto pt-8 xl:pt-2">
                    <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-lg mb-2">
                        <span className="text-sm text-white/90 font-poppins">Home</span>
                        <span className="text-sm text-white/70 font-poppins mx-2">/</span>
                        <span className="text-sm text-white/90 font-poppins">How It Works</span>
                    </div>

                    <h1 className="text-3xl xl:text-4xl 2xl:text-5xl font-montserrat font-semibold text-white mb-4 leading-tight">
                        How It Works
                    </h1>

                    <p className="font-poppins text-sm xl:text-base text-white/90 mb-6 leading-relaxed">
                        We’ve streamlined the process so you can focus on outcomes not paperwork or technology. Here’s how your journey with Anaya Therapy begins:
                    </p>
                </div>
            </div>
        </section>
    );
}

