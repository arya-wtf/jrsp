"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { content, type Locale } from "@/lib/content";
import { cn } from "@/lib/utils";

const cardConfig = {
  home: {
    bg: "from-[#3d2c1e] via-[#5c3d24] to-[#2e1e12]",
    accent: "bg-amber-700/20",
    illustration: (
      <svg viewBox="0 0 160 160" fill="none" className="w-full h-full opacity-20">
        <circle cx="80" cy="80" r="60" stroke="#D4A96A" strokeWidth="1" />
        <circle cx="80" cy="80" r="45" stroke="#D4A96A" strokeWidth="0.8" strokeDasharray="4 3" />
        <path d="M80 35 Q100 55 100 80 Q100 105 80 125 Q60 105 60 80 Q60 55 80 35Z" stroke="#D4A96A" strokeWidth="1" fill="none" />
        <path d="M35 80 Q55 70 80 70 Q105 70 125 80" stroke="#D4A96A" strokeWidth="0.8" />
        <path d="M40 95 Q60 85 80 85 Q100 85 120 95" stroke="#D4A96A" strokeWidth="0.8" />
        {/* Trees */}
        <path d="M20 120 L20 100 M17 108 L20 100 L23 108" stroke="#D4A96A" strokeWidth="0.8" strokeLinecap="round" />
        <path d="M140 120 L140 100 M137 108 L140 100 L143 108" stroke="#D4A96A" strokeWidth="0.8" strokeLinecap="round" />
      </svg>
    ),
  },
  b2b: {
    bg: "from-[#1a252e] via-[#1e2d3a] to-[#111c26]",
    accent: "bg-steel/15",
    illustration: (
      <svg viewBox="0 0 160 160" fill="none" className="w-full h-full opacity-20">
        <rect x="30" y="50" width="100" height="80" rx="4" stroke="#8AA0AE" strokeWidth="1" />
        <rect x="40" y="60" width="80" height="60" rx="2" stroke="#8AA0AE" strokeWidth="0.8" />
        {/* Windows */}
        {[0, 1, 2].map((col) =>
          [0, 1].map((row) => (
            <rect
              key={`${col}-${row}`}
              x={48 + col * 24}
              y={68 + row * 22}
              width="14"
              height="14"
              rx="1"
              stroke="#8AA0AE"
              strokeWidth="0.8"
            />
          ))
        )}
        {/* Hot tub in courtyard */}
        <ellipse cx="80" cy="145" rx="25" ry="10" stroke="#8AA0AE" strokeWidth="0.8" />
        {/* Pillars */}
        <line x1="30" y1="50" x2="30" y2="30" stroke="#8AA0AE" strokeWidth="1" />
        <line x1="130" y1="50" x2="130" y2="30" stroke="#8AA0AE" strokeWidth="1" />
        <line x1="25" y1="30" x2="135" y2="30" stroke="#8AA0AE" strokeWidth="1" />
      </svg>
    ),
  },
};

interface TwoPathsProps {
  locale: Locale;
}

export function TwoPaths({ locale }: TwoPathsProps) {
  const c = content.twoPaths;
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section id="two-paths" className="bg-linen py-24 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-10" ref={ref}>
        {/* Heading */}
        <motion.div
          className="mb-14 lg:mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <p className="font-body text-stone text-sm font-medium tracking-[0.15em] uppercase mb-3">
            05 — {locale === "pl" ? "Zacznij" : "Start"}
          </p>
          <h2 className="font-display text-ink text-4xl lg:text-6xl font-light">
            {c.heading[locale]}
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
          {c.cards.map((card, i) => {
            const cfg = cardConfig[card.tone];
            const isHome = card.tone === "home";

            return (
              <motion.div
                key={card.id}
                className={cn(
                  "relative overflow-hidden rounded-2xl group cursor-pointer",
                  isHome ? "lg:col-span-3" : "lg:col-span-2"
                )}
                style={{ minHeight: isHome ? 520 : 480 }}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.85, delay: i * 0.15, ease: [0.25, 0.1, 0.25, 1] }}
                whileHover={{ scale: 1.01 }}
              >
                {/* Background */}
                <div className={cn("absolute inset-0 bg-gradient-to-br", cfg.bg)} />

                {/* Hover accent */}
                <div className={cn("absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500", cfg.accent)} />

                {/* Illustration */}
                <div className="absolute inset-0 flex items-center justify-center p-8">
                  {cfg.illustration}
                </div>

                {/* Bottom vignette */}
                <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-black/60 to-transparent" />

                {/* Content */}
                <div className="relative z-10 flex flex-col h-full p-8 lg:p-10">
                  {/* Badge */}
                  <div>
                    <span className="font-body text-xs font-medium px-3 py-1.5 rounded-full border border-linen/20 text-linen/60 tracking-wide">
                      {isHome
                        ? locale === "pl" ? "Klienci indywidualni" : "For homeowners"
                        : "B2B"}
                    </span>
                  </div>

                  <div className="flex-1" />

                  {/* Text */}
                  <div>
                    <h3 className={cn(
                      "font-display text-linen font-light leading-tight mb-4",
                      isHome ? "text-3xl lg:text-4xl" : "text-2xl lg:text-3xl"
                    )}>
                      {card.headline[locale]}
                    </h3>
                    <p className="font-body text-linen/60 text-[15px] leading-relaxed mb-8 max-w-sm">
                      {card.body[locale]}
                    </p>
                    <a
                      href="#"
                      className={cn(
                        "inline-flex items-center gap-2 font-body text-sm font-medium px-6 py-3 rounded-[6px] transition-all duration-300",
                        isHome
                          ? "bg-linen text-ink hover:bg-cream"
                          : "border border-linen/40 text-linen hover:border-linen hover:bg-linen/10"
                      )}
                    >
                      {card.cta[locale]}
                      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-4 h-4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H4.5m15 0v15" />
                      </svg>
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
