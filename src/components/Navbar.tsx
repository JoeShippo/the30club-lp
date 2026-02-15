"use client";

import React from "react";
import Link from "next/link";
import { Leaf } from "lucide-react";

export default function Navbar() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-md z-50 border-b border-base-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-accent-500 rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-300"></div>
              <div className="relative bg-white rounded-lg p-2">
                <Leaf className="w-6 h-6 text-primary-500 font-bold" />
              </div>
            </div>
            <span className="font-display text-xl md:text-2xl font-bold text-neutral group-hover:text-primary-500 transition">
              The 30 Club
            </span>
          </Link>



          {/* CTA Button */}
          <Link
            href="https://app.the30club.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary text-sm md:text-base"
          >
            Start Now
          </Link>
        </div>
      </div>
    </nav>
  );
}