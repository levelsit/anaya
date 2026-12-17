"use client";

import ServiceFeatureCard from "@/components/service-feature-card";
import ServiceFeatureImage from "@/assets/images/services/service-feature-sample.webp";

export default function ServiceFeaturesSection() {
    const features = [
        {
            title: "Evidence-Based Approach",
            description: "Focusing on capacity building and evidence-based approaches to meet goals in your child's environment.",
            image: ServiceFeatureImage,
            imageAlt: "Evidence-Based Approach",
        },
        {
            title: "Collaborative Care",
            description: "Working together with you to understand your child's development and needs. Capacity building with your child's adults to build their skills to support your child's needs and goals in all their environments.",
            image: ServiceFeatureImage,
            imageAlt: "Collaborative Care",
        },
        {
            title: "Coordinated Communication",
            description: "Having a primary point of contact allows for smoother communication.",
            image: ServiceFeatureImage,
            imageAlt: "Coordinated Communication",
        },
        {
            title: "Time and Cost-Effective",
            description: "Reducing multiple appointments with multiple therapists, saving time and costs.",
            image: ServiceFeatureImage,
            imageAlt: "Time and Cost-Effective",
        },
        {
            title: "Family-Centred Care",
            description: "Empowering you to actively participate in your child's therapy and build a team around your child by focusing on the strengths and needs of your child and family",
            image: ServiceFeatureImage,
            imageAlt: "Family-Centred Care",
        },
        {
            title: "Building capacity",
            description: "Building the capacity of the people in your child's life in their naturalistic settings, from kindergarten to home and beyond.",
            image: ServiceFeatureImage,
            imageAlt: "Building capacity",
        },
        {
            title: "Holistic Approach",
            description: "Your key worker will collaborate across different disciplines to combine therapy strategies for comprehensive support.",
            image: ServiceFeatureImage,
            imageAlt: "Holistic Approach",
        },
        {
            title: "Personalised Plans",
            description: "Your key worker will develop a customised plan to address your child's specific goals and challenges, walking with you along your early intervention journey.",
            image: ServiceFeatureImage,
            imageAlt: "Personalised Plans",
        },
        {
            title: "Inclusive and Participatory Practice Engaging the Child in Natural Environments",
            description: "Providing education, information and support to services and community, advocating for and supporting inclusion.",
            image: ServiceFeatureImage,
            imageAlt: "Inclusive and Participatory Practice Engaging the Child in Natural Environments",
        },
    ];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 max-w-7xl">
                {/* Header Section */}
                <div className="text-center mb-12 md:mb-16">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold text-gray-800 mb-4">
                        The key worker model has{" "}
                        <span className="text-primary-500">numerous benefits</span> such as:
                    </h2>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-4">
                    {features.map((feature, index) => (
                        <ServiceFeatureCard
                            key={index}
                            title={feature.title}
                            description={feature.description}
                            image={feature.image}
                            imageAlt={feature.imageAlt}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
