"use client";

import { motion } from "framer-motion";
import { ExternalLink, ArrowUpRight } from "lucide-react";

type Project = {
  title: string;
  category: string;
  description: string;
  tags: string[];
  href?: string;
  gradient: string;
};

const projects: Project[] = [
  {
    title: "Bargaoui Rideaux",
    category: "E-commerce / Brand",
    description:
      "Premium Shopify storefront for a curtain showroom — custom theme, catalog, and refined cinematic UI.",
    tags: ["Shopify", "Liquid", "Conversion"],
    gradient: "from-rose-700/40 via-accent/20 to-black",
    href: "https://bargaoui-rideaux.com/"
  },
  {
    title: "Mini Genius",
    category: "Kids E-commerce",
    description:
      "Playful Next.js store for an educational kids brand — optimized funnel, fast LCP, conversion-first UX.",
    tags: ["Next.js", "Tailwind", "Vercel"],
    gradient: "from-accent/40 via-rose-900/30 to-black",
    href: "https://mini-genius-chi.vercel.app/"
  },
  {
    title: "Curtain Price Calculator",
    category: "Web App",
    description:
      "Real-time pricing engine with dynamic dimensions, fabric logic, and instant PDF quotes.",
    tags: ["React", "Node.js", "PDFKit"],
    gradient: "from-red-800/40 via-black to-accent/30",
    href: "#"
  },
  {
    title: "E-commerce Dashboard",
    category: "Internal Tool",
    description:
      "Admin dashboard for orders, inventory, and analytics — built with the MERN stack and clean UI.",
    tags: ["MongoDB", "Express", "React", "Charts"],
    gradient: "from-accent-dark via-accent/30 to-black",
    href: "#"
  },
  {
    title: "AI Content Generator",
    category: "AI · SaaS",
    description:
      "AI-powered content studio: copywriting, social posts, and brand voice — multi-model orchestration.",
    tags: ["Next.js", "OpenAI", "Edge"],
    gradient: "from-rose-600/40 via-accent/20 to-black",
    href: "#"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="relative py-28">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14"
        >
          <div>
            <span className="text-xs tracking-[0.3em] uppercase text-accent">
              // Projects
            </span>
            <h2 className="font-display mt-3 text-4xl sm:text-5xl font-bold">
              Selected <span className="text-gradient-red">work</span>
            </h2>
          </div>
          <p className="text-foreground/60 max-w-md">
            A snapshot of products and brands I&apos;ve engineered, designed, or
            scaled.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <motion.a
              key={p.title}
              href={p.href ?? "#"}
              target={p.href && p.href !== "#" ? "_blank" : undefined}
              rel="noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.07 }}
              className="group relative rounded-2xl glass overflow-hidden flex flex-col hover:border-accent/40 transition-all hover:-translate-y-1 hover:shadow-glow-soft"
            >
              {/* Cover */}
              <div
                className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br ${p.gradient}`}
              >
                {/* Pattern */}
                <div className="absolute inset-0 opacity-30 grid-bg" />
                {/* Big stylized initials */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-display text-7xl font-bold tracking-tight text-white/10 group-hover:text-white/20 transition-colors">
                    {p.title
                      .split(" ")
                      .map((w) => w[0])
                      .slice(0, 2)
                      .join("")}
                  </span>
                </div>
                {/* HUD corners */}
                <span className="absolute top-3 left-3 h-4 w-4 border-t border-l border-accent/60" />
                <span className="absolute top-3 right-3 h-4 w-4 border-t border-r border-accent/60" />
                <span className="absolute bottom-3 left-3 h-4 w-4 border-b border-l border-accent/60" />
                <span className="absolute bottom-3 right-3 h-4 w-4 border-b border-r border-accent/60" />
                {/* Top label */}
                <div className="absolute top-4 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.3em] text-white/70">
                  {p.category}
                </div>
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                <div className="absolute bottom-4 right-4 h-10 w-10 rounded-full glass-red flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                  <ArrowUpRight className="h-4 w-4 text-accent" />
                </div>
              </div>

              {/* Body */}
              <div className="p-6 flex flex-col gap-3 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-xl">{p.title}</h3>
                  <ExternalLink className="h-4 w-4 text-foreground/40 group-hover:text-accent transition-colors flex-shrink-0 mt-1" />
                </div>
                <p className="text-sm text-foreground/60 leading-relaxed">
                  {p.description}
                </p>
                <div className="mt-auto flex flex-wrap gap-2 pt-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full glass-red text-accent-glow"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
