export type Locale = "pl" | "en";

export const content = {
  nav: {
    logo: "JuraSpa",
    links: {
      pl: ["Produkty", "Konfigurator", "O nas", "B2B"],
      en: ["Products", "Configurator", "About", "B2B"],
    },
    cta: { pl: "Zapytaj o wycenę", en: "Request a Quote" },
  },

  hero: {
    headline: {
      pl: "Drewniane spa dla polskiego ogrodu",
      en: "Handcrafted wooden spas for the Polish outdoors",
    },
    subheadline: {
      pl: "Balie ogrodowe, jacuzzi i morsowanie — budowane na zamówienie w Olkuszu.",
      en: "Bespoke garden tubs, jacuzzis, and cold plunges — built to order in Olkusz, Poland.",
    },
    primaryCta: { pl: "Skonfiguruj swoją", en: "Configure Yours" },
    secondaryCta: { pl: "Zapytaj o wycenę", en: "Request a Quote" },
    trust: {
      pl: [
        "Wyprodukowano w Polsce",
        "Rodzinna manufaktura od 2012",
        "Budowane na zamówienie",
        "Dostawa na terenie całej UE",
      ],
      en: [
        "Made in Poland",
        "Family workshop since 2012",
        "Custom-built to order",
        "Ships across EU",
      ],
    },
  },

  products: {
    heading: { pl: "Znajdź swoją balię", en: "Find Your Tub" },
    subheading: {
      pl: "Trzy rodziny produktów. Jedna filozofia: jakość bez kompromisów.",
      en: "Three product families. One philosophy: quality without compromise.",
    },
    items: [
      {
        id: "balie",
        name: { pl: "Balie Ogrodowe", en: "Garden Hot Tubs" },
        tagline: { pl: "Ciepło, wspólnie, tradycyjnie", en: "Hot, social, traditional" },
        chips: {
          pl: ["Opalanie drewnem", "4–8 osób", "Rozmiary na zamówienie"],
          en: ["Wood-fired", "4–8 persons", "Custom sizes"],
        },
        tone: "warm" as const,
      },
      {
        id: "jacuzzi",
        name: { pl: "Jacuzzi", en: "Jacuzzi" },
        tagline: { pl: "Podgrzewane dysze, relaks premium", en: "Heated jets, premium relaxation" },
        chips: {
          pl: ["Z dyszami", "2–6 osób", "Elektryczne lub drewno"],
          en: ["Jet-powered", "2–6 persons", "Electric or wood"],
        },
        tone: "neutral" as const,
      },
      {
        id: "morsowanie",
        name: { pl: "Morsowanie", en: "Cold Plunge" },
        tagline: { pl: "Zimna woda, rytuał regeneracji", en: "Cold plunge, recovery ritual" },
        chips: {
          pl: ["0–15°C", "1–4 osoby", "Stalowa wkładka"],
          en: ["0–15°C", "1–4 persons", "Stainless liner"],
        },
        tone: "cool" as const,
      },
    ],
    cta: { pl: "Skonfiguruj", en: "Configure" },
  },

  configurator: {
    heading: { pl: "Zbuduj swoją balię, krok po kroku", en: "Build your tub, step by step" },
    body: {
      pl: "Jeden wybór na raz. Każda opcja zwizualizowana. Zero presji — tylko gotowa konfiguracja, którą możesz zapisać i przesłać do wyceny.",
      en: "One choice at a time. Every option visualised. No pressure, no cart — just a final configuration you can save and send us for a quote.",
    },
    cta: { pl: "Rozpocznij konfigurator", en: "Start Configurator" },
    steps: [
      {
        step: 1,
        label: { pl: "Wybierz kształt", en: "Choose shape" },
        options: {
          pl: ["Okrągła", "Owalna", "Prostokątna"],
          en: ["Circular", "Oval", "Rectangular"],
        },
      },
      {
        step: 2,
        label: { pl: "Wybierz drewno", en: "Choose wood" },
        options: { pl: ["Dąb", "Świerk", "Modrzew"], en: ["Oak", "Spruce", "Larch"] },
      },
      {
        step: 3,
        label: { pl: "Wybierz ogrzewanie", en: "Choose heating" },
        options: {
          pl: ["Opalanie drewnem", "Elektryczne", "Brak"],
          en: ["Wood-fired", "Electric", "None"],
        },
      },
      {
        step: 4,
        label: { pl: "Przejrzyj", en: "Review" },
        options: { pl: [], en: [] },
      },
    ],
  },

  social: {
    heading: { pl: "Zaufali nam", en: "They trusted us" },
    testimonials: [
      {
        quote: {
          pl: "Używamy jej każdego wieczoru z dziećmi — stała się powodem, dla którego zimą wychodzimy na zewnątrz.",
          en: "We use it every evening with the kids — it became the reason we're outside in winter now.",
        },
        name: "Marta K.",
        city: "Kraków",
      },
      {
        quote: {
          pl: "Jakość drewna jest wyjątkowa. Trzy lata później wygląda lepiej niż pierwszego dnia.",
          en: "The wood quality is exceptional. Three years later, looks better than day one.",
        },
        name: "Tomasz W.",
        city: "Gdańsk",
      },
    ],
    workshop: {
      caption: {
        pl: "Zbudowana przez rodzinną manufakturę w Olkuszu. Każda balia przechodzi przez 12 par rąk zanim dotrze do Ciebie.",
        en: "Built by a family workshop in Olkusz, Poland. Every tub goes through 12 hands before it reaches yours.",
      },
    },
    stats: [
      { value: "10+", label: { pl: "lat doświadczenia", en: "years experience" } },
      { value: "1,200+", label: { pl: "dostarczonych balii", en: "tubs delivered" } },
      { value: "100%", label: { pl: "na zamówienie", en: "custom-made" } },
    ],
  },

  twoPaths: {
    heading: { pl: "Twoja następna balia czeka", en: "Your next tub is waiting" },
    cards: [
      {
        id: "home",
        headline: { pl: "Do Twojego ogrodu", en: "For Your Garden" },
        body: {
          pl: "Balie ogrodowe, jacuzzi i morsowanie — zaprojektowane pod Twoją przestrzeń.",
          en: "Custom-built wooden tubs, jacuzzis, and cold plunges — designed around your space.",
        },
        cta: { pl: "Skonfiguruj swoją", en: "Configure Yours" },
        tone: "home" as const,
      },
      {
        id: "b2b",
        headline: { pl: "Dla hoteli, spa i centrów wellness", en: "For Hotels & Spas" },
        body: {
          pl: "Ceny hurtowe, indywidualne wykończenia, budowa komercyjna. Dedykowane wsparcie B2B.",
          en: "Volume pricing, custom finishes, commercial-grade builds. Dedicated B2B support.",
        },
        cta: { pl: "Skontaktuj się z B2B", en: "Talk to Our B2B Team" },
        tone: "b2b" as const,
      },
    ],
  },
} as const;
