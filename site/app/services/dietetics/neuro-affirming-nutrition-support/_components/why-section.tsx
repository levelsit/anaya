
import KidPlayingBricks from "@/assets/images/services/kid-playing-bricks.webp";
import ImageWithBackdrop from "@/components/image-back-drop";

export default function WhySection() {
    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Main Heading */}
                <div className="mb-6 text-center text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-2">
                        <span className="text-brand-dark-purple">Why Neuro-Affirming Nutrition Support</span>
                        <br  />
                        <span className="text-brand-light-purple">Helps</span>
                    </h2>
                </div>

                {/* Introductory Paragraph */}
                <p className="text-base md:text-lg text-gray-700 font-poppins mb-8 md:mb-12 leading-relaxed">
                    Traditional nutrition advice often assumes one "right" way to eat, plan, shop, and cook, which can unintentionally exclude neurodivergent people. For individuals with ADHD, autism spectrum disorder, sensory differences, or similar experiences, this approach can lead to shame, burnout, or disengagement from care.
                </p>

                {/* Two Column Layout */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 items-center">
                    {/* Left Column - Image with Yellow Backdrop */}
                    <div className="relative w-full aspect-[4/3] md:col-span-1">
                        <ImageWithBackdrop 
                            imageUrl={KidPlayingBricks.src} 
                            backdropColor="#E6C27A" 
                            className="w-full h-full"
                            offset={14}
                            alt="Neuro-affirming nutrition support"
                        />
                    </div>

                    {/* Right Column - Text Content */}
                    <div className="space-y-4 md:space-y-6 md:col-span-2">
                        <p className="text-base md:text-lg text-gray-700 font-poppins leading-relaxed">
                            Neuro-affirming nutrition support recognises that food choices are shaped by sensory needs, executive functioning, routines, access, and lived experience. Instead of forcing rigid rules, this approach meets you where you are, supporting nourishment, autonomy, and wellbeing without judgment.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}