"use client";

import React from "react";
import {
  Sprout,
  Target,
  TrendingUp,
  Zap,
  Heart,
} from "lucide-react";

const features = [
  {
    icon: Sprout,
    title: "Count plants. Build streaks. Win the week.",
    description:
      "Log what you eat in seconds and watch your plant count climb. Every veg, nut, grain and spice adds up. Thousands of people are already discovering how fun tracking diversity can be - now it's your turn.",
    color: "text-success",
    bg: "bg-success/10",
  },
  {
    icon: Target,
    title: "Can you hit 30 before Sunday?",
    description:
      "The “30 plants a week” idea has been popularised by gut-health experts at ZOE and embraced by a growing community of health-curious eaters. We turn it into a simple weekly challenge you'll actually want to complete.",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: TrendingUp,
    title: "Streaks. Milestones. Personal bests.",
    description:
      "See your week-on-week growth, build unstoppable streaks, and unlock new personal bests. The more consistent you are, the stronger your streak - and the harder it is to break.",
    color: "text-secondary",
    bg: "bg-secondary/10",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 md:py-46 bg-base-100">
      <div className="max-w-6xl mx-auto px-6">

        {/* Alternating Features */}
        <div className="space-y-20 md:space-y-46">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const isReversed = index % 2 !== 0;

            return (
              <div
                key={index}
                className={`grid md:grid-cols-2 gap-10 items-center ${
                  isReversed ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* TEXT */}
                <div className={isReversed ? "md:order-2" : ""}>
                  <h3 className="text-3xl font-bold mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-base-content/70 text-lg leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                {/* IMAGE / ICON BLOCK */}
                <div
                  className={`flex justify-center ${
                    isReversed ? "md:order-1" : ""
                  }`}
                >
                  <div
                    className={`w-40 h-40 rounded-2xl ${feature.bg} flex items-center justify-center shadow-lg`}
                  >
                    <Icon className={`w-16 h-16 ${feature.color}`} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
