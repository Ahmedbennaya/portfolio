"use client";

import { motion } from "framer-motion";
import {
  Globe,
  ShoppingCart,
  Rocket,
  Bot,
  Sparkles,
  Search,
  ArrowRight
} from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Website Development",
    description:
      "Custom Next.js & React websites — fast, accessible, SEO-ready, beautifully designed."
  },
  {
    icon: ShoppingCart,
    title: "Shopify Store Design",
    description:
      "Premium Shopify stores with conversion-tuned UX, custom themes, and apps."
  },
  {
    icon: Rocket,
    title: "Landing Pages",
    description:
      "High-converting landing pages for products, ads, and launches."
  },
  {
    icon: Bot,
    title: "AI Automation",
    description:
      "AI workflows, chatbots, and automations that save hours every week."
  },
  {
    icon: Sparkles,
    title: "Social Media Content",
    description:
      "Branded creatives, content systems, and posting strategies that grow audiences."
  },
  {
    icon: Search,
    title: "SEO Optimization",
    description:
      "Technical + on-page SEO so your site actually gets found and ranks."
  }
];

export default function Services() {
  return (
    <section id="services" className="relative py-28">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="text-xs tracking-[0.3em] uppercase text-accent">
            // Services
          </span>
          <h2 className="font-display mt-3 text-4xl sm:text-5xl font-bold">
            What I <span className="text-gradient-red">deliver</span>
          </h2>
          <p className="mt-4 text-foreground/60">
            End-to-end execution — from idea to launch to growth.
          </p>
        </motion.div>

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group relative glass rounded-2xl p-7 overflow-hidden hover:border-accent/40 transition-all hover:-translate-y-1"
            >
              <div className="absolute -top-20 -right-20 h-48 w-48 rounded-full bg-accent/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="relative">
                <div className="h-12 w-12 rounded-xl flex items-center justify-center glass-red mb-5 group-hover:animate-pulse-glow">
                  <s.icon className="h-5 w-5 text-accent" />
                </div>
                <h3 className="font-display text-xl">{s.title}</h3>
                <p className="text-sm text-foreground/60 mt-3 leading-relaxed">
                  {s.description}
                </p>

                <div className="mt-6 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-foreground/40 group-hover:text-accent transition-colors">
                  <span>Get started</span>
                  <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
