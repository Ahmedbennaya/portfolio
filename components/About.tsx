"use client";

import { motion } from "framer-motion";
import { Code2, Bot, ShoppingBag, Megaphone } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Full-Stack Web Dev",
    desc: "MERN, Next.js, TypeScript — production-grade apps."
  },
  {
    icon: ShoppingBag,
    title: "E-commerce & Shopify",
    desc: "Premium stores that convert visitors into buyers."
  },
  {
    icon: Bot,
    title: "AI & Automation",
    desc: "Smart workflows, AI tools, content systems."
  },
  {
    icon: Megaphone,
    title: "Social Media",
    desc: "Brand presence, content strategy, and growth."
  }
];

export default function About() {
  return (
    <section id="about" className="relative py-28">
      <div className="container grid lg:grid-cols-2 gap-16 items-start">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="text-xs tracking-[0.3em] uppercase text-accent">
            // About
          </span>
          <h2 className="font-display mt-3 text-4xl sm:text-5xl font-bold leading-tight">
            Engineering digital products at the{" "}
            <span className="text-gradient-red">edge of AI</span>
          </h2>
          <p className="mt-6 text-foreground/70 leading-relaxed">
            I&apos;m Ahmed Bennaya — a full-stack developer and digital creator
            who blends modern web engineering with AI-powered tooling. From
            building pixel-perfect Next.js applications and Shopify stores to
            wiring up automations that save real hours, I help brands ship
            digital experiences that feel premium, fast, and alive.
          </p>
          <p className="mt-4 text-foreground/70 leading-relaxed">
            My toolbox spans the MERN stack, TypeScript, Tailwind, headless
            commerce, content automation, and the latest AI APIs. I think like
            an engineer, design like a creator, and ship like a founder.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-5">
          {highlights.map((h, i) => (
            <motion.div
              key={h.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative glass rounded-2xl p-6 hover:border-accent/40 transition-all hover:-translate-y-1 hover:shadow-glow-soft"
            >
              <div className="absolute inset-px rounded-2xl bg-gradient-to-br from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              <div className="h-11 w-11 rounded-xl flex items-center justify-center glass-red mb-4">
                <h.icon className="h-5 w-5 text-accent" />
              </div>
              <div className="font-display text-lg">{h.title}</div>
              <p className="text-sm text-foreground/60 mt-1.5 leading-relaxed">
                {h.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
