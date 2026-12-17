
import KidPlayingBricks from "@/assets/images/services/kid-playing-bricks.webp";
import ImageWithBackdrop from "@/components/image-back-drop";

export default function WhySection() {
    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Main Heading */}
                <div className="mb-6 text-center text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-2">
                        <span className="text-brand-dark-purple">Why Strength, Fitness & Conditioning Programs{""}</span>
                        <span className="text-brand-light-purple">Matter</span>
                    </h2>
                </div>

                {/* Introductory Paragraph */}
                <p className="text-base md:text-lg text-gray-700 font-poppins mb-8 md:mb-12 leading-relaxed">
                    Strength, fitness and conditioning form the foundation of physical health, functional independence and quality of life. Whether you're returning from injury, managing a chronic condition, or striving to improve performance, a structured and personalised strength program helps unlock your potential and reduce future risk of injury or decline.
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
                            alt="Child playing with colorful building blocks"
                        />
                    </div>

                    {/* Right Column - Text Content */}
                    <div className="space-y-4 md:space-y-6 md:col-span-2">
                        <p className="text-base md:text-lg text-gray-700 font-poppins leading-relaxed">
                            Exercise physiology approaches strengthen muscles, improve cardiovascular conditioning and enhance movement efficiency. By combining expert assessment with tailored programming, you'll build confidence, improve everyday performance, and experience sustainable progress — not one-size-fits-all workouts that don't fit your goals.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}