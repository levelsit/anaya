import Image from "next/image";
import SilWhyItMattersImage from "@/assets/images/services/ot/subservice-ot-sil-why-it-matters.webp";

export default function WhySection() {
    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Main Heading */}
                <div className="mb-6 text-center text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-2">
                        <span className="text-brand-dark-purple">Why Occupational Therapy Matters in</span>
                        <br />
                        <span className="text-brand-light-purple">Supported Independent Living </span>
                    </h2>
                </div>

                {/* Introductory Paragraph */}
                <p className="text-base md:text-lg text-gray-700 font-poppins mb-8 md:mb-12 leading-relaxed">
                    Supported Independent Living (SIL) provides people with disability the opportunity to live as independently as possible while receiving the supports they need in their home environment. Occupational therapy plays a critical role in assessing functional capacity, identifying support needs, and developing strategies that promote independence, safety, and participation in daily life.
                </p>

                {/* Two Column Layout */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 items-center">
                    {/* Left Column - Image with Yellow Backdrop */}
                    <div className="relative w-full aspect-[4/3] md:col-span-1 rounded-xl overflow-hidden">
                        <Image
                            src={SilWhyItMattersImage.src}
                            alt="Supported independent living and everyday participation at home"
                            fill
                            className="object-cover rounded-xl"
                            loading="lazy"
                            unoptimized={true}
                        />
                    </div>

                    {/* Right Column - Text Content */}
                    <div className="space-y-4 md:space-y-6 md:col-span-2">
                        <p className="text-base md:text-lg text-gray-700 font-poppins leading-relaxed">
                            Occupational therapists support individuals living in SIL arrangements by focusing on daily living skills, environmental setup, routines, and support structures that enable sustainable and person-centred living.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}