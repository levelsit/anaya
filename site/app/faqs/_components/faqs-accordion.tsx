"use client";

import { Plus, Minus } from "lucide-react";
import { FAQ } from "@/components/faqs-section";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

interface FAQsAccordionProps {
    faqs: FAQ[];
}

export default function FAQsAccordion({ faqs }: FAQsAccordionProps) {
    if (faqs.length === 0) {
        return (
            <div className="text-center py-12">
                <p className="text-gray-500 font-poppins">No FAQs available for this category.</p>
            </div>
        );
    }

    return (
        <div>
            <Accordion type="single" collapsible className="space-y-4">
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
    );
}
