"use client";

import { motion } from "framer-motion";
import { content, type Locale } from "@/lib/content";

const ease = [0.25, 0.1, 0.25, 1] as [number, number, number, number];

function fadeUp(delay: number) {
  return {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease, delay },
  };
}

const trustIcons = [
  <svg key="pl" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-4 h-4">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253" />
  </svg>,
  <svg key="fam" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-4 h-4">
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12 11.204 3.045c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
  </svg>,
  <svg key="custom" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-4 h-4">
    <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17 17.25 21A2.652 2.652 0 0 0 21 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 1 1-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 0 0 4.486-6.336l-3.276 3.277a3.004 3.004 0 0 1-2.25-2.25l3.276-3.276a4.5 4.5 0 0 0-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437 1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008Z" />
  </svg>,
  <svg key="eu" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-4 h-4">
    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 0 0-3.213-9.193 2.056 2.056 0 0 0-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 0 0-10.026 0 1.106 1.106 0 0 0-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
  </svg>,
];

interface HeroProps {
  locale: Locale;
}

export function Hero({ locale }: HeroProps) {
  const c = content.hero;

  return (
    <section className="relative min-h-screen flex flex-col" id="hero">
      {/* Background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            "linear-gradient(160deg, #1a2a1e 0%, #2B3A2E 30%, #1C2E24 60%, #0e1a11 100%)",
        }}
      >
        {/* Texture overlay */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.15'/%3E%3C/svg%3E")`,
            backgroundSize: "200px 200px",
          }}
        />
        {/* Radial highlight */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background:
              "radial-gradient(ellipse 70% 60% at 60% 40%, rgba(138, 160, 174, 0.3) 0%, transparent 70%)",
          }}
        />
        {/* Warm bottom fade */}
        <div
          className="absolute bottom-0 left-0 right-0 h-1/3"
          style={{
            background:
              "linear-gradient(to top, rgba(245, 241, 234, 0.08) 0%, transparent 100%)",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col max-w-7xl mx-auto w-full px-6 lg:px-10 pt-40 pb-20">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <motion.p
            className="font-body text-steel-light text-sm font-medium tracking-[0.15em] uppercase mb-6"
            {...fadeUp(0.1)}
          >
            Olkusz, Polska — {new Date().getFullYear()}
          </motion.p>

          {/* H1 */}
          <motion.h1
            className="font-display text-linen text-5xl lg:text-7xl font-light leading-[1.08] mb-7"
            {...fadeUp(0.25)}
          >
            {c.headline[locale]}
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            className="font-body text-linen/70 text-lg lg:text-xl leading-relaxed mb-12 max-w-xl"
            {...fadeUp(0.4)}
          >
            {c.subheadline[locale]}
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex flex-wrap gap-4"
            {...fadeUp(0.55)}
          >
            <a
              href="#"
              className="font-body text-[15px] font-medium px-8 py-4 rounded-[6px] bg-linen text-ink hover:bg-cream transition-all duration-300"
            >
              {c.primaryCta[locale]}
            </a>
            <a
              href="#"
              className="font-body text-[15px] font-medium px-8 py-4 rounded-[6px] border border-linen/50 text-linen hover:border-linen hover:bg-linen/10 transition-all duration-300"
            >
              {c.secondaryCta[locale]}
            </a>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="mt-auto pt-16 flex items-center gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <div className="w-px h-10 bg-linen/30" />
          <span className="font-body text-xs text-linen/40 tracking-widest uppercase">Scroll</span>
        </motion.div>
      </div>

      {/* Trust strip */}
      <motion.div
        className="relative z-10 border-t border-linen/10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.8 }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-0 sm:divide-x sm:divide-linen/15">
            {c.trust[locale].map((item, i) => (
              <div key={i} className="flex items-center gap-2.5 sm:px-8 first:pl-0 last:pr-0">
                <span className="text-steel">{trustIcons[i]}</span>
                <span className="font-body text-sm text-linen/70 font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
