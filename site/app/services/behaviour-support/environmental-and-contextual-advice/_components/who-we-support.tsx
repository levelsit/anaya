export default function WhoWeSupport() {
    const keyAreas = [
        "Environmental Adjustments - Identifying changes to physical spaces that can support comfort, access, and participation.",
        "Routine and Transition Supports - Strategies to support predictability, reduce stress, and improve transitions.",
        "Sensory and Contextual Considerations - Addressing sensory demands and contextual factors that may impact regulation or behaviour.",
        "Visual Supports and Structure - Using structure, cues, and supports to increase understanding and independence.",
        "Task and Demand Modifications - Adjusting expectations or task demands to better support participation and success.",
        "Consistency Across Settings - Supporting shared strategies across families, carers, schools, and support teams."
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-gradient-to-b from-gray-50 to-white text-center">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                <div className="mb-8 md:mb-12">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold text-brand-dark-purple">
                        Key Areas <span className="text-brand-light-purple">We Support</span>
                    </h2>
                </div>

                <p className="text-base md:text-lg text-gray-800 font-poppins mb-10 md:mb-12 leading-relaxed max-w-4xl mx-auto">
                    We focus on practical environmental and contextual changes that support comfort, participation, and positive everyday outcomes.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-10 md:mb-12 max-w-5xl mx-auto">
                    <div className="text-left">
                        <h3 className="text-xl md:text-2xl font-montserrat font-semibold text-brand-dark-purple mb-4 md:mb-6">
                            Environment and Routine Supports
                        </h3>
                        <ul className="space-y-3 md:space-y-4">
                            {keyAreas.slice(0, 3).map((area, index) => (
                                <li key={index} className="flex items-start gap-3">
                                    <span className="text-brand-light-purple font-semibold flex-shrink-0 mt-1">•</span>
                                    <p className="text-base md:text-lg text-gray-700 font-poppins leading-relaxed">
                                        {area}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="text-left">
                        <h3 className="text-xl md:text-2xl font-montserrat font-semibold text-brand-dark-purple mb-4 md:mb-6">
                            Participation and Team Supports
                        </h3>
                        <ul className="space-y-3 md:space-y-4">
                            {keyAreas.slice(3).map((area, index) => (
                                <li key={index} className="flex items-start gap-3">
                                    <span className="text-brand-light-purple font-semibold flex-shrink-0 mt-1">•</span>
                                    <p className="text-base md:text-lg text-gray-700 font-poppins leading-relaxed">
                                        {area}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <p className="text-base md:text-lg text-gray-800 font-poppins leading-relaxed max-w-4xl mx-auto">
                    Recommendations are individualised and designed to be realistic across home, school, community, and supported living environments.
                </p>
            </div>
        </section>
    );
}