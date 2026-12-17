export default function WhoUsesSection() {
    const childrenChallenges = [
        "Delayed language development",
        "Difficulty understanding instructions or questions",
        "Limited vocabulary or sentence structure",
        "Challenges explaining ideas or telling stories",
        "Language difficulties impacting learning or behaviour"
    ];

    const adultsChallenges = [
        "Ongoing language difficulties",
        "Language changes following stroke, brain injury or neurological conditions",
        "Difficulty understanding or expressing complex information",
        "Communication challenges affecting work, study or social participation"
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-gradient-to-b from-gray-50 to-white text-center">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-4 md:mb-4">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold text-brand-dark-purple">
                        Who Uses <span className="text-brand-light-purple"> AAC?</span>
                    </h2>
                </div>

                {/* Introductory Text */}
                <p className="text-base md:text-lg text-gray-800 font-poppins mb-4 md:mb-8 leading-relaxed max-w-4xl mx-auto">
                    AAC may support <span className="font-semibold text-brand-light-purple">indivuals who</span>
                </p>

                {/* Two Column Layout */}
                <div className="grid grid-cols-1 md:grid-cols-1 gap-8 md:gap-12 mb-10 md:mb-12 max-w-5xl mx-auto">
                    {/* Children Column */}
                    <div className="text-center">
                        <ul className="space-y-3 md:space-y-4 inline-block text-left">
                            {childrenChallenges.map((challenge, index) => (
                                <li key={index} className="flex items-start gap-3">
                                    <span className="text-brand-light-purple font-semibold flex-shrink-0 mt-1">•</span>
                                    <p className="text-base md:text-lg text-gray-700 font-poppins leading-relaxed">
                                        {challenge}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Concluding Paragraph */}
                <p className="text-base md:text-lg text-gray-800 font-poppins leading-relaxed max-w-4xl mx-auto">
                    AAC is not a “last resort” and does not prevent speech development. Instead, it supports communication access, participation and independence.
                </p>
            </div>
        </section>
    );
}