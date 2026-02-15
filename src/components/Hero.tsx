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

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  // Generate icons in staggered columns for organic grid feel
  const floatingIcons = useMemo<FloatingIcon[]>(() => {
    const icons: FloatingIcon[] = [];
    const cols = 10;
    const rows = 6;
    const cellWidth = 100 / cols;
    const cellHeight = 100 / rows;

    for (let col = 0; col < cols; col++) {
      // Alternate column offset for staggered effect
      const isOffsetColumn = col % 2 === 1;
      const startRow = isOffsetColumn ? 0.5 : 0;

      for (let row = 0; row < rows; row++) {
        const actualRow = startRow + row;
        if (actualRow >= rows) break;

        const config = iconConfigs[(col * rows + row) % iconConfigs.length];
        // const rotation = Math.random() * 360;
        const sizeVariation = 0.8 + Math.random() * 0.6; // 0.8x to 1.4x
        const duration = 22 + Math.random() * 10;

        // Small random jitter within the cell
        const jitterX = (Math.random() - 0.5) * cellWidth * 0.4;
        const jitterY = (Math.random() - 0.5) * cellHeight * 0.4;

        icons.push({
          id: col * rows + row,
          Icon: config.Icon,
          color: config.color,
          left: `calc(${col * cellWidth + cellWidth / 2}% + ${jitterX}px)`,
          top: `calc(${actualRow * cellHeight + cellHeight / 2}% + ${jitterY}px)`,
          size: Math.round(40 * sizeVariation),
          duration: duration,
          delay: Math.random() * 2,
        });
      }
    }
    return icons;
  }, []);

  // useEffect(() => {
  //   const observer = new IntersectionObserver(
  //     (entries) => {
  //       entries.forEach((entry) => {
  //         if (entry.isIntersecting) {
  //           entry.target.classList.add("");
  //         }
  //       });
  //     },
  //     { threshold: 0.1 }
  //   );

  //   if (heroRef.current) {
  //     observer.observe(heroRef.current);
  //   }

  //   return () => observer.disconnect();
  // }, []);

    const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden"
    >
      {/* Animated Icon Background */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-white">
        {/* Subtle gradient overlay for depth */}
        <div className="absolute inset-0 bg-white opacity-50 z-50"></div>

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
                animation: `float ${item.duration}s ease-in-out infinite`,
                animationDelay: `${item.delay}s`,
                color: item.color,
                zIndex: 1,
              }}
            >
              <Icon size={item.size} />
            </div>
          );
        })}
      </div>

      {/* Add keyframe animation for floating effect */}
      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
            opacity: 0.3;
          }
          25% {
            transform: translateY(-20px) rotate(5deg);
            opacity: 0.4;
          }
          50% {
            transform: translateY(-40px) rotate(0deg);
            opacity: 0.35;
          }
          75% {
            transform: translateY(-20px) rotate(-5deg);
            opacity: 0.4;
          }
        }
      `}</style>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        {/* Badge */}
        <div className="badge badge-soft badge-primary px-6 py-4 mb-8">
          <GiHeartInside className="w-4 h-4 text-primary-500" />
          <span className="text-sm font-semibold text-primary-600">
            Join thousands of plant lovers
          </span>
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl md:text-7xl font-display font-bold text-neutral mb-6 leading-tight ">
          Eat <span className="gradient-text">30 Plants</span>
          <br />
          Feel <span className="gradient-text">Amazing</span>
        </h1>

        {/* Subheading */}
        <p className="text-xl md:text-2xl text-neutral/70 mb-8 max-w-3xl mx-auto leading-relaxed ">
          Track your plant diversity and unlock better gut health, improved
          energy, and lasting wellness. It&apos;s simpler than you think.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 ">
          <Link
            href="https://app.the30club.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-lg flex items-center justify-center gap-2"
          >
            Start Tracking <ArrowRight className="w-5 h-5" />
          </Link>
          <button onClick={() => scrollToSection("why-plants")} className="btn btn-secondary btn-outline btn-lg">
            30 Plants?
          </button>
        </div>

        {/* Social Proof */}
        <div className="text-sm text-neutral/60 ">
          <p className="mb-4">Growing community of health-conscious people 🌱</p>
        </div>
      </div>
    </section>
  );
}