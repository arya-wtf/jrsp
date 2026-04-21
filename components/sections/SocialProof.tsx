"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { content, type Locale } from "@/lib/content";

function Avatar({ initials }: { initials: string }) {
  return (
    <div className="w-12 h-12 rounded-full bg-forest/20 border border-forest/30 flex items-center justify-center">
      <span className="font-body text-forest text-sm font-medium">{initials}</span>
    </div>
  );
}

interface SocialProofProps {
  locale: Locale;
}

export function SocialProof({ locale }: SocialProofProps) {
  const c = content.social;
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section id="social-proof" className="bg-cream py-24 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-10" ref={ref}>
        {/* Heading */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <p className="font-body text-stone text-sm font-medium tracking-[0.15em] uppercase mb-3">
            04 — {locale === "pl" ? "Opinie" : "Testimonials"}
          </p>
          <h2 className="font-display text-ink text-4xl lg:text-5xl font-light">
            {c.heading[locale]}
          </h2>
        </motion.div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-20">
          {c.testimonials.map((t, i) => (
            <motion.div
              key={i}
              className="bg-linen border border-stone/15 rounded-2xl p-8"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.15 + i * 0.12, ease: [0.25, 0.1, 0.25, 1] }}
            >
              {/* Quote mark */}
              <div className="font-display text-forest/20 text-6xl leading-none mb-4 select-none">"</div>

              {/* Quote */}
              <blockquote className="font-body text-ink text-lg leading-relaxed mb-8">
                {t.quote[locale]}
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4 pt-6 border-t border-stone/15">
                <Avatar initials={t.name.charAt(0) + t.name.split(" ")[1]?.charAt(0)} />
                <div>
                  <p className="font-body text-ink text-sm font-semibold">{t.name}</p>
                  <p className="font-body text-stone text-sm">{t.city}</p>
                </div>
                {/* Stars */}
                <div className="ml-auto flex gap-0.5">
                  {[...Array(5)].map((_, j) => (
                    <svg key={j} viewBox="0 0 16 16" fill="currentColor" className="w-4 h-4 text-forest">
                      <path d="M8 1l1.85 3.75L14 5.4l-3 2.92.71 4.13L8 10.35l-3.71 2.1.71-4.13L2 5.4l4.15-.65L8 1Z" />
                    </svg>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Workshop row */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center mb-20"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
        >
          {/* Workshop placeholder */}
          <div className="lg:col-span-3 relative rounded-2xl overflow-hidden" style={{ height: 320 }}>
            <div
              className="absolute inset-0"
              style={{
                background: "linear-gradient(135deg, #2B3A2E 0%, #1a2a1e 40%, #3d5442 80%, #2B3A2E 100%)",
              }}
            />
            {/* Decorative pattern */}
            <div className="absolute inset-0 flex items-center justify-center">
              <svg viewBox="0 0 300 200" fill="none" className="w-64 opacity-20">
                <rect x="30" y="40" width="80" height="120" rx="4" stroke="#F5F1EA" strokeWidth="1" />
                <rect x="50" y="60" width="40" height="80" rx="2" stroke="#F5F1EA" strokeWidth="0.8" />
                <path d="M130 70 L200 70 L230 100 L200 130 L130 130 Z" stroke="#F5F1EA" strokeWidth="1" />
                <circle cx="220" cy="160" r="30" stroke="#F5F1EA" strokeWidth="1" />
                <line x1="0" y1="160" x2="300" y2="160" stroke="#F5F1EA" strokeWidth="0.5" />
                <line x1="0" y1="170" x2="300" y2="170" stroke="#F5F1EA" strokeWidth="0.5" />
              </svg>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-forest-deep/60 to-transparent" />
            <div className="absolute bottom-6 left-6">
              <span className="font-body text-xs text-linen/60 uppercase tracking-widest">
                {locale === "pl" ? "Olkusz, Polska" : "Olkusz, Poland"} · {locale === "pl" ? "Manufaktura" : "Workshop"}
              </span>
            </div>
          </div>

          {/* Caption */}
          <div className="lg:col-span-2">
            <div className="w-10 h-px bg-forest mb-6" />
            <p className="font-display text-ink text-xl lg:text-2xl font-light leading-relaxed mb-6">
              {c.workshop.caption[locale]}
            </p>
            <p className="font-body text-stone text-sm">
              {locale === "pl"
                ? "Każda deska jest ręcznie selekcjonowana. Każde złącze ręcznie wykonane."
                : "Every plank hand-selected. Every joint hand-finished."}
            </p>
          </div>
        </motion.div>

        {/* Stats row */}
        <motion.div
          className="grid grid-cols-3 gap-8 pt-12 border-t border-stone/20"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.55 }}
        >
          {c.stats.map((stat, i) => (
            <div key={i} className="text-center">
              <p className="font-display text-ink text-4xl lg:text-5xl font-light mb-2">{stat.value}</p>
              <p className="font-body text-stone text-sm">{stat.label[locale]}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
