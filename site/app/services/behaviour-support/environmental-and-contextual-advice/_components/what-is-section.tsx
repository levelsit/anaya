export default function WhatIsSection() {
    const supports = [
        "Environmental Assessment and Observation - We identify environmental and contextual factors that may be influencing behaviour, participation, or wellbeing.",
        "Individualised Environmental Strategies - Recommendations are tailored to the person’s needs, strengths, routines, and goals.",
        "Supportive Changes to Routines and Expectations - We help adjust routines, demands, and structures to reduce barriers and support engagement.",
        "Collaborative, Everyday Implementation - Strategies are designed to be practical and consistent across home, school, community, or supported living environments.",
        "Person-Centred and Evidence-Based Practice - Advice is informed by Positive Behaviour Support principles and focuses on meaningful, achievable change."
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-gradient-to-b from-white to-gray-50 text-center">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                <div className="mb-4">
                    <div className="inline-block  py-2 mb-4 rounded-t-lg">
                        <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold">
                            Our Approach: <span className="text-brand-light-purple">Practical Environmental Supports That Work</span>
                        </h2>
                        <p className="text-base text-center md:text-lg text-gray-800 font-poppins leading-relaxed max-w-4xl mx-auto">
                            We provide practical, proactive advice designed to improve participation, regulation, and wellbeing in everyday environments.
                        </p>
                    </div>
                </div>

                <p className="text-base text-center md:text-lg text-gray-800 font-poppins mb-8 md:mb-10 leading-relaxed max-w-4xl mx-auto">
                    Our approach is tailored, collaborative, and built for real-world implementation.
                </p>


                <ul className="space-y-3 md:space-y-4 mb-4 max-w-4xl mx-auto text-left">
                    {supports.map((support, index) => (
                        <li key={index} className="flex items-start gap-3">
                            <span className="text-brand-light-purple font-semibold flex-shrink-0 mt-1">•</span>
                            <p className="text-base md:text-lg text-gray-700 font-poppins leading-relaxed">
                                {support}
                            </p>
                        </li>
                    ))}
                </ul>

                <div className="bg-brand-dark-purple/5 border-l-4 border-brand-dark-purple p-6 md:p-8 rounded-r-lg">
                    <p className="text-base md:text-lg text-gray-800 font-poppins leading-relaxed">
                        Supports are developed with the person and their team to ensure recommendations are meaningful, achievable, and sustainable across settings.
                    </p>
                </div>
            </div>
        </section>
    );
}