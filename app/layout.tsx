import type { Metadata } from "next";
import { Inter, Orbitron } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Ahmed Bennaya — Full-Stack Developer & AI Creator",
  description:
    "Premium portfolio of Ahmed Bennaya — Full-Stack Developer & AI-Powered Digital Creator. Websites, e-commerce, automations, and AI experiences.",
  keywords: [
    "Ahmed Bennaya",
    "Full Stack Developer",
    "Next.js",
    "Shopify",
    "AI Developer",
    "MERN",
    "Automation",
    "Tunisia"
  ],
  openGraph: {
    title: "Ahmed Bennaya — Full-Stack Developer & AI Creator",
    description:
      "I build modern websites, e-commerce stores, automations, and AI-powered digital experiences.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${orbitron.variable} font-sans antialiased bg-background text-foreground`}
      >
        {children}
      </body>
    </html>
  );
}
