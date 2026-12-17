"use client";

import Image from "next/image";
import { ClipboardCheck, Search, Building2, HeartHandshake } from "lucide-react";
import SkillOurApproachImage from "@/assets/images/services/ot/subservice-ot-skill-development-our-approach.webp";
import ApproachCard from "@/components/approach-card";

export default function OurApproachSection() {
    const approaches = [
        {
            icon: ClipboardCheck,
            title: "Comprehensive Assessment & Individualised Planning",
            description: "We begin with a thorough assessment of the client’s strengths, needs, goals, and daily environments. This may include self-care, productivity, leisure, motor skills, cognitive functioning, emotional regulation, sensory processing, and participation in daily routines. From this assessment, our occupational therapists develop a personalised plan focused on meaningful and achievable goals."
        },
        {
            icon: Search,
            title: "Evidence-Based, Functional Intervention",
            description: "Our interventions are grounded in best-practice research and delivered through practical, real-life activities. Therapy focuses on building skills in ways that are relevant, transferable, and sustainable in everyday environments."
        },
        {
            icon: Building2,
            title: "Collaborative, Client-Centred Practice",
            description: "Clients are active partners in therapy. We work collaboratively with individuals, families, carers, and relevant supports to ensure strategies are practical and aligned with personal goals. Where appropriate, we liaise with other professionals, workplaces, schools, or community services."
        },
        {
            icon: HeartHandshake,
            title: "Supporting Independence Across Environments ",
            description: "We support skill development across a range of settings — home, work, education, and community — helping clients build confidence, manage routines, and overcome challenges that impact daily functioning."
        }
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Heading */}
                <div className="mb-8 md:mb-12 text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold mb-4">
                        <span className="text-brand-light-purple">Our Approach:</span>{" "}
                        <span className="text-brand-dark-purple">Individualised Support for Everyday Function</span>
                    </h2>
                </div>

                {/* Single Grid: Image and 4 Approach Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {/* Main Image - spans 2 columns on desktop */}
                    <div className="md:col-span-2">
                        <div className="relative w-full aspect-[8/3] rounded-xl overflow-hidden">
                            <Image
                                src={SkillOurApproachImage.src}
                                alt="Occupational therapist supporting skill development in everyday settings"
                                fill
                                className="object-cover rounded-xl"
                                loading="lazy"
                                unoptimized={true}
                            />
                        </div>
                    </div>

                    {approaches.map((approach, index) => (
                        <ApproachCard
                            key={index}
                            icon={approach.icon}
                            title={approach.title}
                            description={approach.description}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}