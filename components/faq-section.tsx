"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqData } from "@/data/faqData";

export function FAQSection() {
  // Check if component should render based on isRequired and data availability
  if (!faqData.isRequired || !faqData.faqs || faqData.faqs.length === 0) {
    return null;
  }

  return (
    <section className="py-20 px-4 bg-muted/20">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          {faqData.title && (
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              {faqData.title}
            </h2>
          )}
          {faqData.subtitle && (
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {faqData.subtitle}
            </p>
          )}
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqData.faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-card border border-border rounded-lg px-6 py-2 hover:bg-card/80 transition-colors"
            >
              <AccordionTrigger className="text-left text-lg font-semibold text-card-foreground hover:text-primary transition-colors py-6 hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pb-6 pt-2">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">Still have questions?</p>
          <a
            href="#contact"
            className="inline-flex items-center px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
}
