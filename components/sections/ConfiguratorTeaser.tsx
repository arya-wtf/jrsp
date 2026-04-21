"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";
import { content, type Locale } from "@/lib/content";

const shapeIcons = [
  <svg key="circle" viewBox="0 0 60 60" fill="none" className="w-10 h-10">
    <circle cx="30" cy="30" r="22" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="30" cy="30" r="12" stroke="currentColor" strokeWidth="1" strokeDasharray="3 2" />
  </svg>,
  <svg key="oval" viewBox="0 0 60 60" fill="none" className="w-10 h-10">
    <ellipse cx="30" cy="30" rx="26" ry="18" stroke="currentColor" strokeWidth="1.5" />
    <ellipse cx="30" cy="30" rx="16" ry="10" stroke="currentColor" strokeWidth="1" strokeDasharray="3 2" />
  </svg>,
  <svg key="rect" viewBox="0 0 60 60" fill="none" className="w-10 h-10">
    <rect x="8" y="15" width="44" height="30" rx="4" stroke="currentColor" strokeWidth="1.5" />
    <rect x="14" y="21" width="32" height="18" rx="2" stroke="currentColor" strokeWidth="1" strokeDasharray="3 2" />
  </svg>,
];

const heatingIcons = [
  <svg key="wood" viewBox="0 0 60 60" fill="none" className="w-10 h-10">
    <path d="M30 10 Q35 20 30 28 Q25 20 30 10Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M22 20 Q28 28 24 36 Q18 28 22 20Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
    <path d="M38 20 Q44 28 36 36 Q34 28 38 20Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
    <rect x="18" y="38" width="24" height="4" rx="2" stroke="currentColor" strokeWidth="1.5" />
    <line x1="18" y1="44" x2="42" y2="44" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
    <line x1="22" y1="48" x2="38" y2="48" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
  </svg>,
  <svg key="electric" viewBox="0 0 60 60" fill="none" className="w-10 h-10">
    <path d="M34 10 L24 30 H31 L26 50 L46 25 H36 L44 10 H34Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" />
  </svg>,
  <svg key="none" viewBox="0 0 60 60" fill="none" className="w-10 h-10">
    <circle cx="30" cy="30" r="20" stroke="currentColor" strokeWidth="1.5" />
    <line x1="16" y1="16" x2="44" y2="44" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>,
];

const woodColors = {
  Oak: "#C8A96E",
  Spruce: "#8B6840",
  Larch: "#B07B3A",
  Dąb: "#C8A96E",
  Świerk: "#8B6840",
  Modrzew: "#B07B3A",
};

interface ConfiguratorTeaserProps {
  locale: Locale;
}

export function ConfiguratorTeaser({ locale }: ConfiguratorTeaserProps) {
  const c = content.configurator;
  const [activeStep, setActiveStep] = useState(0);
  const [selectedShape, setSelectedShape] = useState(0);
  const [selectedWood, setSelectedWood] = useState(0);
  const [selectedHeating, setSelectedHeating] = useState(0);

  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  const steps = c.steps;

  return (
    <section id="configurator" className="bg-forest-deep py-24 lg:py-36 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10" ref={ref}>
        {/* Heading */}
        <motion.div
          className="mb-16 lg:mb-20 max-w-2xl"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <p className="font-body text-steel text-sm font-medium tracking-[0.15em] uppercase mb-3">
            03 — {locale === "pl" ? "Konfigurator" : "Configurator"}
          </p>
          <h2 className="font-display text-linen text-4xl lg:text-6xl font-light mb-5">
            {c.heading[locale]}
          </h2>
          <p className="font-body text-linen/50 text-lg leading-relaxed">{c.body[locale]}</p>
        </motion.div>

        {/* Configurator mockup */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start mb-16">
          {/* Step list */}
          <motion.div
            className="flex flex-col gap-3"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
          >
            {steps.map((step, i) => (
              <motion.button
                key={step.step}
                className={cn(
                  "w-full text-left p-5 rounded-xl border transition-all duration-400",
                  activeStep === i
                    ? "border-steel/40 bg-linen/8"
                    : "border-linen/10 bg-transparent hover:border-linen/20"
                )}
                onClick={() => setActiveStep(i)}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
              >
                <div className="flex items-center gap-4">
                  <span
                    className={cn(
                      "font-body text-xs font-medium w-7 h-7 rounded-full border flex items-center justify-center transition-colors duration-300",
                      activeStep === i
                        ? "border-steel text-steel"
                        : "border-linen/20 text-linen/30"
                    )}
                  >
                    {step.step}
                  </span>
                  <span
                    className={cn(
                      "font-body text-[15px] font-medium transition-colors duration-300",
                      activeStep === i ? "text-linen" : "text-linen/40"
                    )}
                  >
                    {step.label[locale]}
                  </span>
                  {activeStep > i && (
                    <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4 text-steel ml-auto">
                      <path d="M4 10l4.5 4.5L16 5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </div>
              </motion.button>
            ))}
          </motion.div>

          {/* Step preview panel */}
          <motion.div
            className="bg-linen/6 border border-linen/10 rounded-2xl overflow-hidden"
            style={{ minHeight: 340 }}
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <div className="p-6 border-b border-linen/10 flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-linen/20" />
              <div className="w-2.5 h-2.5 rounded-full bg-linen/20" />
              <div className="w-2.5 h-2.5 rounded-full bg-linen/20" />
              <span className="ml-auto font-body text-xs text-linen/30">juraspa.pl/configurator</span>
            </div>

            <div className="p-8">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                {/* Step 0: Shape */}
                {activeStep === 0 && (
                  <div>
                    <p className="font-body text-linen/50 text-xs uppercase tracking-widest mb-5">
                      {steps[0].label[locale]}
                    </p>
                    <div className="flex gap-4">
                      {steps[0].options[locale].map((opt, j) => (
                        <button
                          key={j}
                          onClick={() => setSelectedShape(j)}
                          className={cn(
                            "flex flex-col items-center gap-3 p-4 rounded-xl border flex-1 transition-all duration-300",
                            selectedShape === j
                              ? "border-steel/60 bg-steel/10 text-steel"
                              : "border-linen/15 text-linen/40 hover:border-linen/30 hover:text-linen/60"
                          )}
                        >
                          {shapeIcons[j]}
                          <span className="font-body text-xs font-medium">{opt}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 1: Wood */}
                {activeStep === 1 && (
                  <div>
                    <p className="font-body text-linen/50 text-xs uppercase tracking-widest mb-5">
                      {steps[1].label[locale]}
                    </p>
                    <div className="flex gap-4">
                      {steps[1].options[locale].map((opt, j) => {
                        const color = Object.values(woodColors)[j];
                        return (
                          <button
                            key={j}
                            onClick={() => setSelectedWood(j)}
                            className={cn(
                              "flex flex-col items-center gap-3 p-4 rounded-xl border flex-1 transition-all duration-300",
                              selectedWood === j
                                ? "border-linen/40 bg-linen/6"
                                : "border-linen/15 hover:border-linen/25"
                            )}
                          >
                            <div
                              className="w-12 h-12 rounded-lg"
                              style={{
                                background: `linear-gradient(135deg, ${color} 0%, ${color}99 100%)`,
                              }}
                            />
                            <span className="font-body text-xs font-medium text-linen/60">{opt}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Step 2: Heating */}
                {activeStep === 2 && (
                  <div>
                    <p className="font-body text-linen/50 text-xs uppercase tracking-widest mb-5">
                      {steps[2].label[locale]}
                    </p>
                    <div className="flex gap-4">
                      {steps[2].options[locale].map((opt, j) => (
                        <button
                          key={j}
                          onClick={() => setSelectedHeating(j)}
                          className={cn(
                            "flex flex-col items-center gap-3 p-4 rounded-xl border flex-1 transition-all duration-300",
                            selectedHeating === j
                              ? "border-steel/60 bg-steel/10 text-steel"
                              : "border-linen/15 text-linen/40 hover:border-linen/30 hover:text-linen/60"
                          )}
                        >
                          {heatingIcons[j]}
                          <span className="font-body text-xs font-medium">{opt}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 3: Review */}
                {activeStep === 3 && (
                  <div>
                    <p className="font-body text-linen/50 text-xs uppercase tracking-widest mb-5">
                      {steps[3].label[locale]}
                    </p>
                    <div className="space-y-3">
                      {[
                        { label: steps[0].label[locale], value: steps[0].options[locale][selectedShape] },
                        { label: steps[1].label[locale], value: steps[1].options[locale][selectedWood] },
                        { label: steps[2].label[locale], value: steps[2].options[locale][selectedHeating] },
                      ].map((row, j) => (
                        <div key={j} className="flex justify-between items-center py-3 border-b border-linen/10">
                          <span className="font-body text-sm text-linen/40">{row.label}</span>
                          <span className="font-body text-sm font-medium text-linen">{row.value}</span>
                        </div>
                      ))}
                      <div className="pt-4">
                        <a
                          href="#"
                          className="w-full block text-center font-body text-sm font-medium py-3 rounded-[6px] bg-linen text-ink hover:bg-cream transition-colors duration-300"
                        >
                          {locale === "pl" ? "Wyślij zapytanie" : "Send enquiry"}
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          <a
            href="#"
            className="font-body text-[15px] font-medium px-9 py-4 rounded-[6px] bg-linen text-ink hover:bg-cream transition-all duration-300"
          >
            {c.cta[locale]}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
