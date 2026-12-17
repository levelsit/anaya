
import VoiceWhyMattersImage from "@/assets/images/services/sp/subservice-SP-voice-why-voice.webp";
import ImageWithBackdrop from "@/components/image-back-drop";

export default function WhySection() {
    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                <div className="mb-6 text-center text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-2 text-brand-dark-purple">
                        Why <span className="text-brand-light-purple">Voice Therapy Matters</span>
                    </h2>
                </div>

                <p className="text-base md:text-lg text-gray-700 font-poppins mb-8 md:mb-12 leading-relaxed">
                    Your voice plays a vital role in communication, work, relationships and self-expression. Voice difficulties such as hoarseness, strain, fatigue or loss of voice can affect confidence, participation and professional performance - especially for people who rely heavily on their voice.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 items-center">
                    <div className="relative w-full aspect-[4/3] md:col-span-1">
                        <ImageWithBackdrop
                            imageUrl={VoiceWhyMattersImage.src}
                            backdropColor="#E6C27A"
                            className="w-full h-full"
                            offset={14}
                            alt="Voice therapy supporting healthy vocal communication"
                        />
                    </div>

                    <div className="space-y-4 md:space-y-6 md:col-span-2">
                        <p className="text-base md:text-lg text-gray-700 font-poppins leading-relaxed">
                            Voice therapy helps individuals improve vocal quality, endurance and control while reducing strain and discomfort. With targeted support, people of all ages can develop healthier voice habits, restore vocal function and communicate with confidence.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}