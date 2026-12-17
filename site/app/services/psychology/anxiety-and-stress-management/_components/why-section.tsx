
import KidPlayingBricks from "@/assets/images/services/kid-playing-bricks.webp";
import ImageWithBackdrop from "@/components/image-back-drop";

export default function WhySection() {
    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Main Heading */}
                <div className="mb-6 text-center text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-2">
                        <span className="text-brand-dark-purple">Why Anxiety and Stress Management</span>
                        <br  />
                        <span className="text-brand-light-purple">Matters</span>
                    </h2>
                </div>

                {/* Introductory Paragraph */}
                <p className="text-base md:text-lg text-gray-700 font-poppins mb-8 md:mb-12 leading-relaxed">
                    Anxiety and stress are more than just everyday worries—they can affect your sleep, relationships, work performance, and overall wellbeing. Left unmanaged, these feelings can escalate and impact every aspect of daily life.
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
                            alt="Person managing stress and anxiety"
                        />
                    </div>

                    {/* Right Column - Text Content */}
                    <div className="space-y-4 md:space-y-6 md:col-span-2">
                        <p className="text-base md:text-lg text-gray-700 font-poppins leading-relaxed">
                            Early intervention through evidence-based strategies can help you regain control, improve resilience, and build long-term coping skills.
                        </p>
                        <p className="text-base md:text-lg text-gray-700 font-poppins leading-relaxed">
                            With personalised support, you can reduce the physical and emotional toll of anxiety while learning practical tools for daily life.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}