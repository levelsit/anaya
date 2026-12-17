"use client";

import ServiceFeatureCard from "@/components/service-feature-card";
import NeuroAffirmingImage from "@/assets/images/services/dt/dietetics-neuroaffirming-thumbnail.webp";
import MentalHealthImage from "@/assets/images/services/dt/dietetics-mental-health-thumbnail.webp";
import MetabolicHealthImage from "@/assets/images/services/dt/dietetics-metabolic-thumbnail.webp";
import GutHealthImage from "@/assets/images/services/dt/dietetics-gut-thumbnail.webp";
import MalnutritionImage from "@/assets/images/services/dt/dietetics-malnutrition-thumbnail.webp";
import PediatricNutritionImage from "@/assets/images/services/dt/dietetics-pediatric-thumbnail.webp";
import PracticalMealImage from "@/assets/images/services/dt/dietetics-practical-meal-thumbnail.webp";
import MealtimeImage from "@/assets/images/services/dt/dietetics-mealtime-thumbnail.webp";
import NutritionEducationImage from "@/assets/images/services/dt/dietetics-nutrition-education-thumbnail.webp";

export default function ServiceFeaturesSection() {
  const features = [
    {
      title: "Neuro-affirming nutrition support",
      description:
        "Individualised, sensory-aware nutrition strategies that respect neurodiversity and support safe, comfortable, and sustainable eating habits.",
      image: NeuroAffirmingImage,
      imageAlt: "Neuro-affirming nutrition support",
      link: "#"
    },
    {
      title: "Mental health–informed nutrition care",
      description:
        "Compassionate nutrition support that considers the connection between food, mood, and wellbeing to help build energy, routine, and self-care.",
      image: MentalHealthImage,
      imageAlt: "Mental health–informed nutrition care",
      link: "#"
    },
    {
      title: "Metabolic health and weight management",
      description:
        "Evidence-based guidance to support metabolic conditions through realistic, sustainable lifestyle changes — not restrictive diets.",
      image: MetabolicHealthImage,
      imageAlt: "Metabolic health and weight management",
      link: "#"
    },
    {
      title: "Gut and digestive health",
      description:
        "Practical strategies to manage digestive concerns such as reflux, IBS, food intolerances, and gut discomfort to improve daily comfort and confidence with food.",
      image: GutHealthImage,
      imageAlt: "Gut and digestive health",
      link: "#"
    },
    {
      title: "Malnutrition and nourishment support",
      description:
        "Targeted plans to improve intake, strength, and energy levels, including support with supplements and high-energy, high-protein options when needed.",
      image: MalnutritionImage,
      imageAlt: "Malnutrition and nourishment support",
      link: "#"
    },
    {
      title: "Paediatric nutrition",
      description:
        "Family-centred nutrition care to support growth, development, and positive mealtime experiences for children and young people.",
      image: PediatricNutritionImage,
      imageAlt: "Paediatric nutrition",
      link: "#"
    },
    {
      title: "Practical meal planning and everyday food strategies",
      description:
        "Simple, achievable approaches to shopping, preparing, and organising meals that fit your routine, preferences, and budget.",
      image: PracticalMealImage,
      imageAlt: "Practical meal planning and everyday food strategies",
      link: "#"
    },
    {
      title: "Mealtime structure, routines, and feeding support",
      description:
        "Support to build consistent mealtime patterns, reduce stress around eating, and create calm, enjoyable food environments.",
      image: MealtimeImage,
      imageAlt: "Mealtime structure, routines, and feeding support",
      link: "#"
    },
    {
      title: "Nutrition education, skill-building, and support worker training",
      description:
        "Interactive education and hands-on training to build confidence, independence, and shared knowledge for participants, families, and support teams.",
      image: NutritionEducationImage,
      imageAlt: "Nutrition education, skill-building, and support worker training",
      link: "#"
    },
  ];

  return (
    <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
      <div className="mx-auto px-4 max-w-7xl">
        {/* Header Section */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-montserrat font-semibold text-gray-800 mb-4">
            What can your{" "}
            <span className="text-primary-500">Dietitian</span> help
            you with?
          </h2>
          <p className="text-base md:text-lg text-brand-lighter-purple font-poppins max-w-3xl mx-auto leading-relaxed">
            Whether you're looking for paediatric, teen or adult Dietetics, our practitioners can help guide you.
          </p>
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
              link={feature.link}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
