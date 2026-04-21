"use client";

import { useState } from "react";
import type { Locale } from "@/lib/content";
import { Navbar } from "@/components/nav/Navbar";
import { Hero } from "@/components/sections/Hero";
import { ProductFamilies } from "@/components/sections/ProductFamilies";
import { ConfiguratorTeaser } from "@/components/sections/ConfiguratorTeaser";
import { SocialProof } from "@/components/sections/SocialProof";
import { TwoPaths } from "@/components/sections/TwoPaths";

function Footer({ locale }: { locale: Locale }) {
  return (
    <footer className="bg-ink py-12 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
        <div>
          <span className="font-display text-linen text-lg font-medium">JuraSpa</span>
          <p className="font-body text-stone text-sm mt-1">
            {locale === "pl"
              ? "Rodzinna manufaktura · Olkusz, Polska"
              : "Family workshop · Olkusz, Poland"}
          </p>
        </div>
        <p className="font-body text-stone text-xs">
          © {new Date().getFullYear()} JuraSpa.{" "}
          {locale === "pl" ? "Wszelkie prawa zastrzeżone." : "All rights reserved."}
        </p>
      </div>
    </footer>
  );
}

export function LocaleProvider() {
  const [locale, setLocale] = useState<Locale>("pl");

  return (
    <>
      <Navbar locale={locale} onLocaleChange={setLocale} />
      <main>
        <Hero locale={locale} />
        <ProductFamilies locale={locale} />
        <ConfiguratorTeaser locale={locale} />
        <SocialProof locale={locale} />
        <TwoPaths locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  );
}
