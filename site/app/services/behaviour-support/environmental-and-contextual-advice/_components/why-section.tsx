
import KidPlayingBricks from "@/assets/images/services/kid-playing-bricks.webp";
import ImageWithBackdrop from "@/components/image-back-drop";

export default function WhySection() {
    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                <div className="mb-6 text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-2 text-brand-dark-purple">
                        Why Environmental and Contextual Advice Matter
                    </h2>
                </div>

                <p className="text-base md:text-lg text-gray-700 font-poppins mb-6 leading-relaxed">
                    Behaviour is often influenced by more than the individual: physical environments, routines, sensory demands, and social expectations can all affect participation and wellbeing. Without the right supports in place, everyday environments can unintentionally create stress, barriers, or increase behaviours of concern.
                </p>
                <p className="text-base md:text-lg text-gray-700 font-poppins mb-8 md:mb-12 leading-relaxed">
                    Environmental and Contextual Advice provides practical, proactive guidance to adjust those factors, helping create more supportive settings that promote regulation, engagement, independence, and positive everyday outcomes.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 items-center">
                    <div className="relative w-full aspect-[4/3] md:col-span-1">
                        <ImageWithBackdrop
                            imageUrl={KidPlayingBricks.src}
                            backdropColor="#E6C27A"
                            className="w-full h-full"
                            offset={14}
                            alt="Child playing with colorful building blocks"
                        />
                    </div>
                    <div className="space-y-4 md:space-y-6 md:col-span-2">
                        <p className="text-base md:text-lg text-gray-700 font-poppins leading-relaxed">
                            We work with individuals and support networks to create practical environmental changes that can be used consistently across home, school, community, and supported living settings.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}