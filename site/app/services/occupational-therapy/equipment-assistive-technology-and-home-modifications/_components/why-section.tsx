import Image from "next/image";
import EquipmentSupportingIndependenceImage from "@/assets/images/services/ot/subservice-ot-equipment-supporing-independence.webp";

export default function WhySection() {
    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Main Heading */}
                <div className="mb-6 text-center text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-2">
                        <span className="text-brand-dark-purple">Supporting Independence Through</span>
                        <br  />
                        <span className="text-brand-light-purple">Right Supports</span>
                    </h2>
                </div>

                {/* Introductory Paragraph */}
                <p className="text-base md:text-lg text-gray-700 font-poppins mb-8 md:mb-12 leading-relaxed">
                Equipment, assistive technology, and home modifications play a vital role in enabling people to live safely, independently, and with confidence. When everyday environments or tasks become challenging due to disability, injury, health conditions, or functional changes, occupational therapy can help identify practical solutions that reduce barriers and support participation.
                </p>

                {/* Two Column Layout */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 items-center">
                    {/* Left Column - Image with Yellow Backdrop */}
                    <div className="relative w-full aspect-[4/3] md:col-span-1 rounded-xl overflow-hidden">
                        <Image
                            src={EquipmentSupportingIndependenceImage.src}
                            alt="Equipment and environmental supports for independence at home and in daily life"
                            fill
                            className="object-cover rounded-xl"
                            loading="lazy"
                            unoptimized={true}
                        />
                    </div>

                    {/* Right Column - Text Content */}
                    <div className="space-y-4 md:space-y-6 md:col-span-2">
                        <p className="text-base md:text-lg text-gray-700 font-poppins leading-relaxed">
                        At Anaya Therapy, we provide evidence-based assessment, recommendation, and reporting to ensure equipment and environmental supports are appropriate, functional, and aligned with individual goals and funding requirements. 
                        </p>       
                    </div>
                </div>
            </div>
        </section>
    );
}