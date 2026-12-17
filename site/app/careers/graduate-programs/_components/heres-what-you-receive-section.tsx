"use client";

import { Plus, Minus } from "lucide-react";
import { ReactNode } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Check } from "lucide-react";

interface FAQ {
  id: string;
  question: string;
  answer: string | ReactNode;
}

export default function HereIsWhatYouReceiveSection() {
  const faqs: FAQ[] = [
    {
      id: "1",
      question: "Supporting Growth",
      answer: (
        <ul className="space-y-2">
          <li className="flex items-start gap-2">
            <Check className="w-4 h-4 text-brand-light-purple mt-0.5 flex-shrink-0" />
            <span>Unlimited CPD budget and opportunities tailored to your professional growth</span>
          </li>
          <li className="flex items-start gap-2">
            <Check className="w-4 h-4 text-brand-light-purple mt-0.5 flex-shrink-0" />
            <span>Support for continous learning to help you excel in your field</span>
          </li>
        </ul>
      ),
    },
    {
      id: "2",
      question: "Enriching Atmosphere",
      answer: (
        <ul className="space-y-2">
          <li className="flex items-start gap-2">
            <Check className="w-4 h-4 text-brand-light-purple mt-0.5 flex-shrink-0" />
            <span>We have a culture that is both respectful and fun-filled</span>
          </li>
          <li className="flex items-start gap-2">
            <Check className="w-4 h-4 text-brand-light-purple mt-0.5 flex-shrink-0" />
            <span>Equipped with cutting-edge technology at a modern facility – we're talking about swanky individual desks with 30″ 4k Samsung monitors, Microsoft Surface laptops, Apple iPhones and iPads, and BOSE headphones to jam while you work</span>
          </li>
          <li className="flex items-start gap-2">
            <Check className="w-4 h-4 text-brand-light-purple mt-0.5 flex-shrink-0" />
            <span>Regular team lunches, quarterly team culture days, annual retreats, and various social gatherings to connect, unwind, and thrive both professionally and personally</span>
          </li>
        </ul>
      ),
    },
    {
      id: "3",
      question: "Rewards and Recognition",
      answer: (
        <ul className="space-y-2">
          <li className="flex items-start gap-2">
            <Check className="w-4 h-4 text-brand-light-purple mt-0.5 flex-shrink-0" />
            <span>Extremely competitive renumeration</span>
          </li>
          <li className="flex items-start gap-2">
            <Check className="w-4 h-4 text-brand-light-purple mt-0.5 flex-shrink-0" />
            <span>Bonus system that includes peer recognition</span>
          </li>
          <li className="flex items-start gap-2">
            <Check className="w-4 h-4 text-brand-light-purple mt-0.5 flex-shrink-0" />
            <span>Rewarding recognition for your contributions</span>
          </li>
        </ul>
      ),
    },
    {
      id: "4",
      question: "Wellbeing Priority",
      answer: (
        <ul className="space-y-2">
          <li className="flex items-start gap-2">
            <Check className="w-4 h-4 text-brand-light-purple mt-0.5 flex-shrink-0" />
            <span>Paid Maternity Leave and Graduation Leave to honour your important milestones</span>
          </li>
          <li className="flex items-start gap-2">
            <Check className="w-4 h-4 text-brand-light-purple mt-0.5 flex-shrink-0" />
            <span>Employee Assistance Program</span>
          </li>
        </ul>
      ),
    },
    {
      id: "5",
      question: "Flexibility and Support",
      answer: (
        <ul className="space-y-2">
          <li className="flex items-start gap-2">
            <Check className="w-4 h-4 text-brand-light-purple mt-0.5 flex-shrink-0" />
            <span>Managed KPIs that allow you to excel without sacrificing your personal life</span>
          </li>
          <li className="flex items-start gap-2">
            <Check className="w-4 h-4 text-brand-light-purple mt-0.5 flex-shrink-0" />
            <span>Work from home flexibility</span>
          </li>
        </ul>
      ),
    },
  ];

  const title = {
    main: "Here's what you will",
    highlighted: "Receive",
  };
  
  return (
    <section className="w-full py-12 md:py-16 lg:py-20 bg-primary-50/20">
      <div className="mx-auto px-4 md:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold font-montserrat text-brand-dark-purple mb-4">
            <span>{title.main}</span>{" "}
            {title.highlighted && (
              <span className="text-brand-light-purple">{title.highlighted}</span>
            )}
          </h2>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-5xl mx-auto">
          <Accordion
            type="single"
            collapsible
            className="space-y-4"
          >
            {faqs.map((faq) => (
              <AccordionItem
                key={faq.id}
                value={faq.id}
                className="bg-white rounded-xl p-6 shadow-sm border-0"
              >
                <AccordionTrigger className="hover:no-underline [&>svg]:hidden group">
                  <h3 className="text-base md:text-lg font-semibold text-brand-dark-purple font-montserrat flex-1 text-left">
                    {faq.question}
                  </h3>
                  <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ml-4 bg-gray-200 text-gray-700 group-data-[state=open]:bg-primary-500 group-data-[state=open]:text-white">
                    <Plus className="w-5 h-5 group-data-[state=open]:hidden" />
                    <Minus className="w-5 h-5 hidden group-data-[state=open]:block text-white" />
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-4 text-sm md:text-base text-brand-lighter-purple leading-relaxed font-poppins">
                  {typeof faq.answer === "string" ? (
                    <span className="whitespace-pre-line">{faq.answer}</span>
                  ) : (
                    faq.answer
                  )}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}

