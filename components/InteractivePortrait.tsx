"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useMotionTemplate,
  useSpring,
  useTransform,
  useReducedMotion
} from "framer-motion";

interface Props {
  src?: string;
  fallbackSrc?: string;
  alt?: string;
  className?: string;
}

/**
 * InteractivePortrait
 * --------------------
 * A 3D, cursor-aware portrait card.
 *
 * - The whole card tilts toward the mouse (rotateX / rotateY) using a smooth spring.
 * - The image itself parallaxes slightly counter to the tilt for depth.
 * - A radial highlight sweeps across the sunglasses/eye area as the cursor moves.
 * - A subtle scan light and ambient particles drift with the cursor for life.
 * - Mouse tracking is disabled on touch / mobile and on `prefers-reduced-motion`.
 */
export default function InteractivePortrait({
  src = "/ahmed-robot.jpg",
  fallbackSrc = "/placeholder-cyber.svg",
  alt = "Ahmed Bennaya — Cyber Portrait",
  className = ""
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [imgSrc, setImgSrc] = useState(src);

  // Raw normalized mouse offsets in [-1, 1], 0 = neutral.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  // Smooth springs for buttery motion.
  const spring = { stiffness: 90, damping: 18, mass: 0.55 };
  const sx = useSpring(mx, spring);
  const sy = useSpring(my, spring);

  // Card tilt — feels like the head is following the cursor.
  const rotateY = useTransform(sx, [-1, 1], [-14, 14]);
  const rotateX = useTransform(sy, [-1, 1], [10, -10]);

  // Image parallax (slight, so depth reads against the frame).
  const imgX = useTransform(sx, [-1, 1], [-14, 14]);
  const imgY = useTransform(sy, [-1, 1], [-12, 12]);

  // Visor / sunglasses reflection — radial highlight position.
  const glowX = useTransform(sx, [-1, 1], ["15%", "85%"]);
  const glowY = useTransform(sy, [-1, 1], ["30%", "70%"]);
  const visorReflection = useMotionTemplate`radial-gradient(ellipse 40% 60% at ${glowX} ${glowY}, rgba(255,200,210,0.55), rgba(255,42,61,0.18) 45%, transparent 70%)`;

  // Ambient rim glow follows cursor too — subtle cinematic light.
  const rimGlow = useMotionTemplate`radial-gradient(circle at ${glowX} ${glowY}, rgba(255,42,61,0.45), transparent 55%)`;

  // Particles / floating chips counter-drift for parallax.
  const partX = useTransform(sx, [-1, 1], [12, -12]);
  const partY = useTransform(sy, [-1, 1], [10, -10]);

  // Detect device + reduced motion — only enable tracking on real cursors.
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px), (pointer: coarse)");
    const update = () => setEnabled(!mq.matches && !reduced);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [reduced]);

  // Listen on the window so the head reacts even when the cursor is off the card.
  useEffect(() => {
    if (!enabled) {
      mx.set(0);
      my.set(0);
      return;
    }
    const onMove = (e: MouseEvent) => {
      const el = containerRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      // Normalize relative to viewport — wider influence area.
      const dx = (e.clientX - cx) / (window.innerWidth * 0.6);
      const dy = (e.clientY - cy) / (window.innerHeight * 0.6);
      mx.set(Math.max(-1, Math.min(1, dx)));
      my.set(Math.max(-1, Math.min(1, dy)));
    };
    const onLeave = () => {
      mx.set(0);
      my.set(0);
    };
    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled, mx, my]);

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full ${className}`}
      style={{ perspective: 1400 }}
    >
      {/* Soft ambient glow behind the card (does not tilt) */}
      <div className="absolute -inset-12 bg-radial-glow blur-3xl opacity-90 pointer-events-none" />

      {/* Reactive particle layer — drifts with the cursor */}
      <motion.div
        style={{ x: partX, y: partY }}
        className="absolute -inset-6 pointer-events-none"
      >
        {Array.from({ length: 14 }).map((_, i) => (
          <span
            key={i}
            className="absolute h-1 w-1 rounded-full bg-accent shadow-glow-red"
            style={{
              top: `${(i * 53) % 95}%`,
              left: `${(i * 37) % 92}%`,
              opacity: 0.35 + ((i * 13) % 50) / 100,
              animation: `float ${5 + (i % 4)}s ease-in-out ${i * 0.3}s infinite`
            }}
          />
        ))}
      </motion.div>

      {/* The 3D-tilting card */}
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d"
        }}
        className="relative h-full w-full rounded-3xl glass-red overflow-hidden shadow-glow-red"
      >
        {/* Inner shadow pulse */}
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-accent/25 via-accent-dark/10 to-transparent pointer-events-none" />

        {/* Parallax image layer (slightly larger so edges never show) */}
        <motion.div
          style={{ x: imgX, y: imgY, scale: 1.08 }}
          className="absolute inset-0"
        >
          <Image
            src={imgSrc}
            alt={alt}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-center"
            onError={() => setImgSrc(fallbackSrc)}
          />
        </motion.div>

        {/* Color wash to lock the brand vibe */}
        <div className="absolute inset-0 bg-gradient-to-tr from-accent/20 via-transparent to-accent-dark/30 mix-blend-overlay pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent pointer-events-none" />

        {/* Cinematic rim light that follows cursor */}
        <motion.div
          style={{ background: rimGlow }}
          className="absolute inset-0 mix-blend-screen opacity-70 pointer-events-none"
        />

        {/* Sunglasses / visor reflection band — sits over the eye area */}
        <div className="absolute left-0 right-0 top-[34%] h-[16%] pointer-events-none overflow-hidden">
          <motion.div
            style={{ background: visorReflection }}
            className="absolute inset-0 mix-blend-screen"
          />
          {/* Crossing scan line */}
          <motion.div
            style={{ x: useTransform(sx, [-1, 1], ["-20%", "20%"]) }}
            className="absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 bg-gradient-to-b from-transparent via-white/70 to-transparent blur-[1px]"
          />
        </div>

        {/* HUD overlay — corner brackets */}
        <span className="absolute top-4 left-4 h-6 w-6 border-t-2 border-l-2 border-accent" />
        <span className="absolute top-4 right-4 h-6 w-6 border-t-2 border-r-2 border-accent" />
        <span className="absolute bottom-4 left-4 h-6 w-6 border-b-2 border-l-2 border-accent" />
        <span className="absolute bottom-4 right-4 h-6 w-6 border-b-2 border-r-2 border-accent" />

        {/* Animated horizontal scan line */}
        <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent animate-scan pointer-events-none" />

        {/* Top label */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full glass border border-accent/40 text-[10px] tracking-[0.3em] uppercase text-accent-glow">
          AI · Engineer · v4.7
        </div>

        {/* Bottom info chips */}
        <div className="absolute bottom-5 left-5 right-5 flex justify-between text-[10px] uppercase tracking-widest text-foreground/70">
          <span>STATUS · ONLINE</span>
          <span className="text-accent">SYSTEM // SYNCED</span>
        </div>
      </motion.div>

      {/* Floating side chips — counter-drift for depth */}
      <motion.div
        style={{ x: partX, y: partY }}
        className="absolute -left-4 top-10 glass px-4 py-3 rounded-xl border border-accent/30 hidden sm:block"
      >
        <div className="text-[10px] uppercase tracking-widest text-foreground/50">
          Stack
        </div>
        <div className="text-sm font-medium">Next.js · MERN · AI</div>
      </motion.div>

      <motion.div
        style={{ x: useTransform(partX, (v) => -v), y: useTransform(partY, (v) => -v) }}
        className="absolute -right-4 bottom-16 glass px-4 py-3 rounded-xl border border-accent/30 hidden sm:block"
      >
        <div className="text-[10px] uppercase tracking-widest text-foreground/50">
          Based in
        </div>
        <div className="text-sm font-medium">Tunisia · Worldwide</div>
      </motion.div>
    </div>
  );
}
