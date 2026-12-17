
import SwallowingWhyMattersImage from "@/assets/images/services/sp/subservice-SP-swallowing-why-swallowing.webp";
import ImageWithBackdrop from "@/components/image-back-drop";

export default function WhySection() {
    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                <div className="mb-6 text-center text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-2 text-brand-dark-purple">
                        Why <span className="text-brand-light-purple">Swallowing & Feeding Matters</span>
                    </h2>
                </div>

                <p className="text-base md:text-lg text-gray-700 font-poppins mb-8 md:mb-12 leading-relaxed">
                    Swallowing and feeding difficulties can affect nutrition, hydration, health, safety and quality of life. Challenges with eating or drinking may increase the risk of choking, aspiration, weight loss or avoidance of social eating situations - for both children and adults.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 items-center">
                    <div className="relative w-full aspect-[4/3] md:col-span-1">
                        <ImageWithBackdrop
                            imageUrl={SwallowingWhyMattersImage.src}
                            backdropColor="#E6C27A"
                            className="w-full h-full"
                            offset={14}
                            alt="Swallowing and feeding therapy supporting safe mealtimes"
                        />
                    </div>

                    <div className="space-y-4 md:space-y-6 md:col-span-2">
                        <p className="text-base md:text-lg text-gray-700 font-poppins leading-relaxed">
                            Targeted swallowing and feeding therapy supports safer, more efficient eating and drinking while improving confidence and participation in daily life. With the right intervention, individuals of all ages can experience meaningful improvements in comfort, safety and independence.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}