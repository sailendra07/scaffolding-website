import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "APEX Scaffolding | Professional Scaffolding Solutions",
  description:
    "Industry-leading scaffolding solutions for residential and commercial projects. Safety certified, fully insured, and committed to excellence. Get a free quote today.",
  keywords: [
    "scaffolding",
    "commercial scaffolding",
    "residential scaffolding",
    "scaffold hire",
    "construction",
    "safety certified",
  ],
  openGraph: {
    title: "APEX Scaffolding | Professional Scaffolding Solutions",
    description:
      "Industry-leading scaffolding solutions for residential and commercial projects.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
