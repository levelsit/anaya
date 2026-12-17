import Image from "next/image";
import EisWhySchoolReadinessImage from "@/assets/images/services/ot/subservice-ot-eis-why-school-readiness.webp";

export default function WhySection() {
    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Main Heading */}
                <div className="mb-6 text-center text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-2">
                        <span className="text-brand-dark-purple">Why School Readiness Matters &</span>
                        <br  />
                        <span className="text-brand-light-purple"> How Early Intervention Helps</span>
                    </h2>
                </div>

                {/* Introductory Paragraph */}
                <p className="text-base md:text-lg text-gray-700 font-poppins mb-8 md:mb-12 leading-relaxed">
                    Starting school is a major milestone in your child's life — and being ready means more than knowing letters or numbers. It means being confident in communication, able to engage with peers, follow routines, manage transitions, and participate in the classroom environment
                </p>

                {/* Two Column Layout */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 items-center">
                    {/* Left Column - Image with Yellow Backdrop */}
                    <div className="relative w-full aspect-[4/3] md:col-span-1 rounded-xl overflow-hidden">
                        <Image
                            src={EisWhySchoolReadinessImage.src}
                            alt="Child in an early learning or school readiness setting"
                            fill
                            className="object-cover rounded-xl"
                            loading="lazy"
                            unoptimized={true}
                        />
                    </div>

                    {/* Right Column - Text Content */}
                    <div className="space-y-4 md:space-y-6 md:col-span-2">
                        <p className="text-base md:text-lg text-gray-700 font-poppins leading-relaxed">
                            Research shows that children who begin school with strong foundation skills have better outcomes in learning, social-emotional development and lifelong wellbeing.
                        </p>
                        <p className="text-base md:text-lg text-gray-700 font-poppins leading-relaxed">
                            Early intervention supports children who may be experiencing developmental delays or who would benefit from targeted support to build these foundational skills. By identifying needs early and partnering with families, we help children flourish as they enter school.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}