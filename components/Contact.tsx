"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import {
  Mail,
  Phone,
  MessageCircle,
  Send,
  Github,
  Instagram,
  Linkedin
} from "lucide-react";
import { Button } from "@/components/ui/button";

// EDIT THESE WITH YOUR REAL CONTACT DETAILS
const EMAIL = "bennayahmed@yahoo.com";
const PHONE = "+216 52 338 194";
const WHATSAPP = "21652338194"; // international format, no '+'

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = data.get("name");
    const email = data.get("email");
    const message = data.get("message");

    setStatus("sending");
    // Open the user's mail client as a graceful default — swap with a real API later.
    const subject = encodeURIComponent(`New project inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;

    setTimeout(() => {
      setStatus("sent");
      form.reset();
    }, 600);
  };

  return (
    <section id="contact" className="relative py-28">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-xs tracking-[0.3em] uppercase text-accent">
            // Contact
          </span>
          <h2 className="font-display mt-3 text-4xl sm:text-5xl font-bold">
            Let&apos;s build your <span className="text-gradient-red">next</span>{" "}
            project
          </h2>
          <p className="mt-4 text-foreground/60">
            Tell me about your idea — I usually reply within a few hours.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Info column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-4"
          >
            <a
              href={`mailto:${EMAIL}`}
              className="group flex items-center gap-4 glass rounded-2xl p-5 hover:border-accent/40 transition-all"
            >
              <div className="h-11 w-11 rounded-xl glass-red flex items-center justify-center">
                <Mail className="h-5 w-5 text-accent" />
              </div>
              <div className="min-w-0">
                <div className="text-xs uppercase tracking-widest text-foreground/40">
                  Email
                </div>
                <div className="text-sm font-medium truncate group-hover:text-accent transition-colors">
                  {EMAIL}
                </div>
              </div>
            </a>

            <a
              href={`tel:${PHONE.replace(/\s/g, "")}`}
              className="group flex items-center gap-4 glass rounded-2xl p-5 hover:border-accent/40 transition-all"
            >
              <div className="h-11 w-11 rounded-xl glass-red flex items-center justify-center">
                <Phone className="h-5 w-5 text-accent" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-foreground/40">
                  Phone
                </div>
                <div className="text-sm font-medium group-hover:text-accent transition-colors">
                  {PHONE}
                </div>
              </div>
            </a>

            <a
              href={`https://wa.me/${WHATSAPP}`}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-4 glass-red rounded-2xl p-5 hover:shadow-glow-red transition-all"
            >
              <div className="h-11 w-11 rounded-xl bg-accent/20 flex items-center justify-center">
                <MessageCircle className="h-5 w-5 text-accent" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-foreground/40">
                  WhatsApp
                </div>
                <div className="text-sm font-medium">Chat with me now</div>
              </div>
            </a>

            <div className="flex gap-3 pt-3">
              {[
                { Icon: Github, href: "#", label: "GitHub" },
                { Icon: Linkedin, href: "#", label: "LinkedIn" },
                { Icon: Instagram, href: "#", label: "Instagram" }
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="h-11 w-11 rounded-xl glass flex items-center justify-center hover:border-accent/40 hover:text-accent transition-all"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={onSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 glass rounded-2xl p-8 space-y-5 relative overflow-hidden"
          >
            <div className="absolute -top-32 -right-32 h-64 w-64 rounded-full bg-accent/15 blur-3xl pointer-events-none" />

            <div className="grid sm:grid-cols-2 gap-5 relative">
              <Field name="name" label="Your name" placeholder="Ahmed" />
              <Field
                name="email"
                type="email"
                label="Email"
                placeholder="you@email.com"
              />
            </div>
            <Field name="subject" label="Subject" placeholder="Project type" />
            <div className="relative">
              <label className="text-xs uppercase tracking-widest text-foreground/50">
                Message
              </label>
              <textarea
                name="message"
                required
                rows={5}
                placeholder="Tell me about your project..."
                className="mt-2 w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-accent/60 focus:ring-2 focus:ring-accent/20 transition resize-none"
              />
            </div>

            <Button type="submit" size="lg" className="w-full sm:w-auto">
              {status === "sent" ? (
                "Message ready"
              ) : (
                <>
                  Send Message <Send className="h-4 w-4" />
                </>
              )}
            </Button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Field({
  name,
  label,
  placeholder,
  type = "text"
}: {
  name: string;
  label: string;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div>
      <label className="text-xs uppercase tracking-widest text-foreground/50">
        {label}
      </label>
      <input
        name={name}
        type={type}
        required
        placeholder={placeholder}
        className="mt-2 w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-accent/60 focus:ring-2 focus:ring-accent/20 transition"
      />
    </div>
  );
}
