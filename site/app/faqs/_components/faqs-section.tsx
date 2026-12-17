"use client";

import { useState } from "react";
import Link from "next/link";
import { FAQ } from "@/components/faqs-section";
import FAQsAccordion from "./faqs-accordion";
import CategoriesNav from "./categories-nav";

export interface FAQCategory {
    id: string;
    name: string;
}

const categories: FAQCategory[] = [
    { id: "general", name: "General" },
    { id: "services", name: "Services" },
    { id: "referrals", name: "Referrals & Appointments" },
    { id: "ndis", name: "NDIS & Funding" },
    { id: "sessions", name: "Therapy Sessions" },
];

const allFAQs: Record<string, FAQ[]> = {
    general: [
        {
            id: "1",
            question: "What is allied health and how can it help my child?",
            answer: "Allied Health covers therapies like Occupational Therapy, Speech Pathology, Psychology, Physiotherapy, and more. We provide these services to support people of all ages to improve communication, independence and overall wellbeing in everyday life."
        },
        {
            id: "8",
            question: "What ages do you cater to?",
            answer: "We work with participants of all ages — from young children through to adults. Our allied health professionals support people across every stage of life.",
        },
    ],
    services: [
        {
            id: "2",
            question: "Which allied health services do you provide?",
            answer: "Anaya Therapy provides a full range of allied health services in Australia across the lifespan. Our team includes Occupational Therapists, Speech Pathologists, Psychologists, Behaviour Support Practitioners, Physiotherapists, and Exercise Physiologists and Allied Health Assistants.",
        },
        {
            id: "9",
            question: "I'm already working with another therapist — can I still access Anaya Therapy services?",
            answer: "Absolutely. We're happy to collaborate with your existing allied health providers, schools or medical professionals. Our aim is to deliver consistent support that aligns with your NDIS plan and therapy goals.",
        },
    ],
    referrals: [
        {
            id: "3",
            question: "How do I book an appointment or make a referral?",
            answer: (
                <div>
                    <p className="mb-3">You can book or refer in one of three ways:</p>
                    <ul className="list-disc list-inside space-y-2 mb-3 ml-4">
                        <li>Complete our online <Link href="/refer-now" className="text-brand-light-purple hover:underline">Refer Now</Link> form</li>
                        <li>Call us on <a href="tel:1300555000" className="text-brand-light-purple hover:underline">1300 555 000</a></li>
                        <li>Email <a href="mailto:hello@anayatherapy.com.au" className="text-brand-light-purple hover:underline">hello@anayatherapy.com.au</a></li>
                    </ul>
                    <p>Once we receive your referral, our intake team will contact you to guide you through accessing allied health services through the NDIS or privately.</p>
                </div>
            ),
        },
    ],
    ndis: [
        {
            id: "4",
            question: "Are your services only for people with NDIS plans?",
            answer: "No. While Anaya Therapy is a registered NDIS provider in Australia, we also support private clients and accept referrals through Medicare where eligible, as well as private payment options.",
        },
        {
            id: "5",
            question: "What is the NDIS, and how does it work?",
            answer: (
                <div>
                    <p className="mb-3">
                        The National Disability Insurance Scheme (NDIS) is Australia's system of funding supports for people with disability. The NDIS provides funding for services like therapy, assessments, and daily living supports to help participants achieve their goals and build independence.
                    </p>
                    <p>
                        To find out more about the NDIS and how to apply for an NDIS plan, please visit:{" "}
                        <a href="https://www.ndis.gov.au/" target="_blank" rel="noopener noreferrer" className="text-brand-light-purple hover:underline">
                            https://www.ndis.gov.au/
                        </a>
                    </p>
                </div>
            ),
        },
        {
            id: "10",
            question: "What types of NDIS plans do you work with?",
            answer: "We support self-managed, plan-managed, and NDIA-managed NDIS participants. Our team can help you understand how to use your NDIS funding to access our allied health services.",
        },
    ],
    sessions: [
        {
            id: "6",
            question: "What does a therapy session look like and how long is it?",
            answer: "Therapy sessions are personalised to your needs and goals. Most run for 30 to 60 minutes and may involve assessments, hands-on therapy, practical activities, or strategy discussions with your therapist.",
        },
        {
            id: "7",
            question: "Do you provide therapy at home, in school, or in the community?",
            answer: "Yes. Our therapists deliver mobile allied health services at home, school, or in the community. We also offer in-clinic appointments and telehealth therapy across Australia.",
        },
        {
            id: "11",
            question: "Telehealth — does it actually work?",
            answer: (
                <div>
                    <p className="mb-4">Yes! Telehealth is a proven, effective way to deliver therapy online. Our clients achieve great results through Telehealth, with the same quality care and outcomes as in-person sessions. Therapists use interactive tools, digital resources, and coaching strategies to make sessions engaging and practical — whether you're at home, school, or work.</p>
                    {/* <div className="mt-4 aspect-video w-full max-w-2xl">
                        <iframe
                            width="100%"
                            height="100%"
                            src="https://www.youtube.com/embed/LnKqryoPOK8"
                            title="Telehealth Video"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="rounded-lg"
                        ></iframe>
                    </div> */}
                </div>
            ),
        },
        {
            id: "12",
            question: "How does Telehealth work?",
            answer: "Telehealth sessions are delivered via secure video conferencing. You'll receive a link before your appointment — simply click to join at your scheduled time. Your therapist will guide you through each activity or discussion, just like a face-to-face session, but online.",
        },
        {
            id: "13",
            question: "Which services can I access via telehealth?",
            answer: "Most of our allied health services are available through telehealth, including Occupational Therapy, Speech Pathology, Psychology, Behaviour Support, and Key Worker. Your therapist will help determine if telehealth is suitable for your needs.",
        },
        {
            id: "14",
            question: "Is telehealth effective for children?",
            answer: "Yes! Telehealth can be a great way for children to engage in therapy within their familiar environment at home. Our therapists use interactive tools, games, and parent coaching to keep sessions fun, practical, and goal-focused.",
        },
        {
            id: "15",
            question: "What are the benefits of telehealth?",
            answer: "Telehealth offers flexibility and convenience — you can attend sessions without travel time, even from rural or remote areas. It also helps maintain therapy continuity when face-to-face sessions aren't possible.",
        },
        {
            id: "16",
            question: "Can I join via my mobile instead of a laptop?",
            answer: "Yes! You can join Telehealth sessions using a mobile phone, tablet, or laptop — whatever works best for you. Just make sure your device has a camera, microphone, and stable internet connection.",
        },
        {
            id: "17",
            question: "How do I prepare for a telehealth appointment?",
            answer: (
                <div>
                    <p className="mb-3">Before your session, make sure you have:</p>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                        <li>A quiet space with minimal distractions</li>
                        <li>A reliable internet connection</li>
                        <li>A computer, tablet or smartphone with a camera and microphone</li>
                    </ul>
                    <p className="mt-3">Your therapist will email a link and guide you through connecting to the session.</p>
                </div>
            ),
        },
        {
            id: "18",
            question: "Will I get assistance with setup?",
            answer: "Absolutely. Our team will help you get set up before your first session. We'll provide easy instructions and can even do a quick test call to make sure everything runs smoothly.",
        },
        {
            id: "19",
            question: "If I run into technical issues, will my session be charged or rescheduled?",
            answer: "If technical issues prevent your session from going ahead, we'll work with you to reschedule at no cost. If a session is interrupted partway, your therapist will determine the best option — to continue, extend, or reschedule — so you don't miss out on support.",
        },
        {
            id: "20",
            question: "Is telehealth covered by the NDIS or private funding?",
            answer: "Yes. Depending on your eligibility and funding arrangements, telehealth sessions may be accessed through the NDIS, Medicare, or private funding options.",
        },
        {
            id: "21",
            question: "Can I mix telehealth and in-person sessions?",
            answer: "Absolutely. Many of our clients combine telehealth and in-person sessions to best suit their schedule and therapy goals. We'll work with you to create a flexible plan that fits your needs.",
        },
    ],
};

export default function CategorizedFAQsSection() {
    const [selectedCategory, setSelectedCategory] = useState<string>("general");

    const currentFAQs = allFAQs[selectedCategory] || [];

    return (
        <section className="w-full py-12 md:py-16 lg:py-20 bg-white">
            <div className="mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
                {/* Header */}
                <div className="mb-8 md:mb-12 text-center">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold font-montserrat text-brand-dark-purple mb-4">
                        Frequently Asked <span className="text-brand-light-purple">Questions</span>
                    </h2>
                    <p className="text-base md:text-lg text-gray-600 font-poppins max-w-3xl text-center mx-auto">
                        Here are some of the most common questions families ask us, answered simply and clearly to help you get started with confidence.
                    </p>
                </div>

                {/* Two Column Layout */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8">
                    {/* Left Column - Categories */}
                    <div className="md:col-span-1">
                        <CategoriesNav
                            categories={categories}
                            selectedCategory={selectedCategory}
                            onCategorySelect={setSelectedCategory}
                        />
                    </div>

                    {/* Right Column - FAQs */}
                    <div className="md:col-span-3">
                        <FAQsAccordion faqs={currentFAQs} />
                    </div>
                </div>
            </div>
        </section>
    );
}
