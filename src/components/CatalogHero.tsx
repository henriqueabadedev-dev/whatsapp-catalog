"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  BadgePercent,
  Headphones,
  RefreshCcw,
  Truck,
} from "lucide-react";
import { EASE_OUT_QUART } from "@/lib/motion";

export interface CatalogHeroProps {
  onSelectCategory: (category: string) => void;
}

const HERO_SLIDES = [
  {
    id: "exclusive",
    kicker: "Melhor Coleção",
    headline: "MODA EXCLUSIVA 2026",
    ctaLabel: "COMPRAR AGORA",
    targetCategory: "Tudo",
    image: "/images/catalogo/hero-dark-fashion.jpg",
    alt: "Homem em terno preto ajustando a lapela sob iluminação dramática de estúdio",
    isSeamlessDark: true,
  },
  {
    id: "womenswear",
    kicker: "Fibras Naturais",
    headline: "COLEÇÃO FEMININA 2026",
    ctaLabel: "COMPRAR AGORA",
    targetCategory: "Feminino",
    image: "/images/catalogo/hero-editorial.jpg",
    alt: "Conjunto feminino de alfaiataria em linho aveia",
    isSeamlessDark: false,
  },
  {
    id: "menswear",
    kicker: "Alfaiataria Slim",
    headline: "LINHA MASCULINA 2026",
    ctaLabel: "COMPRAR AGORA",
    targetCategory: "Masculino",
    image: "/images/catalogo/menswear-blazer.jpg",
    alt: "Blazer masculino grafite sobre gola alta preta",
    isSeamlessDark: false,
  },
] as const;

const BENEFITS = [
  {
    icon: RefreshCcw,
    title: "Troca Garantida",
    subtitle: "Primeira troca grátis em 7 dias",
  },
  {
    icon: BadgePercent,
    title: "5% Off no Pix",
    subtitle: "Ou até 6x sem juros no cartão",
  },
  {
    icon: Truck,
    title: "Entrega Expressa",
    subtitle: "Motoboy local ou envio Brasil",
  },
  {
    icon: Headphones,
    title: "Atendente Online",
    subtitle: "Pedido direto no WhatsApp",
  },
] as const;

export function CatalogHero({ onSelectCategory }: CatalogHeroProps) {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const slide = HERO_SLIDES[activeSlideIndex];

  const handleHeroCta = () => {
    onSelectCategory(slide.targetCategory);
    document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="topo">
      {/* 1:1 High-Contrast Pitch-Black Hero Banner (matches reference screenshot 1) */}
      <div className="relative bg-[#090909] text-white overflow-hidden select-none">
        {/* Left Vertical Square Slide Indicators pinned near viewport left edge */}
        <div
          className="hidden md:flex flex-col gap-2.5 absolute left-6 lg:left-12 top-1/2 -translate-y-1/2 z-30"
          role="group"
          aria-label="Alternar banner principal"
        >
          {HERO_SLIDES.map((item, idx) => {
            const active = idx === activeSlideIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveSlideIndex(idx)}
                aria-label={`Slide ${idx + 1}: ${item.headline}`}
                aria-pressed={active}
                className="flex items-center py-0.5 cursor-pointer group"
              >
                <span
                  className={`w-[11px] h-[11px] border-[2px] transition-colors duration-150 ${
                    active
                      ? "border-white bg-transparent"
                      : "border-white/35 bg-transparent group-hover:border-white/75"
                  }`}
                />
                {active && (
                  <span
                    className="w-7 h-[1px] bg-white/85 ml-2.5"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Centered Stage preserving full head-to-watch portrait + right-half crisp headline */}
        <div className="max-w-[1360px] mx-auto relative h-[480px] sm:h-[540px] lg:h-[600px] flex items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: EASE_OUT_QUART }}
              className="absolute inset-0 pointer-events-none"
            >
              {slide.isSeamlessDark ? (
                /* Primary chiaroscuro portrait: zero dark fog over the model, full torso + watch visible */
                <div className="relative w-full lg:w-[82%] h-full">
                  <Image
                    src={slide.image}
                    alt={slide.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 1120px"
                    className="object-cover sm:object-contain object-left-bottom lg:object-bottom"
                  />
                  {/* Subtle edge feathering into #090909 on left/right seams + mobile readability gradient */}
                  <div
                    className="hidden sm:block absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#090909] to-transparent"
                    aria-hidden="true"
                  />
                  <div
                    className="hidden sm:block absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#090909] to-transparent"
                    aria-hidden="true"
                  />
                  <div
                    className="sm:hidden absolute inset-0 bg-gradient-to-t from-[#090909] via-[#090909]/55 to-transparent"
                    aria-hidden="true"
                  />
                </div>
              ) : (
                /* Secondary slides framed cleanly on the left with dark blend into #090909 */
                <div className="relative w-full lg:w-[54%] h-full">
                  <Image
                    src={slide.image}
                    alt={slide.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 720px"
                    className="object-cover object-top opacity-75 lg:opacity-85"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-r from-[#090909]/40 via-transparent to-[#090909]"
                    aria-hidden="true"
                  />
                  <div
                    className="sm:hidden absolute inset-0 bg-[#090909]/60"
                    aria-hidden="true"
                  />
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Right-Half Minimal Luxury Typography Block (exact match to screenshot 1) */}
          <div className="relative z-20 w-full px-6 sm:px-10 lg:px-12 pt-36 sm:pt-16 lg:pt-14">
            <div className="sm:ml-[42%] lg:ml-[48%] max-w-[620px]">
              <motion.div
                key={slide.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.32, ease: EASE_OUT_QUART }}
              >
                <p className="text-[14px] sm:text-[15px] font-medium text-white tracking-normal mb-1">
                  {slide.kicker}
                </p>

                <h1 className="ct-display text-[1.75rem] sm:text-[2.35rem] lg:text-[2.75rem] font-extrabold leading-[1.1] tracking-[0.02em] text-white uppercase">
                  {slide.headline}
                </h1>

                {/* Continuous White-Crimson-White Bar (no gaps, exact reference mark) */}
                <div className="flex items-center mt-2.5" aria-hidden="true">
                  <span className="w-3.5 h-[3px] bg-white" />
                  <span className="w-3 h-[3px] bg-[var(--ct-crimson)]" />
                  <span className="w-3.5 h-[3px] bg-white" />
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={handleHeroCta}
                    className="inline-flex items-center justify-center h-[40px] px-7 border border-white/40 hover:border-white bg-transparent hover:bg-white text-white hover:text-[#090909] text-[11px] font-semibold tracking-[0.12em] uppercase cursor-pointer active:scale-[0.98] transition-[background-color,color,border-color,transform] duration-150"
                  >
                    {slide.ctaLabel}
                  </button>
                </div>

                {/* Mobile Slide Dots */}
                <div className="flex md:hidden items-center gap-2.5 mt-6">
                  {HERO_SLIDES.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveSlideIndex(idx)}
                      aria-label={`Slide ${idx + 1}`}
                      className={`w-2.5 h-2.5 border transition-colors duration-150 ${
                        idx === activeSlideIndex
                          ? "border-white bg-white"
                          : "border-white/40 bg-transparent"
                      }`}
                    />
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* 4-Column Benefits Strip (matches reference screenshot 2 top) */}
      <div className="bg-[var(--ct-surface)] py-10 sm:py-12 border-b border-[var(--ct-rule)]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {BENEFITS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="border border-[var(--ct-rule)] bg-[#FAFAFA] px-6 py-7 text-center flex flex-col items-center gap-2.5 rounded-[var(--ct-radius)]"
                >
                  <Icon
                    className="h-8 w-8 text-[var(--ct-crimson)] stroke-[1.5]"
                    aria-hidden="true"
                  />
                  <h2 className="text-sm font-semibold text-[var(--ct-ink)] mt-1">
                    {item.title}
                  </h2>
                  <p className="text-xs text-[var(--ct-muted)]">
                    {item.subtitle}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
