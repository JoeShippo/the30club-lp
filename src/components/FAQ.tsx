"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What counts as a 'plant'?",
    answer:
      "A plant includes whole grains, legumes, nuts, seeds, vegetables, fruits, and more. We count different species, not different meals. For example, eating broccoli twice in a week only counts as 1 plant. Our app helps you track what counts!",
  },
  {
    question: "Do I need to be vegetarian or vegan?",
    answer:
      "Not at all! The 30-plant goal is about diversity, not eliminating meat. It's about adding variety to your diet. You can eat 30 plants per week while still enjoying fish, chicken, or whatever protein works for you.",
  },
  {
    question: "Is this a diet?",
    answer:
      "No, it's a simple, science-backed lifestyle goal. We're not asking you to restrict calories or eliminate foods. Just focus on eating a wider variety of plant foods throughout your week.",
  },
  {
    question: "How do I use The 30 Club app?",
    answer:
      "Simply log your meals as you eat. The app recognizes different plants and automatically tracks your weekly count across categories. You get instant feedback on your progress toward 30.",
  },
  {
    question: "Is my data private?",
    answer:
      "Your privacy is our top priority. All your food logs and health data are encrypted and securely stored. We never sell or share your personal information.",
  },
  {
    question: "Can I export my data?",
    answer:
      "Yes! You can export your weekly reports and insights as PDFs. We also provide detailed analytics that you can share with your doctor or nutritionist.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 md:py-32 bg-base-100">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-neutral mb-4">
            Questions?
          </h2>
          <p className="text-lg md:text-xl text-neutral/60">
            We&apos;ve got answers. Here&apos;s what people usually ask.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-base-300 rounded-lg overflow-hidden bg-white hover:shadow-lg transition-shadow"
            >
              <button
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-base-50 transition-colors text-left"
              >
                <h3 className="font-bold text-lg text-neutral">
                  {faq.question}
                </h3>
                <ChevronDown
                  className={`w-5 h-5 text-primary-500 transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openIndex === index && (
                <div className="px-6 py-4 bg-base-50 border-t border-base-300 text-neutral/70 leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Additional Help */}
        <div className="mt-12 text-center">
          <p className="text-neutral/60 mb-4">
            Can&apos;t find what you&apos;re looking for?
          </p>
          <a
            href="mailto:hello@the30club.com"
            className="text-primary-500 hover:text-primary-600 font-semibold inline-flex items-center gap-2"
          >
            Contact us
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}