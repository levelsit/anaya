export default function WhatIsSection() {
    const challenges = [
        "Start, maintain and end conversations",
        "Take turns and stay on topic",
        "Understand social rules and expectations",
        "Interpret body language, facial expressions and tone of voice",
        "Adjust communication for different people and situations ",
        "Understand implied meaning, humour or figurative language "
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-gradient-to-b from-white to-gray-50 text-center">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading with accent bar */}
                <div className="mb-4">
                    <div className="inline-block  py-2 mb-4 rounded-t-lg">
                        <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold">
                            What is <span className="text-brand-light-purple"> Social Communication Skills?</span>
                        </h2>
                    </div>
                </div>

                <p className="text-base text-center md:text-lg text-gray-800 font-poppins mb-8 md:mb-10 leading-relaxed max-w-4xl mx-auto">
                Social communication refers to how we use verbal and non-verbal communication to interact with others. This includes the ability to: 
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
                    Difficulties with social communication can impact relationships, learning, work and participation in everyday activities. 
                    </p>
                </div>
            </div>
        </section>
    );
}