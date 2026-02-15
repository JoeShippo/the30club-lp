"use client";

import React, { useState, useEffect } from "react";
import {
  Heart,
  Leaf,
  TrendingUp,
  CheckCircle2,
  Zap,
  Users,
  MessageCircle,
  Github,
  Twitter,
  Instagram,
  Mail,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import WhyThirtyPlants from "@/components/WhyThirtyPlants";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <main className="w-full overflow-x-hidden bg-white">
      <Navbar />
      <Hero />
      <Features />
      <WhyThirtyPlants />
      <CTA />
      <Footer />
    </main>
  );
}