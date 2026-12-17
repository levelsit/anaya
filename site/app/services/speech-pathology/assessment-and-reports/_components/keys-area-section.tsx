"use client";

import KeysAreaCard from "@/components/keys-area-card";

interface KeyArea {
    title: string;
    description: string;
}

export default function KeysAreaSection() {
    const keyAreas: KeyArea[] = [
        {
            title: "Speech & Articulation Assessments",
            description: "Assessing clarity, sound production and intelligibility.",
        },
        {
            title: "Language Assessments (Receptive & Expressive)",
            description: "Evaluating understanding, expression and language processing.",
        },
        {
            title: "Social Communication Assessments",
            description: "Assessing interaction skills, pragmatic language and social understanding.",
        },
        {
            title: "Fluency Assessments",
            description: "Evaluating stuttering and speech flow patterns.",
        },
        {
            title: "Voice Assessments",
            description: "Assessing vocal quality, endurance and functional voice use.",
        },
        {
            title: "Literacy Assessments",
            description: "Assessing reading, spelling, writing and language-based literacy skills.",
        },
        {
            title: "Functional Communication Assessments",
            description: "Evaluating communication skills in everyday life, education or work contexts.",
        },
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-purple-50">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                <div className="mb-8 md:mb-12">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold text-brand-dark-purple mb-4">
                        Speech Pathology Assessments <span className="text-brand-light-purple">We Provide</span>
                    </h2>
                    <p className="text-base md:text-lg text-gray-700 font-poppins leading-relaxed max-w-4xl">
                        We offer a wide range of speech pathology assessments for children, adolescents and adults, tailored to individual needs and goals.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    {keyAreas.map((area, index) => (
                        <KeysAreaCard key={index} title={area.title} description={area.description} />
                    ))}
                </div>
            </div>
        </section>
    );
}
