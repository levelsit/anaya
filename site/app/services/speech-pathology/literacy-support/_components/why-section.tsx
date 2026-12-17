
import LiteracyWhyMattersImage from "@/assets/images/services/sp/subservice-SP-literacy-why-literacy.webp";
import ImageWithBackdrop from "@/components/image-back-drop";

export default function WhySection() {
    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                <div className="mb-6 text-center text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-2 text-brand-dark-purple">
                        Why <span className="text-brand-light-purple">Literacy Support Matters</span>
                    </h2>
                </div>

                <p className="text-base md:text-lg text-gray-700 font-poppins mb-8 md:mb-12 leading-relaxed">
                    Literacy skills are essential for learning, employment, independence and participation in everyday life. Difficulties with reading, spelling, writing or comprehension can impact academic progress, workplace performance, confidence and long-term opportunities - at any age.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 items-center">
                    <div className="relative w-full aspect-[4/3] md:col-span-1">
                        <ImageWithBackdrop
                            imageUrl={LiteracyWhyMattersImage.src}
                            backdropColor="#E6C27A"
                            className="w-full h-full"
                            offset={14}
                            alt="Literacy support therapy for reading and writing"
                        />
                    </div>

                    <div className="space-y-4 md:space-y-6 md:col-span-2">
                        <p className="text-base md:text-lg text-gray-700 font-poppins leading-relaxed">
                            Speech pathology-led literacy support addresses the underlying language skills that drive reading and writing. With targeted intervention, individuals can strengthen literacy foundations, reduce frustration and develop practical skills that support success at school, work and in daily life.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}