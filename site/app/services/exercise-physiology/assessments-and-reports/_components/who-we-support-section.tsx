export default function WhoWeSupportSection() {
    const assessments = [
        "Initial Exercise Physiology Assessment",
        "Functional capacity & movement assessments",
        "Cardiometabolic & chronic condition assessments",
        "Mental health & wellbeing assessments",
        "Paediatric & adolescent assessments",
        "Return-to-work / functional capacity evaluations"
    ];


    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-gradient-to-b from-gray-50 to-white text-center">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold text-brand-dark-purple">
                        Exercise Physiology <span className="text-brand-light-purple"> Assessments We Provide </span>
                    </h2>
                </div>

                {/* Introductory Text */}
                <p className="text-base md:text-lg text-gray-800 font-poppins mb-10 md:mb-12 leading-relaxed max-w-4xl mx-auto">
                Assessments designed to understand the whole person, not just the condition, so your care is safe, personalised, and effective. 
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
            </div>
        </section>
    );
}