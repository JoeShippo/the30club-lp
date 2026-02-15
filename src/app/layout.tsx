import type { Metadata } from "next";
import "./globals.css";
import { Open_Sans } from "next/font/google";

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The 30 Club | Track 30 Plants Per Week",
  description:
    "Join The 30 Club and discover the power of eating 30 different plants per week for better gut health and overall wellness.",
  keywords: [
    "30 plants",
    "gut health",
    "wellness",
    "nutrition tracking",
    "plant-based",
  ],
  authors: [{ name: "The 30 Club" }],
  openGraph: {
    title: "The 30 Club | Track 30 Plants Per Week",
    description:
      "Join The 30 Club and discover the power of eating 30 different plants per week for better gut health and overall wellness.",
    type: "website",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: "The 30 Club",
    description: "Track 30 plants per week for better gut health",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={openSans.variable}>
      <head>
      </head>
      <body className="font-sans">{children}</body>
    </html>
  );
}