"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { content, type Locale } from "@/lib/content";
import { cn } from "@/lib/utils";

const cardBgs = {
  warm: "from-[#3d2c1e] via-[#5c3d24] to-[#2e1e12]",
  neutral: "from-[#1e2d2a] via-[#2a3f38] to-[#162320]",
  cool: "from-[#1a252e] via-[#243340] to-[#111c26]",
};

const cardAccents = {
  warm: "bg-amber-800/40",
  neutral: "bg-forest/40",
  cool: "bg-steel/30",
};

const cardIllustrations = {
  warm: (
    <svg viewBox="0 0 120 120" fill="none" className="w-28 h-28 opacity-30">
      <circle cx="60" cy="60" r="50" stroke="#D4A96A" strokeWidth="1.5" />
      <circle cx="60" cy="60" r="38" stroke="#D4A96A" strokeWidth="1" strokeDasharray="4 3" />
      <circle cx="60" cy="60" r="22" stroke="#D4A96A" strokeWidth="1" />
      <path d="M60 30 Q75 45 75 60 Q75 75 60 90 Q45 75 45 60 Q45 45 60 30Z" stroke="#D4A96A" strokeWidth="1" fill="none" />
    </svg>
  ),
  neutral: (
    <svg viewBox="0 0 120 120" fill="none" className="w-28 h-28 opacity-30">
      <rect x="15" y="35" width="90" height="60" rx="8" stroke="#8AA0AE" strokeWidth="1.5" />
      <rect x="25" y="45" width="70" height="40" rx="5" stroke="#8AA0AE" strokeWidth="1" />
      <circle cx="35" cy="55" r="4" stroke="#8AA0AE" strokeWidth="1" />
      <circle cx="50" cy="55" r="4" stroke="#8AA0AE" strokeWidth="1" />
      <circle cx="65" cy="55" r="4" stroke="#8AA0AE" strokeWidth="1" />
      <circle cx="80" cy="55" r="4" stroke="#8AA0AE" strokeWidth="1" />
      <circle cx="35" cy="70" r="4" stroke="#8AA0AE" strokeWidth="1" />
      <circle cx="50" cy="70" r="4" stroke="#8AA0AE" strokeWidth="1" />
      <path d="M30 35 L30 25 M90 35 L90 25" stroke="#8AA0AE" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  cool: (
    <svg viewBox="0 0 120 120" fill="none" className="w-28 h-28 opacity-30">
      <path d="M60 15 L60 105" stroke="#8AA0AE" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M15 60 L105 60" stroke="#8AA0AE" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M27 27 L93 93M27 93 L93 27" stroke="#8AA0AE" strokeWidth="1" strokeLinecap="round" />
      <circle cx="60" cy="60" r="28" stroke="#8AA0AE" strokeWidth="1.5" />
      <circle cx="60" cy="60" r="10" stroke="#8AA0AE" strokeWidth="1" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => {
        const r1 = 34, r2 = 42;
        const a = (deg * Math.PI) / 180;
        return (
          <line
            key={i}
            x1={60 + r1 * Math.cos(a)}
            y1={60 + r1 * Math.sin(a)}
            x2={60 + r2 * Math.cos(a)}
            y2={60 + r2 * Math.sin(a)}
            stroke="#8AA0AE"
            strokeWidth="1"
            strokeLinecap="round"
          />
        );
      })}
    </svg>
  ),
};

interface ProductFamiliesProps {
  locale: Locale;
}

export function ProductFamilies({ locale }: ProductFamiliesProps) {
  const c = content.products;
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-15%" });

  return (
    <section id="products" className="bg-linen py-24 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-10" ref={ref}>
        {/* Heading */}
        <motion.div
          className="mb-14 lg:mb-20"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <p className="font-body text-stone text-sm font-medium tracking-[0.15em] uppercase mb-3">
            02 — {locale === "pl" ? "Produkty" : "Products"}
          </p>
          <h2 className="font-display text-ink text-4xl lg:text-6xl font-light">{c.heading[locale]}</h2>
          <p className="font-body text-stone mt-4 text-lg max-w-lg">{c.subheading[locale]}</p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {c.items.map((item, i) => (
            <motion.div
              key={item.id}
              className="group relative overflow-hidden rounded-2xl cursor-pointer"
              style={{ minHeight: 480 }}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1], delay: 0.15 + i * 0.12 }}
              whileHover={{ scale: 1.015 }}
            >
              {/* Card background */}
              <div
                className={cn("absolute inset-0 bg-gradient-to-br", cardBgs[item.tone])}
              />

              {/* Noise texture */}
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.15'/%3E%3C/svg%3E")`,
                  backgroundSize: "128px 128px",
                }}
              />

              {/* Illustration */}
              <div className="absolute top-8 right-8 opacity-60">
                {cardIllustrations[item.tone]}
              </div>

              {/* Hover overlay */}
              <div className={cn(
                "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500",
                cardAccents[item.tone]
              )} />

              {/* Content */}
              <div className="relative z-10 flex flex-col h-full p-8">
                <div className="flex-1" />

                {/* Configure arrow — revealed on hover */}
                <motion.div
                  className="absolute top-8 left-8 opacity-0 group-hover:opacity-100 transition-all duration-400 translate-x-[-8px] group-hover:translate-x-0"
                >
                  <span className="font-body text-linen/80 text-sm font-medium tracking-wide flex items-center gap-2">
                    {c.cta[locale]}
                    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-4 h-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H4.5m15 0v15" />
                    </svg>
                  </span>
                </motion.div>

                <div>
                  {/* Chips */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {item.chips[locale].map((chip, j) => (
                      <span
                        key={j}
                        className="font-body text-xs font-medium px-3 py-1 rounded-full border border-linen/20 text-linen/60"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>

                  {/* Name */}
                  <h3 className="font-display text-linen text-2xl lg:text-3xl font-light mb-2">
                    {item.name[locale]}
                  </h3>

                  {/* Tagline */}
                  <p className="font-body text-linen/60 text-sm mb-6">{item.tagline[locale]}</p>

                  {/* CTA */}
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 font-body text-sm font-medium text-linen px-5 py-2.5 rounded-[6px] border border-linen/30 hover:border-linen hover:bg-linen/10 transition-all duration-300"
                  >
                    {c.cta[locale]} →
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
