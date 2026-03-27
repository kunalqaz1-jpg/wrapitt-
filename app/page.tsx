"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Clock3,
  Facebook,
  Instagram,
  MapPin,
  Menu,
  Phone,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import { useState } from "react";

const navLinks = [
  { label: "Menu", href: "#menu" },
  { label: "Story", href: "#story" },
  { label: "Reviews", href: "#reviews" },
  { label: "Visit", href: "#footer" },
];

const utilityItems = [
  { icon: MapPin, label: "Sumerpur, Rajasthan" },
  { icon: Clock3, label: "Open daily - 9 AM to 11 PM" },
  { icon: Phone, label: "+91 90000 12345" },
];

const galleryCards = [
  {
    title: "Golden-hour plates",
    copy: "Signature wraps, poured coffees, and slow comfort dishes styled with soft light and honest warmth.",
    tone: "text",
  },
  {
    title: "Chef-finished brunch",
    copy: "Hand-layered textures and bright, market-led garnish.",
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80",
    tone: "image",
  },
  {
    title: "A room that lingers",
    copy: "Rounded corners, mellow palettes, and an easy cafe hush.",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    tone: "image",
  },
  {
    title: "Coffee, softly roasted",
    copy: "Velvet crema, warm spice notes, and calm table moments.",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80",
    tone: "image",
  },
];

const signatureItems = [
  {
    name: "Tandoori Paneer Wrap",
    description:
      "Charred paneer, smoked mint chutney, pickled onions, crisp greens, and saffron aioli.",
    price: "Rs 295",
    badge: "Best Seller",
  },
  {
    name: "Harissa Chicken Fold",
    description:
      "Fire-roasted chicken, labneh, burnt lemon, herb salad, and a gentle chilli finish.",
    price: "Rs 345",
    badge: "Chef Pick",
  },
  {
    name: "Pistachio Rose Milk Cake",
    description:
      "Soft sponge soaked in cardamom cream with pistachio dust and rose petal crunch.",
    price: "Rs 210",
    badge: "Dessert",
  },
];

const testimonials = [
  {
    quote:
      "Wrappit feels like a little boutique cafe you would expect in a bigger city. The wraps, coffee, and plating are all genuinely polished.",
    name: "Aditi S.",
  },
  {
    quote:
      "The interiors are calm, the food is consistent, and it is one of the easiest places in Sumerpur to recommend when you want something tasteful.",
    name: "Rahul J.",
  },
  {
    quote:
      "Beautiful space, gentle service, and the kind of menu that works for brunch, dates, and late coffee without trying too hard.",
    name: "Meera K.",
  },
];

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
};

function Reveal({ children, className }: RevealProps) {
  return <div className={className}>{children}</div>;
}

type LiftCardProps = {
  children: React.ReactNode;
  className?: string;
};

function LiftCard({ children, className }: LiftCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      whileHover={reduceMotion ? undefined : { y: -8, scale: 1.01 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy: string;
}) {
  return (
    <div className="max-w-2xl space-y-4">
      <span className="inline-flex rounded-full border border-[var(--border-soft)] bg-white/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-coffee-500">
        {eyebrow}
      </span>
      <h2 className="balanced-text font-serif text-4xl leading-none text-mocha-900 md:text-5xl">
        {title}
      </h2>
      <p className="max-w-xl text-[15px] leading-7 text-mocha-900/72 md:text-base">
        {copy}
      </p>
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="px-3 py-3 text-mocha-900 md:px-5 md:py-5">
      <div className="grain-panel mx-auto flex min-h-[calc(100vh-1.5rem)] w-full max-w-[1480px] flex-col overflow-hidden rounded-[36px] border border-white/70 bg-[var(--surface)] shadow-[0_26px_90px_rgba(87,49,31,0.14)] backdrop-blur-xl">
        <div className="border-b border-[var(--border-soft)] bg-white/40 px-4 py-2 text-[11px] tracking-[0.16em] text-mocha-900/60 md:px-8">
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <p className="uppercase">
              Wrappit is now serving all-day cafe specials and evening comfort
              plates.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              {utilityItems.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-1.5">
                  <Icon className="h-3.5 w-3.5 text-coffee-500" strokeWidth={1.8} />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <header className="sticky top-0 z-30 border-b border-[var(--border-soft)] bg-[rgba(249,242,232,0.82)] px-4 py-4 backdrop-blur md:px-8">
          <div className="flex items-center justify-between gap-4">
            <Link
              href="#top"
              className="font-serif text-[2rem] leading-none tracking-tight text-espresso-800"
            >
              Wrappit
            </Link>

            <nav className="hidden items-center gap-8 text-sm text-mocha-900/72 lg:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="hover:text-mocha-900"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <Link
                href="#footer"
                className="hidden rounded-full border border-espresso-800 bg-espresso-800 px-5 py-3 text-sm font-medium text-cream-50 shadow-[0_12px_28px_rgba(83,49,31,0.22)] hover:-translate-y-0.5 hover:bg-coffee-500 md:inline-flex"
              >
                Book a table
              </Link>

              <button
                type="button"
                className="inline-flex rounded-full border border-[var(--border-soft)] bg-white/80 p-3 text-mocha-900 lg:hidden"
                onClick={() => setMenuOpen((open) => !open)}
                aria-label="Toggle navigation menu"
                aria-expanded={menuOpen}
              >
                {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {menuOpen ? (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="mt-4 space-y-2 rounded-[28px] border border-[var(--border-soft)] bg-white/88 p-4 shadow-[0_16px_40px_rgba(83,49,31,0.08)] lg:hidden"
              >
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="block rounded-2xl px-4 py-3 text-sm text-mocha-900/78 hover:bg-cream-100"
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href="#footer"
                  className="mt-2 inline-flex w-full items-center justify-center rounded-full border border-espresso-800 bg-espresso-800 px-5 py-3 text-sm font-medium text-cream-50"
                  onClick={() => setMenuOpen(false)}
                >
                  Book a table
                </Link>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </header>

        <div id="top" className="flex-1 px-4 py-5 md:px-8 md:py-8">
          <Reveal>
            <section className="grid gap-8 overflow-hidden rounded-[34px] border border-white/70 bg-[linear-gradient(135deg,rgba(255,250,244,0.97),rgba(241,229,213,0.95))] p-5 shadow-[0_26px_80px_rgba(95,58,35,0.09)] md:p-8 xl:grid-cols-[1.05fr_0.95fr] xl:items-center xl:p-10">
              <div className="order-2 flex flex-col justify-center gap-6 xl:order-1 xl:pr-8">
                <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--border-soft)] bg-white/72 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-coffee-500">
                  <Sparkles className="h-3.5 w-3.5" strokeWidth={1.8} />
                  Multi-cuisine cafe in Sumerpur
                </div>

                <div className="space-y-5">
                  <h1 className="balanced-text max-w-2xl font-serif text-[3rem] leading-[0.92] tracking-[-0.03em] text-espresso-800 sm:text-[4rem] lg:text-[5.25rem]">
                    Wrapped in comfort, plated with quiet luxury.
                  </h1>
                  <p className="max-w-xl text-base leading-8 text-mocha-900/72 md:text-lg">
                    Wrappit brings together slow coffee, signature wraps, and
                    elevated comfort plates in a warm editorial space designed
                    for easy brunches, late conversations, and polished everyday
                    dining.
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="#menu"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-espresso-800 bg-espresso-800 px-6 py-3.5 text-sm font-medium text-cream-50 shadow-[0_14px_32px_rgba(83,49,31,0.22)] hover:-translate-y-0.5 hover:bg-coffee-500"
                  >
                    Explore the menu
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="#story"
                    className="inline-flex items-center justify-center rounded-full border border-[var(--border-soft)] bg-white/76 px-6 py-3.5 text-sm font-medium text-mocha-900 hover:-translate-y-0.5 hover:border-coffee-500/30 hover:bg-white"
                  >
                    Our story
                  </Link>
                </div>

                <div className="grid gap-3 pt-2 sm:grid-cols-3">
                  {[
                    { value: "4.9/5", label: "Guest rating" },
                    { value: "14+", label: "Signature plates" },
                    { value: "Daily", label: "Fresh bakes & brew" },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-[22px] border border-white/70 bg-white/62 px-4 py-4 shadow-[0_14px_30px_rgba(83,49,31,0.06)]"
                    >
                      <p className="font-serif text-3xl leading-none text-espresso-800">
                        {stat.value}
                      </p>
                      <p className="mt-2 text-sm text-mocha-900/60">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="order-1 xl:order-2">
                <div className="relative min-h-[360px] rounded-[30px] border border-white/70 bg-[#ead9c5] p-4 shadow-[0_20px_60px_rgba(83,49,31,0.12)] sm:min-h-[460px]">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.36),transparent_48%)]" />
                  <div className="relative h-full min-h-[320px] overflow-hidden rounded-[24px] sm:min-h-[420px]">
                    <Image
                      src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1400&q=80"
                      alt="A premium spread of wraps, coffee, and plated dishes."
                      fill
                      priority
                      className="object-cover"
                      sizes="(max-width: 1280px) 100vw, 48vw"
                    />
                  </div>

                  <div className="absolute bottom-6 left-6 max-w-[220px] rounded-[22px] border border-white/80 bg-[rgba(255,250,244,0.88)] p-4 shadow-[0_16px_45px_rgba(83,49,31,0.14)] backdrop-blur">
                    <p className="font-serif text-2xl text-espresso-800">
                      Premium wraps, brunch, and coffee
                    </p>
                    <p className="mt-2 text-sm leading-6 text-mocha-900/68">
                      Crafted for easy afternoons and softly lit evening
                      dinners.
                    </p>
                  </div>

                  <div className="absolute right-6 top-6 hidden w-[190px] rounded-[24px] border border-white/80 bg-white/80 p-2 shadow-[0_16px_40px_rgba(83,49,31,0.14)] backdrop-blur md:block">
                    <div className="relative h-[220px] overflow-hidden rounded-[18px]">
                      <Image
                        src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80"
                        alt="Freshly poured coffee served in warm natural light."
                        fill
                        className="object-cover"
                        sizes="190px"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </Reveal>

          <Reveal className="mt-6 md:mt-8">
            <section className="grid gap-4 lg:grid-cols-4">
              {galleryCards.map((card) => (
                <LiftCard
                  key={card.title}
                  className={`overflow-hidden rounded-[28px] border border-white/70 shadow-[0_18px_45px_rgba(83,49,31,0.08)] ${
                    card.tone === "text"
                      ? "bg-[linear-gradient(180deg,#f5eadb,#efe1cf)] p-6"
                      : "bg-white/76"
                  }`}
                >
                  {card.tone === "text" ? (
                    <div className="flex h-full min-h-[220px] flex-col justify-between">
                      <div className="space-y-4">
                        <span className="inline-flex rounded-full border border-[var(--border-soft)] bg-white/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-coffee-500">
                          Featured mood
                        </span>
                        <h3 className="balanced-text font-serif text-4xl leading-none text-espresso-800">
                          {card.title}
                        </h3>
                        <p className="text-sm leading-7 text-mocha-900/70">
                          {card.copy}
                        </p>
                      </div>
                      <p className="text-sm font-medium text-espresso-800/75">
                        Designed to feel calm, photogenic, and quietly upscale.
                      </p>
                    </div>
                  ) : (
                    <div className="flex h-full flex-col">
                      <div className="relative min-h-[230px] flex-1 overflow-hidden">
                        <Image
                          src={card.image!}
                          alt={card.title}
                          fill
                          className="object-cover"
                          sizes="(max-width: 1024px) 100vw, 25vw"
                        />
                      </div>
                      <div className="space-y-2 p-5">
                        <h3 className="font-serif text-3xl leading-none text-espresso-800">
                          {card.title}
                        </h3>
                        <p className="text-sm leading-6 text-mocha-900/68">
                          {card.copy}
                        </p>
                      </div>
                    </div>
                  )}
                </LiftCard>
              ))}
            </section>
          </Reveal>

          <Reveal className="mt-14">
            <section
              id="story"
              className="grid gap-8 rounded-[32px] border border-white/70 bg-white/60 p-5 shadow-[0_20px_60px_rgba(83,49,31,0.08)] md:p-7 xl:grid-cols-[1.02fr_0.98fr] xl:items-center"
            >
              <div className="relative overflow-hidden rounded-[28px] border border-white/70 bg-cream-200 p-3">
                <div className="relative min-h-[400px] overflow-hidden rounded-[22px]">
                  <Image
                    src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80"
                    alt="Wrappit cafe interior with warm lighting and comfortable seating."
                    fill
                    className="object-cover"
                    sizes="(max-width: 1280px) 100vw, 45vw"
                  />
                </div>
                <div className="absolute bottom-8 left-8 max-w-[230px] rounded-[22px] border border-white/80 bg-[rgba(255,250,244,0.9)] p-4 shadow-[0_18px_40px_rgba(83,49,31,0.14)] backdrop-blur">
                  <div className="flex items-center gap-1 text-coffee-500">
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <Star
                        key={starIndex}
                        className="h-4 w-4 fill-current"
                        strokeWidth={1.6}
                      />
                    ))}
                  </div>
                  <p className="mt-3 font-serif text-2xl leading-none text-espresso-800">
                    4.9 from 380+ local guests
                  </p>
                </div>
              </div>

              <div className="space-y-6 px-1 md:px-4">
                <SectionHeading
                  eyebrow="About Wrappit"
                  title="A warm room for thoughtful meals, small celebrations, and everyday comfort."
                  copy="Rooted in Sumerpur and shaped with a soft luxury cafe sensibility, Wrappit blends the ease of a neighborhood favorite with the polish of a destination stop. The menu stays focused, the lighting stays flattering, and every detail is designed to feel refined without ever becoming distant."
                />

                <div className="grid gap-4 md:grid-cols-2">
                  {[
                    {
                      title: "Food-first identity",
                      copy: "Signature wraps, layered bowls, desserts, and coffee built to be memorable without excess.",
                    },
                    {
                      title: "Approachable premium",
                      copy: "Editorial styling, generous comfort, and service that feels genuinely welcoming.",
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="rounded-[24px] border border-[var(--border-soft)] bg-[rgba(255,252,247,0.82)] p-5"
                    >
                      <h3 className="font-serif text-3xl leading-none text-espresso-800">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-mocha-900/70">
                        {item.copy}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="rounded-[26px] border border-[var(--border-soft)] bg-[linear-gradient(120deg,rgba(245,234,219,0.9),rgba(255,252,247,0.85))] p-5">
                  <p className="text-sm uppercase tracking-[0.18em] text-coffee-500">
                    Guest note
                  </p>
                  <p className="mt-3 font-serif text-3xl leading-none text-espresso-800">
                    &quot;The kind of cafe you dress up a little for, but still
                    feel immediately at ease in.&quot;
                  </p>
                </div>
              </div>
            </section>
          </Reveal>

          <Reveal className="mt-14">
            <section id="menu" className="space-y-8">
              <SectionHeading
                eyebrow="Signature dishes"
                title="A concise menu with standout flavor, soft presentation, and just enough indulgence."
                copy="Wrappit keeps the selection edited and intentional. The result is a menu that reads like a best-of collection instead of a crowded checklist."
              />

              <div className="grid gap-5 lg:grid-cols-3">
                {signatureItems.map((item) => (
                  <LiftCard
                    key={item.name}
                    className="rounded-[30px] border border-white/70 bg-[var(--surface-strong)] p-6 shadow-[0_20px_55px_rgba(83,49,31,0.08)]"
                  >
                    <div className="flex h-full flex-col justify-between gap-8">
                      <div className="space-y-5">
                        <span className="inline-flex rounded-full border border-[var(--border-soft)] bg-cream-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-coffee-500">
                          {item.badge}
                        </span>
                        <div>
                          <h3 className="balanced-text font-serif text-4xl leading-none text-espresso-800">
                            {item.name}
                          </h3>
                          <p className="mt-4 text-sm leading-7 text-mocha-900/70">
                            {item.description}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-end justify-between gap-4 border-t border-[var(--border-soft)] pt-5">
                        <div>
                          <p className="text-xs uppercase tracking-[0.18em] text-mocha-900/42">
                            Served fresh
                          </p>
                          <p className="mt-2 font-serif text-4xl leading-none text-espresso-800">
                            {item.price}
                          </p>
                        </div>
                        <button
                          type="button"
                          className="rounded-full border border-[var(--border-soft)] bg-white px-4 py-2.5 text-sm font-medium text-mocha-900 hover:border-coffee-500/30 hover:-translate-y-0.5"
                        >
                          Add to plan
                        </button>
                      </div>
                    </div>
                  </LiftCard>
                ))}
              </div>
            </section>
          </Reveal>

          <Reveal className="mt-14">
            <section
              id="reviews"
              className="rounded-[34px] border border-white/70 bg-[linear-gradient(180deg,rgba(255,252,247,0.9),rgba(242,229,212,0.88))] p-5 shadow-[0_22px_60px_rgba(83,49,31,0.08)] md:p-7"
            >
              <div className="grid gap-8 xl:grid-cols-[0.8fr_1.2fr]">
                <div className="space-y-5">
                  <SectionHeading
                    eyebrow="Social proof"
                    title="Trusted for comfort, consistency, and the kind of atmosphere people return to."
                    copy="Built like a calm brochure, the experience is polished enough for special plans and welcoming enough for regular afternoons."
                  />

                  <div className="rounded-[28px] border border-white/70 bg-white/76 p-6 shadow-[0_18px_45px_rgba(83,49,31,0.08)]">
                    <p className="font-serif text-7xl leading-none text-espresso-800">
                      4.9
                    </p>
                    <div className="mt-4 flex items-center gap-1 text-coffee-500">
                      {Array.from({ length: 5 }).map((_, index) => (
                        <Star
                          key={index}
                          className="h-5 w-5 fill-current"
                          strokeWidth={1.6}
                        />
                      ))}
                    </div>
                    <p className="mt-4 text-sm leading-7 text-mocha-900/68">
                      Rated highly for ambience, plating, and a menu that feels
                      curated rather than crowded.
                    </p>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  {testimonials.map((item) => (
                    <LiftCard
                      key={item.name}
                      className="rounded-[28px] border border-white/70 bg-white/78 p-5 shadow-[0_18px_45px_rgba(83,49,31,0.06)]"
                    >
                      <div className="flex h-full flex-col justify-between gap-6">
                        <div className="flex items-center gap-1 text-coffee-500">
                          {Array.from({ length: 5 }).map((_, index) => (
                            <Star
                              key={index}
                              className="h-4 w-4 fill-current"
                              strokeWidth={1.6}
                            />
                          ))}
                        </div>
                        <p className="text-sm leading-7 text-mocha-900/72">
                          {item.quote}
                        </p>
                        <p className="font-medium text-espresso-800">{item.name}</p>
                      </div>
                    </LiftCard>
                  ))}
                </div>
              </div>
            </section>
          </Reveal>
        </div>

        <Reveal>
          <footer
            id="footer"
            className="border-t border-[var(--border-soft)] bg-[rgba(249,242,232,0.72)] px-4 py-6 md:px-8 md:py-8"
          >
            <div className="rounded-[32px] border border-white/70 bg-[linear-gradient(135deg,rgba(83,49,31,0.94),rgba(111,73,51,0.92))] p-6 text-cream-50 shadow-[0_22px_60px_rgba(83,49,31,0.18)] md:p-8">
              <div className="grid gap-10 xl:grid-cols-[1fr_1.1fr]">
                <div className="space-y-5">
                  <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-cream-50/78">
                    Visit Wrappit
                  </span>
                  <h2 className="balanced-text max-w-xl font-serif text-4xl leading-none text-cream-50 md:text-5xl">
                    End the day with warm plates, better coffee, and a table
                    worth staying at.
                  </h2>
                  <p className="max-w-xl text-sm leading-7 text-cream-50/72 md:text-base">
                    Whether it is a long brunch, a soft evening date, or your
                    regular coffee stop, Wrappit is designed to feel polished,
                    welcoming, and easy to come back to.
                  </p>
                  <Link
                    href="#top"
                    className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/12 px-5 py-3 text-sm font-medium text-cream-50 hover:-translate-y-0.5 hover:bg-white/18"
                  >
                    Reserve your table
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-3">
                  <div>
                    <p className="text-sm uppercase tracking-[0.18em] text-cream-50/50">
                      Location
                    </p>
                    <p className="mt-4 text-sm leading-7 text-cream-50/74">
                      Main Market Road
                      <br />
                      Sumerpur, Rajasthan
                    </p>
                  </div>
                  <div>
                    <p className="text-sm uppercase tracking-[0.18em] text-cream-50/50">
                      Hours
                    </p>
                    <p className="mt-4 text-sm leading-7 text-cream-50/74">
                      Daily
                      <br />
                      9:00 AM - 11:00 PM
                    </p>
                  </div>
                  <div>
                    <p className="text-sm uppercase tracking-[0.18em] text-cream-50/50">
                      Quick links
                    </p>
                    <div className="mt-4 space-y-3 text-sm text-cream-50/74">
                      {navLinks.map((link) => (
                        <Link
                          key={link.label}
                          href={link.href}
                          className="block hover:text-cream-50"
                        >
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm uppercase tracking-[0.18em] text-cream-50/50">
                      Social
                    </p>
                    <div className="mt-4 flex items-center gap-3">
                      {[
                        { href: "https://instagram.com", icon: Instagram, label: "Instagram" },
                        { href: "https://facebook.com", icon: Facebook, label: "Facebook" },
                      ].map(({ href, icon: Icon, label }) => (
                        <a
                          key={label}
                          href={href}
                          aria-label={label}
                          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-cream-50 hover:-translate-y-0.5 hover:bg-white/16"
                        >
                          <Icon className="h-4.5 w-4.5" strokeWidth={1.9} />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </footer>
        </Reveal>
      </div>
    </main>
  );
}
