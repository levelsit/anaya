
import SpeechWhyMattersImage from "@/assets/images/services/sp/subservice-SP-speech-why-speech-matters.webp";
import ImageWithBackdrop from "@/components/image-back-drop";

export default function WhySection() {
    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                <div className="mb-6 text-center text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-2 text-brand-dark-purple">
                        Why <span className="text-brand-light-purple">Speech Therapy Matters</span>
                    </h2>
                </div>

                <p className="text-base md:text-lg text-gray-700 font-poppins mb-8 md:mb-12 leading-relaxed">
                    Communication is essential for learning, relationships and independence. When speech or language difficulties make it hard to be understood, express ideas or connect with others, it can impact confidence, emotional wellbeing and everyday participation.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 items-center">
                    <div className="relative w-full aspect-[4/3] md:col-span-1">
                        <ImageWithBackdrop
                            imageUrl={SpeechWhyMattersImage.src}
                            backdropColor="#E6C27A"
                            className="w-full h-full"
                            offset={14}
                            alt="Speech therapy supporting communication"
                        />
                    </div>

                    <div className="space-y-4 md:space-y-6 md:col-span-2">
                        <p className="text-base md:text-lg text-gray-700 font-poppins leading-relaxed">
                            Speech therapy helps individuals develop the skills they need to communicate effectively in real-life situations - whether that is at home, in the classroom, socially or in the workplace. With the right support, meaningful improvements in communication and confidence are possible at any age.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}