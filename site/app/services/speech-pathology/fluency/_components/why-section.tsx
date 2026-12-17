
import FluencyWhyMattersImage from "@/assets/images/services/sp/subservice-SP-fluency-why-fluency-matters.webp";
import ImageWithBackdrop from "@/components/image-back-drop";

export default function WhySection() {
    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                <div className="mb-6 text-center text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-2 text-brand-dark-purple">
                        Why <span className="text-brand-light-purple">Fluency Matters</span>
                    </h2>
                </div>

                <p className="text-base md:text-lg text-gray-700 font-poppins mb-8 md:mb-12 leading-relaxed">
                    Fluency refers to the smooth flow of speech. When speech is disrupted by stuttering, repetitions, prolongations or blocks, it can affect confidence, participation and everyday communication - for both children and adults.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 items-center">
                    <div className="relative w-full aspect-[4/3] md:col-span-1">
                        <ImageWithBackdrop
                            imageUrl={FluencyWhyMattersImage.src}
                            backdropColor="#E6C27A"
                            className="w-full h-full"
                            offset={14}
                            alt="Fluency therapy supporting confident communication"
                        />
                    </div>

                    <div className="space-y-4 md:space-y-6 md:col-span-2">
                        <p className="text-base md:text-lg text-gray-700 font-poppins leading-relaxed">
                            Fluency therapy supports individuals to communicate more comfortably and confidently, reducing the impact of stuttering or speech disruptions on daily life. With the right support, people of all ages can develop effective communication strategies and greater confidence in speaking situations.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}