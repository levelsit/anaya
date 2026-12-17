
import KidPlayingBricks from "@/assets/images/services/kid-playing-bricks.webp";
import ImageWithBackdrop from "@/components/image-back-drop";

export default function WhySection() {
    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Main Heading */}
                <div className="mb-6 text-center text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-2">
                        <span className="text-brand-dark-purple">Why Mindfulness and Relaxation Techniques</span>
                        <br  />
                        <span className="text-brand-light-purple">Matter</span>
                    </h2>
                </div>

                {/* Introductory Paragraph */}
                <p className="text-base md:text-lg text-gray-700 font-poppins mb-8 md:mb-12 leading-relaxed">
                    Stress, anxiety, and difficulty regulating emotions can significantly impact mental health, sleep, concentration, and overall wellbeing. Research shows that structured mindfulness and relaxation interventions can reduce physiological and psychological stress responses, improve attention, and support emotional regulation across all ages.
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
                            alt="Person practicing mindfulness and relaxation"
                        />
                    </div>

                    {/* Right Column - Text Content */}
                    <div className="space-y-4 md:space-y-6 md:col-span-2">
                        <p className="text-base md:text-lg text-gray-700 font-poppins leading-relaxed">
                            Implementing these techniques as part of a structured, evidence-informed program allows children, teens, and adults to manage stress proactively. Mindfulness and relaxation are not just "wellbeing practices"—they are clinically validated strategies that improve self-regulation, focus, and functional outcomes in daily life.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}