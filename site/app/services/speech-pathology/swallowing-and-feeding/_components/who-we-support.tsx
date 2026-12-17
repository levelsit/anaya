export default function WhoWeSupport() {
    const childrenChallenges = [
        "Feeding difficulties in infancy or early childhood",
        "Difficulty transitioning to solids or textured foods",
        "Restricted food preferences or mealtime stress",
        "Swallowing difficulties impacting nutrition or growth",
    ];

    const adultsChallenges = [
        "Swallowing difficulties following stroke, brain injury or neurological conditions",
        "Changes in swallowing related to illness, ageing or medical treatment ",
        "Difficulties eating or drinking safely or comfortably",
        "Swallowing challenges affecting independence or quality of life"
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-gradient-to-b from-gray-50 to-white text-center">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold text-brand-dark-purple">
                        Who We <span className="text-brand-light-purple"> Support</span>
                    </h2>
                </div>

                {/* Introductory Text */}
                <p className="text-base md:text-lg text-gray-800 font-poppins mb-10 md:mb-12 leading-relaxed max-w-4xl mx-auto">
                    Our <span className="font-semibold text-brand-light-purple">swallowing and feeding services </span>support individuals across the lifespan.
                </p>

                {/* Two Column Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-10 md:mb-12 max-w-5xl mx-auto">
                    {/* Children Column */}
                    <div className="text-left">
                        <h3 className="text-xl md:text-2xl font-montserrat font-semibold text-brand-dark-purple mb-4 md:mb-6">
                            Infants & Children
                        </h3>
                        <ul className="space-y-3 md:space-y-4">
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

                    {/* Adolescents & Adults Column */}
                    <div className="text-left">
                        <h3 className="text-xl md:text-2xl font-montserrat font-semibold text-brand-dark-purple mb-4 md:mb-6">
                            Adolescents & Adults
                        </h3>
                        <ul className="space-y-3 md:space-y-4">
                            {adultsChallenges.map((challenge, index) => (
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
                    We work collaboratively with families, carers, medical professionals and other allied health providers to ensure coordinated and safe care.
                </p>
            </div>
        </section>
    );
}