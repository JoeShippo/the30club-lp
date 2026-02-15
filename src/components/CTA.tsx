"use client";

import React, { useEffect, useRef, useMemo } from "react";

import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import {
  GiCarrot,
  GiBroccoli,
  GiWheat,
  GiBanana,
  GiCabbage,
  GiGrainBundle,
  GiTomato,
  GiAubergine,
  GiPumpkin,
  GiCorn,
  GiPear,
  GiAsparagus,
  GiBeet,
  GiBellPepper,
  GiBokChoy,
  GiLeek,
  GiAvocado,
  GiCherry,
  GiCoconuts,
  GiLemon,
  GiGrapes,
  GiPeach,
  GiPineapple,
  GiCoffeeBeans,
  GiChocolateBar,
  GiHeartInside,
} from "react-icons/gi";
import { FaLeaf, FaSeedling, FaAppleAlt, FaPepperHot } from "react-icons/fa";

// Define icon and color combinations
const iconConfigs = [
  { Icon: GiCarrot, color: "#ff6b35", label: "carrot" },
  { Icon: GiBroccoli, color: "#2d6a4f", label: "broccoli" },
  { Icon: GiWheat, color: "#d4a574", label: "wheat" },
  { Icon: FaAppleAlt, color: "#e63946", label: "apple" },
  { Icon: GiBanana, color: "#ffd60a", label: "banana" },
  { Icon: GiCabbage, color: "#52b788", label: "cabbage" },
//   { Icon: GiGrainBundle, color: "#f4f1de", label: "grain" },
  { Icon: GiTomato, color: "#e63946", label: "tomato" },
  { Icon: GiAubergine, color: "#7a4c4c", label: "eggplant" },
  { Icon: GiPumpkin, color: "#ff8c42", label: "pumpkin" },
  { Icon: GiCorn, color: "#ffd60a", label: "corn" },
  { Icon: GiPear, color: "#c8b88b", label: "pear" },
  { Icon: FaLeaf, color: "#22c55e", label: "leaf" },
  { Icon: FaSeedling, color: "#4ade80", label: "seedling" },
  { Icon: GiAsparagus, color: "#2d6a4f", label: "asparagus" },
  { Icon: GiBeet, color: "#8b3a3a", label: "beet" },
  { Icon: FaPepperHot, color: "#dc2626", label: "pepper" },
  { Icon: GiBellPepper, color: "#fbbf24", label: "bell pepper" },
  { Icon: GiBokChoy, color: "#65a30d", label: "bok choy" },
  { Icon: GiLeek, color: "#4b5563", label: "leek" },
  { Icon: GiAvocado, color: "#65a30d", label: "avocado" },
  { Icon: GiCherry, color: "#be123c", label: "cherry" },
  { Icon: GiCoconuts, color: "#8b7355", label: "coconuts" },
  { Icon: GiLemon, color: "#eab308", label: "lemon" },
  { Icon: GiGrapes, color: "#9333ea", label: "grapes" },
  { Icon: GiPeach, color: "#f97316", label: "peach" },
  { Icon: GiPineapple, color: "#facc15", label: "pineapple" },
  { Icon: GiCoffeeBeans, color: "#78350f", label: "coffee" },
  { Icon: GiChocolateBar, color: "#78350f", label: "chocolate" },
];

interface FloatingIcon {
  id: number;
  Icon: React.ComponentType<any>;
  color: string;
  left: string;
  top: string;
  size: number;
  duration: number;
  delay: number;
}

export default function CTA() {
  const ICON_SIZE = 36;

const floatingIcons = useMemo<FloatingIcon[]>(() => {
  const icons: FloatingIcon[] = [];
  const cols = 10;
  const rows = 6;
  const cellWidth = 100 / cols;
  const cellHeight = 100 / rows;

  for (let col = 0; col < cols; col++) {
    const isOffsetColumn = col % 2 === 1;
    const startRow = isOffsetColumn ? 0.5 : 0;

    for (let row = 0; row < rows; row++) {
      const actualRow = startRow + row;
      if (actualRow >= rows) break;

      const config =
        iconConfigs[(col * rows + row) % iconConfigs.length];

      icons.push({
        id: col * rows + row,
        Icon: config.Icon,
        color: config.color,
        left: `${col * cellWidth + cellWidth / 2}%`,
        top: `${actualRow * cellHeight + cellHeight / 2}%`,
        size: ICON_SIZE,
        duration: 0,
        delay: 0,
      });
    }
  }

  return icons;
}, []);


  return (
    <section className="py-20 md:py-32 bg-primary relative overflow-hidden">

      <div className="absolute inset-0 z-0 overflow-hidden bg-primary">
        {/* Subtle gradient overlay for depth */}
        <div className="absolute inset-0 bg-primary opacity-70 z-50"></div>

        {/* Floating Icons */}
        {floatingIcons.map((item) => {
          const Icon = item.Icon;
          return (
            <div
              key={item.id}
              className="absolute opacity-35 hover:opacity-70 transition-opacity -translate-x-1/2 -translate-y-1/2"
              style={{
                left: item.left,
                top: item.top,
                color: `white`,
                zIndex: 1,
              }}
            >
              <Icon size={item.size} />
            </div>
          );
        })}
      </div>


      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6 leading-tight">
          Ready to transform your health?
        </h2>

        <p className="text-xl text-white/90 mb-8 max-w-6xl mx-auto">
          Join thousands of people tracking 30 plants per week and experiencing
          better gut health, energy, and wellness.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="https://app.the30club.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-white btn-lg"
          >
            Start Tracking Now <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        {/* Trust badges */}
        <div className="mt-12 pt-8 border-t border-white/20 flex flex-col sm:flex-row items-center justify-center gap-8 text-white/90">
          <div className="flex items-center gap-2">
            <GiHeartInside className="w-5 h-5" />
            <span>No credit card required</span>
          </div>
          <div className="flex items-center gap-2">
            <GiHeartInside className="w-5 h-5" />
            <span>Start free today</span>
          </div>
          <div className="flex items-center gap-2">
            <GiHeartInside className="w-5 h-5" />
            <span>Science-backed</span>
          </div>
        </div>
      </div>
    </section>
  );
}