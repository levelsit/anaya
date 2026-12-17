import Image from "next/image";
import GraduateProgramDiagram from "@/assets/images/careers/graduate-program-diagram.webp";

export default function PathWayToMasterySection() {
    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                <div className="text-center mb-8 md:mb-12">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-montserrat font-semibold text-brand-dark-purple mb-6">
                        Pathway To Mastery
                    </h2>
                    <p className="text-base md:text-lg text-gray-600 font-poppins leading-relaxed max-w-4xl mx-auto">
                        Embark on a two-year journey with us. Harness mentorship, specialisation, and leadership to excel in allied health. Build foundational skills, explore passions, and emerge as an allied health expert. Your pathway to professional excellence starts now.
                    </p>
                </div>

                <div className="w-full flex justify-center">
                    <div className="w-full max-w-6xl">
                        <Image
                            src={GraduateProgramDiagram.src}
                            alt="Pathway to Mastery - Two-year journey timeline showing milestones from 1-3 months to 2 years"
                            width={1200}
                            height={800}
                            className="w-full h-auto rounded-xl"
                            loading="lazy"
                            unoptimized={true}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}