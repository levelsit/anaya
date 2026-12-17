export default function WhatIsSection() {

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-gradient-to-b from-white to-gray-50 text-center">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading with accent bar */}
                <div className="mb-4">
                    <div className="inline-block  py-2 mb-4 rounded-t-lg">
                        <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold">
                            What is <span className="text-brand-light-purple">Augmentative & Alternative Communication (AAC)?</span>
                        </h2>
                    </div>
                </div>

                <p className="text-base text-center md:text-lg text-gray-800 font-poppins mb-8 md:mb-10 leading-relaxed max-w-4xl mx-auto">

                    Augmentative and Alternative Communication (AAC) includes a range of tools, systems and strategies that support communication for people who have difficulty using spoken language. AAC can supplement speech or be used as a primary form of communication, empowering individuals to communicate in ways that work best for them.

                </p>
                <p className="text-base text-center md:text-lg text-gray-800 font-poppins mb-8 md:mb-10 leading-relaxed max-w-4xl mx-auto">
                    AAC supports communication across everyday environments and can be used by people of all ages.
                </p>

            </div>
        </section>
    );
}