
import KidPlayingBricks from "@/assets/images/services/kid-playing-bricks.webp";
import ImageWithBackdrop from "@/components/image-back-drop";

export default function WhySection() {
    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Main Heading */}
                <div className="mb-6 text-center text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-2">
                        <span className="text-brand-dark-purple">Why Assistive Technology and Mobility Aids</span>
                        <br  />
                        <span className="text-brand-light-purple">Matter</span>
                    </h2>
                </div>

                {/* Introductory Paragraph */}
                <p className="text-base md:text-lg text-gray-700 font-poppins mb-8 md:mb-12 leading-relaxed">
                    Assistive technology and mobility aids play a critical role in supporting safe movement, functional independence, and participation in everyday life. When appropriately prescribed, these supports can reduce risk of injury, improve confidence, and enable individuals to engage more fully in home, school, work, and community environments.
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
                            alt="Assistive technology and mobility aids supporting independence"
                        />
                    </div>

                    {/* Right Column - Text Content */}
                    <div className="space-y-4 md:space-y-6 md:col-span-2">
                        <p className="text-base md:text-lg text-gray-700 font-poppins leading-relaxed">
                            Physiotherapy-led assessment and prescription ensure that assistive technology and mobility aids are clinically appropriate, correctly fitted, and aligned with individual goals. Structured support helps prevent misuse, supports long-term function, and ensures equipment adapts as needs change over time.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}