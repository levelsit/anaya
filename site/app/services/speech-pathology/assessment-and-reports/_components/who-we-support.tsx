export default function WhoWeSupport() {
    const assessments = [
        "Speech clarity and sound production",
        "Receptive and expressive language skills",
        "Social communication skills",
        "Fluency (e.g. stuttering)",
        "Voice",
        "Swallowing and feeding (where appropriate)",
        "Functional communication and participation"
    ];


    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-gradient-to-b from-gray-50 to-white text-center">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold text-brand-dark-purple">
                        Speech Pathology <span className="text-brand-light-purple"> Assessments We Provide </span>
                    </h2>
                </div>

                {/* Introductory Text */}
                <p className="text-base md:text-lg text-gray-800 font-poppins mb-10 md:mb-12 leading-relaxed max-w-4xl mx-auto">
                    Our <span className="font-semibold text-brand-light-purple">speech pathologist </span>complete a range of comprehensive assessments, which may include:
                </p>

                {/* Single Column Layout - Centered */}
                <div className="mb-10 md:mb-12 max-w-5xl mx-auto">
                    <ul className="space-y-3 md:space-y-4 inline-block text-left">
                        {assessments.map((assessment, index) => (
                            <li key={index} className="flex items-start gap-3">
                                <span className="text-brand-light-purple font-semibold flex-shrink-0 mt-1">•</span>
                                <p className="text-base md:text-lg text-gray-700 font-poppins leading-relaxed">
                                    {assessment}
                                </p>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Concluding Paragraph */}
                <p className="text-base md:text-lg text-gray-800 font-poppins leading-relaxed max-w-4xl mx-auto">
                    Assessments are individualised and may involve observation, interviews, standardised and non-standardised tools, and collaboration with families or support networks.
                </p>
            </div>
        </section>
    );
}