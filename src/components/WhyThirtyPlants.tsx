"use client";

import React from "react";
import {
  Sprout,
  Zap,
  ShieldCheck,
  HeartPulse,
  ExternalLink,
} from "lucide-react";

const benefits = [
  {
    title: "Gut Health Revolution",
    description:
      "A diverse range of plants feeds beneficial gut bacteria, supporting digestion and microbiome diversity.",
    icon: Sprout,
  },
  {
    title: "Energy & Mental Clarity",
    description:
      "Plant diversity supports stable blood sugar, improved focus, and sustained daily energy.",
    icon: Zap,
  },
  {
    title: "Long-Term Health Support",
    description:
      "Greater dietary diversity is linked to reduced risk of heart disease, inflammation, and metabolic conditions.",
    icon: HeartPulse,
  },
  {
    title: "Stronger Immunity",
    description:
      "Different plants provide different phytonutrients and antioxidants that naturally support immune resilience.",
    icon: ShieldCheck,
  },
];

export default function WhyThirtyPlants() {
  return (
    <section id="why-plants" className="py-24 md:py-32 bg-base-200">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Why 30 plants a week?
          </h2>
          <p className="text-lg text-base-content/60 max-w-2xl mx-auto">
            The idea isn’t random. It’s grounded in nutrition research exploring
            how plant diversity supports gut health and overall wellbeing.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="p-8 rounded-2xl bg-base-100 shadow-md hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">
                    {benefit.title}
                  </h3>
                </div>
                <p className="text-base-content/70 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Research Box */}
        <div className="bg-base-100 border border-base-300 rounded-3xl p-8 md:p-12 shadow-lg">
          <h3 className="text-2xl font-bold mb-4">
            Inspired by Research from ZOE
          </h3>

          <p className="text-base-content/70 mb-6 leading-relaxed">
            The 30-plant target has been popularised by{" "}
            <a
              href="https://zoe.com/learn/30-plants-per-week"
              target="_blank"
              rel="noopener noreferrer"
              className="link link-primary inline-flex items-center gap-1"
            >
              ZOE’s nutrition research <ExternalLink className="w-4 h-4" />
            </a>
            , which suggests that people who eat 30 or more different plant
            foods per week tend to have greater gut microbiome diversity.
          </p>

          <p className="text-base-content/70 mb-3">
            Want to explore more?
          </p>

          <ul className="space-y-3">
            <li>
              <a
                href="https://www.waitrose.com/ecom/content/inspiration/health/30plants-18hacks"
                target="_blank"
                rel="noopener noreferrer"
                className="link link-primary inline-flex items-center gap-1"
              >
                Waitrose: 30 plants in 18 hacks{" "}
                <ExternalLink className="w-4 h-4" />
              </a>
            </li>
            <li>
              <a
                href="https://www.bbc.co.uk/food/articles/plant_points_explained"
                target="_blank"
                rel="noopener noreferrer"
                className="link link-primary inline-flex items-center gap-1"
              >
                BBC Food: Plant points explained{" "}
                <ExternalLink className="w-4 h-4" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
