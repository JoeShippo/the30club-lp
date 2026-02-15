"use client";

import React from "react";
import Link from "next/link";
import { Leaf } from "lucide-react";
import { FaEnvelope, FaInstagram } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: "Email",
      icon: FaEnvelope,
      href: "mailto:eat@the30club.com",
    },
    {
      name: "Instagram",
      icon: FaInstagram,
      href: "https://instagram.com/the30club",
    },
  ];

  return (
    <footer className="bg-neutral text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-white/10 rounded-lg p-2">
                <Leaf className="w-6 h-6" />
              </div>
              <span className="font-display text-xl font-bold">
                The 30 Club
              </span>
            </div>
            <p className="text-white/60 text-sm">
              Track 30 plants per week for better gut health and wellness.
            </p>
          </div>

          {/* Social Links */}
{/* Social Links */}
<div className="md:col-span-3 md:flex md:justify-end">
  <div>
    <div className="flex gap-4 md:justify-end">
      {socialLinks.map((social) => {
        const Icon = social.icon;
        return (
          <a
            key={social.name}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition"
            aria-label={social.name}
          >
            <Icon className="w-5 h-5" />
          </a>
        );
      })}
    </div>
  </div>
</div>

        </div>

        {/* Divider */}
        <div className="border-t border-white/10 mb-8"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-white/60">
          <p>© {currentYear} The 30 Club. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="/privacy" className="hover:text-white transition">
              Privacy Policy
            </a>
            <a href="/terms" className="hover:text-white transition">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}