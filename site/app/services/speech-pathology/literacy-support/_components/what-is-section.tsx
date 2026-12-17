export default function WhatIsSection() {
    const challenges = [
        "Understanding sounds and letters (phonological awareness)",
        "Reading accuracy, fluency and comprehension",
        "Spelling and written expression",
        "Spelling and written expression",
        "Applying literacy skills in learning and everyday tasks",
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-gradient-to-b from-white to-gray-50 text-center">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading with accent bar */}
                <div className="mb-4">
                    <div className="inline-block  py-2 mb-4 rounded-t-lg">
                        <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold">
                            What is <span className="text-brand-light-purple"> Literacy Support?</span>
                        </h2>
                    </div>
                </div>

                {/* Introductory Text */}
                <p className="text-base text-center md:text-lg text-gray-800 font-poppins mb-8 md:mb-10 leading-relaxed max-w-4xl mx-auto">
                    Literacy involves a range of skills, including:
                </p>

                {/* Challenges List */}
                <ul className="space-y-3 md:space-y-4 mb-4 max-w-md mx-auto text-left">
                    {challenges.map((challenge, index) => (
                        <li key={index} className="flex items-start gap-3">
                            <span className="text-brand-light-purple font-semibold flex-shrink-0 mt-1">•</span>
                            <p className="text-base md:text-lg text-gray-700 font-poppins leading-relaxed">
                                {challenge}
                            </p>
                        </li>
                    ))}
                </ul>

                {/* Concluding Paragraph */}
                <div className="bg-brand-dark-purple/5 border-l-4 border-brand-dark-purple p-6 md:p-8 rounded-r-lg">
                    <p className="text-base md:text-lg text-gray-800 font-poppins leading-relaxed">
                        Literacy difficulties may occur alongside language development challenges or learning differences and can impact academic progress and participation if left unsupported.
                        <br />
                        Speech pathologists are trained to assess the underlying language and sound-processing skills that support reading and writing development.
                    </p>
                </div>
            </div>
        </section>
    );
}