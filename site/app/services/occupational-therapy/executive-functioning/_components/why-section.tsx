import Image from "next/image";
import EfWhyMattersImage from "@/assets/images/services/ot/subservice-ot-why-ef-matters.webp";

export default function WhySection() {
    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Main Heading */}
                <div className="mb-6 text-center text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-2">
                        <span className="text-brand-dark-purple">Why Executive</span>
                        <br />
                        <span className="text-brand-light-purple">Functioning Matters</span>
                    </h2>
                </div>

                {/* Introductory Paragraph */}
                <p className="text-base md:text-lg text-gray-700 font-poppins mb-8 md:mb-12 leading-relaxed">
                    Executive functioning skills enable individuals to plan, organise, initiate, and complete tasks, manage time, regulate emotions, and adapt to change. These skills underpin participation and independence across daily living, education, work, and community life.
                </p>

                {/* Two Column Layout */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 items-center">
                    {/* Left Column - Image with Yellow Backdrop */}
                    <div className="relative w-full aspect-[4/3] md:col-span-1 rounded-xl overflow-hidden">
                        <Image
                            src={EfWhyMattersImage.src}
                            alt="Executive functioning for independence in daily life, education, and work"
                            fill
                            className="object-cover rounded-xl"
                            loading="lazy"
                            unoptimized={true}
                        />
                    </div>

                    {/* Right Column - Text Content */}
                    <div className="space-y-4 md:space-y-6 md:col-span-2">
                        <p className="text-base md:text-lg text-gray-700 font-poppins leading-relaxed">
                            When executive functioning is impacted — whether due to neurodiversity, neurological conditions, mental health challenges, injury, or life transitions — individuals may experience difficulties with organisation, attention, emotional regulation, task initiation, and follow-through. Occupational therapy provides practical, goal-focused support to strengthen executive functioning and improve everyday performance.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}