"use client";

import { motion } from "framer-motion";
import {
  Atom,
  Triangle,
  Server,
  Database,
  ShoppingBag,
  Wind,
  Bot,
  Workflow,
  Megaphone
} from "lucide-react";

const skills = [
  { name: "React", icon: Atom, level: 95 },
  { name: "Next.js", icon: Triangle, level: 95 },
  { name: "Node.js", icon: Server, level: 90 },
  { name: "MongoDB", icon: Database, level: 88 },
  { name: "Shopify", icon: ShoppingBag, level: 92 },
  { name: "Tailwind CSS", icon: Wind, level: 96 },
  { name: "AI Tools", icon: Bot, level: 93 },
  { name: "Automation", icon: Workflow, level: 90 },
  { name: "Social Media", icon: Megaphone, level: 88 }
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-28">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="text-xs tracking-[0.3em] uppercase text-accent">
            // Skills
          </span>
          <h2 className="font-display mt-3 text-4xl sm:text-5xl font-bold">
            Tools of the <span className="text-gradient-red">trade</span>
          </h2>
          <p className="mt-4 text-foreground/60">
            A modern stack tuned for performance, scale, and intelligence.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-5">
          {skills.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group relative glass rounded-2xl p-6 overflow-hidden hover:border-accent/40 transition-all hover:-translate-y-1"
            >
              {/* Hover glow */}
              <div className="absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none bg-gradient-to-br from-accent/15 via-transparent to-transparent" />
              <div className="relative flex items-center gap-3">
                <div className="h-11 w-11 rounded-xl flex items-center justify-center glass-red">
                  <s.icon className="h-5 w-5 text-accent" />
                </div>
                <div className="font-display tracking-wider">{s.name}</div>
              </div>

              <div className="relative mt-5">
                <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${s.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.1, ease: "easeOut", delay: 0.2 }}
                    className="h-full rounded-full bg-gradient-to-r from-accent-dark via-accent to-accent-glow shadow-glow-red"
                  />
                </div>
                <div className="mt-2 flex justify-between text-[10px] uppercase tracking-widest text-foreground/40">
                  <span>Proficiency</span>
                  <span className="text-accent">{s.level}%</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
