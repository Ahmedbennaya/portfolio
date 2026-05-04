"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import Spotlight from "@/components/ui/spotlight";
import ParticleBackground from "@/components/ParticleBackground";
import SplineScene from "@/components/ui/spline-scene";

// Real 3D robot scene — orbits / tracks the cursor natively in Spline.
const ROBOT_SCENE =
  "https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden noise"
    >
      <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" />
      <ParticleBackground density={70} />

      <div className="container grid lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* LEFT — copy */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-red mb-6"
          >
            <Sparkles className="h-3.5 w-3.5 text-accent" />
            <span className="text-xs tracking-[0.25em] uppercase text-accent-glow">
              Available for projects
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[0.95] tracking-tight"
          >
            <span className="block text-gradient-red">Ahmed</span>
            <span className="block text-gradient-red">Bennaya</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-6 text-lg sm:text-xl text-foreground/80 font-medium"
          >
            Full-Stack Developer{" "}
            <span className="text-accent">&</span> AI-Powered Digital Creator
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-5 max-w-xl text-foreground/60 leading-relaxed"
          >
            I build modern websites, e-commerce stores, automations, and
            AI-powered digital experiences — engineered with precision, designed
            to convert.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Button asChild size="lg">
              <a href="#projects">
                View Projects <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="#contact">
                <Mail className="h-4 w-4" /> Contact Me
              </a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="mt-14 grid grid-cols-3 max-w-md gap-6"
          >
            {[
              { k: "3+", v: "Years building" },
              { k: "20+", v: "Projects shipped" },
              { k: "100%", v: "Client focus" }
            ].map((s) => (
              <div key={s.v}>
                <div className="font-display text-2xl text-accent">{s.k}</div>
                <div className="text-xs text-foreground/50 uppercase tracking-widest mt-1">
                  {s.v}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* RIGHT — REAL 3D scene */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative mx-auto w-full h-[520px] sm:h-[600px] lg:h-[680px]"
        >
          {/* Ambient red glow behind */}
          <div className="absolute -inset-12 bg-radial-glow blur-3xl opacity-90 pointer-events-none" />
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-accent/25 via-accent-dark/10 to-transparent blur-2xl animate-pulse-glow pointer-events-none" />

          {/* Glass frame holding the 3D scene */}
          <div className="relative h-full w-full rounded-3xl glass-red overflow-hidden shadow-glow-red">
            {/* The actual 3D robot — orbits & tracks cursor natively */}
            <div className="absolute inset-0">
              <SplineScene scene={ROBOT_SCENE} className="!h-full !w-full" />
            </div>

            {/* Color wash to lock the brand vibe over the 3D scene */}
            <div className="absolute inset-0 bg-gradient-to-tr from-accent/15 via-transparent to-accent-dark/20 mix-blend-overlay pointer-events-none" />
            <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-background via-background/30 to-transparent pointer-events-none" />

            {/* Hide Spline logo bottom-right */}
            <div className="absolute bottom-2 right-2 h-12 w-32 bg-background pointer-events-none" />

            {/* HUD overlay (does not block 3D interaction) */}
            <div className="absolute inset-0 pointer-events-none">
              <span className="absolute top-4 left-4 h-6 w-6 border-t-2 border-l-2 border-accent" />
              <span className="absolute top-4 right-4 h-6 w-6 border-t-2 border-r-2 border-accent" />
              <span className="absolute bottom-4 left-4 h-6 w-6 border-b-2 border-l-2 border-accent" />
              <span className="absolute bottom-4 right-4 h-6 w-6 border-b-2 border-r-2 border-accent" />

              <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent animate-scan" />

              <div className="absolute top-4 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full glass border border-accent/40 text-[10px] tracking-[0.3em] uppercase text-accent-glow">
                AI · Engineer · v4.7
              </div>

              <div className="absolute bottom-5 left-5 right-5 flex justify-between text-[10px] uppercase tracking-widest text-foreground/70">
                <span>STATUS · ONLINE</span>
                <span className="text-accent">SYSTEM // SYNCED</span>
              </div>
            </div>
          </div>

          {/* Floating depth chips */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute -left-4 top-10 glass px-4 py-3 rounded-xl border border-accent/30 hidden sm:block"
          >
            <div className="text-[10px] uppercase tracking-widest text-foreground/50">
              Stack
            </div>
            <div className="text-sm font-medium">Next.js · MERN · AI</div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 6, repeat: Infinity }}
            className="absolute -right-4 bottom-16 glass px-4 py-3 rounded-xl border border-accent/30 hidden sm:block"
          >
            <div className="text-[10px] uppercase tracking-widest text-foreground/50">
              Based in
            </div>
            <div className="text-sm font-medium">Tunisia · Worldwide</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
