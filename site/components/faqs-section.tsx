"use client";

import { Plus, Minus } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export interface FAQ {
  id: string;
  question: string;
  answer: string | ReactNode;
}

interface FAQsSectionProps {
  faqs: FAQ[];
  title?: {
    main: string;
    highlighted?: string;
  };
  description?: string;
  showMoreLink?: boolean;
  moreLinkHref?: string;
  moreLinkText?: string;
  className?: string;
}

export default function FAQsSection({
  faqs,
  title = {
    main: "Frequently Asked",
    highlighted: "Questions",
  },
  description = "Here are some of the most common questions families ask us, answered simply and clearly to help you get started with confidence.",
  showMoreLink = true,
  moreLinkHref = "/faqs",
  moreLinkText = "More FAQs...",
  className = "",
}: FAQsSectionProps) {
  return (
    <section className={`w-full py-12 md:py-16 lg:py-20 bg-primary-50/20 ${className}`}>
      <div className="mx-auto px-4 md:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold font-montserrat text-brand-dark-purple mb-4">
            <span>{title.main}</span>{" "}
            {title.highlighted && (
              <span className="text-brand-light-purple">{title.highlighted}</span>
            )}
          </h2>
          <p className="text-base md:text-lg text-brand-lighter-purple max-w-2xl font-thin mx-auto font-poppins">
            {description}
          </p>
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

        {/* Call to Action Button */}
        {showMoreLink && (
          <div className="flex justify-center mt-12 md:mt-16">
            <Link
              href={moreLinkHref}
              className="text-brand-dark-purple italic hover:text-brand-light-purple hover:underline text-lg"
            >
              {moreLinkText}
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

