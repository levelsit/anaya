export default function WhatIsSection() {
    const challenges = [
        "Understand instructions, questions or information",
        "Learn and use new words or concepts",
        "Form sentences and explain ideas clearly",
        "Participate in conversations and social interactions",
        "Engage effectively in learning, work or daily activities ",
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-gradient-to-b from-white to-gray-50 text-center">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading with accent bar */}
                <div className="mb-4">
                    <div className="inline-block  py-2 mb-4 rounded-t-lg">
                        <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold">
                            What is <span className="text-brand-light-purple"> Language Development?</span>
                        </h2>
                    </div>
                </div>

                <p className="text-base text-center md:text-lg text-gray-800 font-poppins mb-8 md:mb-10 leading-relaxed max-w-4xl mx-auto">
                    Language development refers to how we <strong> understand language (receptive language) </strong> and how we <strong> use language to express thoughts, ideas and needs (expressive language). </strong>
                </p>

                {/* Introductory Text */}
                <p className="text-base text-center md:text-lg text-gray-800 font-poppins mb-8 md:mb-10 leading-relaxed max-w-4xl mx-auto">


                    Difficulties with language development may affect a person's ability to:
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
                        Speech pathologists assess language skills and provide targeted therapy to support clearer, more confident communication.
                    </p>
                </div>
            </div>
        </section>
    );
}