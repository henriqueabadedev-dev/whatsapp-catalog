"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Camera,
  Menu,
  MessageCircle,
  Search,
  ShoppingBag,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { STORE_CONFIG } from "@/data/catalog";
import { createWhatsAppUrl } from "@/lib/whatsapp";
import { EASE_OUT_CUBIC } from "@/lib/motion";

export interface CatalogNavbarProps {
  bagCount: number;
  searchQuery: string;
  activeCategory: string;
  onSearchChange: (value: string) => void;
  onSelectCategory: (category: string) => void;
  onOpenBag: () => void;
}

export function CatalogNavbar({
  bagCount,
  searchQuery,
  activeCategory,
  onSearchChange,
  onSelectCategory,
  onOpenBag,
}: CatalogNavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        toggleRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  const directHelpUrl = createWhatsAppUrl(
    "Olá! Vim pelo catálogo online e gostaria de falar com a atendente."
  );

  const handleCategoryNav = (category: string) => {
    setMobileOpen(false);
    onSelectCategory(category);
    const el = document.getElementById("catalogo");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-40">
      {/* Top Dark Utility Bar (matches reference top strip) */}
      <div className="bg-[var(--ct-dark-2)] text-white/85 text-xs border-b border-white/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10 h-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 truncate">
            <a
              href={directHelpUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white transition-[color] duration-150"
            >
              <MessageCircle
                className="h-3.5 w-3.5 text-[var(--ct-crimson)] shrink-0"
                aria-hidden="true"
              />
              <span className="tabular-nums">
                WhatsApp: {STORE_CONFIG.whatsappDisplay}
              </span>
            </a>
            <span className="hidden md:inline text-white/30">|</span>
            <span className="hidden md:inline text-white/65">
              {STORE_CONFIG.hours}
            </span>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <a
              href={directHelpUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram da loja"
              className="hidden sm:inline-flex items-center gap-1 text-white/70 hover:text-white transition-[color] duration-150"
            >
              <Camera className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{STORE_CONFIG.instagramHandle}</span>
            </a>

            <span className="hidden sm:inline text-white/25">|</span>

            <span className="hidden sm:inline text-white/70">BRL (R$)</span>

            <button
              type="button"
              data-testid="navbar-bag-button"
              onClick={onOpenBag}
              aria-label={`Abrir sacola com ${bagCount} ${
                bagCount === 1 ? "item" : "itens"
              }`}
              className="inline-flex items-center gap-1.5 font-medium text-white hover:text-[var(--ct-crimson)] cursor-pointer transition-[color] duration-150"
            >
              <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sacola</span>
              <span
                data-testid="bag-count"
                className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-[var(--ct-crimson)] text-white text-[10px] font-semibold tabular-nums"
              >
                {bagCount}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Main White Fashion Store Header */}
      <div className="bg-[var(--ct-surface)] border-b border-[var(--ct-rule)]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10 h-[76px] flex items-center justify-between gap-4">
          {/* Pure Emblem Logo (zero words, per user request) */}
          <a
            href="#topo"
            className="inline-flex items-center justify-center shrink-0 p-1 rounded-[var(--ct-radius)] hover:opacity-85 transition-opacity duration-150"
            aria-label="Ir para o início da loja"
          >
            <BrandLogo variant="on-light" className="h-11 w-11" />
          </a>

          {/* Center Navigation */}
          <nav
            aria-label="Navegação principal"
            className="hidden lg:flex items-center h-full"
          >
            <a
              href="#topo"
              onClick={() => onSelectCategory("Tudo")}
              className={`h-full px-5 inline-flex items-center text-xs font-semibold tracking-wider uppercase transition-[background-color,color] duration-150 ${
                activeCategory === "Tudo"
                  ? "bg-[#EAEAEA] text-[var(--ct-crimson)]"
                  : "text-[var(--ct-ink-2)] hover:text-[var(--ct-crimson)]"
              }`}
            >
              Início
            </a>
            <button
              type="button"
              onClick={() => handleCategoryNav("Masculino")}
              className={`h-full px-5 inline-flex items-center text-xs font-semibold tracking-wider uppercase cursor-pointer transition-[background-color,color] duration-150 ${
                activeCategory === "Masculino"
                  ? "bg-[#EAEAEA] text-[var(--ct-crimson)]"
                  : "text-[var(--ct-ink-2)] hover:text-[var(--ct-crimson)]"
              }`}
            >
              Masculino
            </button>
            <button
              type="button"
              onClick={() => handleCategoryNav("Feminino")}
              className={`h-full px-5 inline-flex items-center text-xs font-semibold tracking-wider uppercase cursor-pointer transition-[background-color,color] duration-150 ${
                activeCategory === "Feminino"
                  ? "bg-[#EAEAEA] text-[var(--ct-crimson)]"
                  : "text-[var(--ct-ink-2)] hover:text-[var(--ct-crimson)]"
              }`}
            >
              Feminino
            </button>
            <a
              href="#destaque"
              className="h-full px-5 inline-flex items-center text-xs font-semibold tracking-wider uppercase text-[var(--ct-ink-2)] hover:text-[var(--ct-crimson)] transition-[color] duration-150"
            >
              Destaque
            </a>
            <a
              href="#vitrines"
              className="h-full px-5 inline-flex items-center text-xs font-semibold tracking-wider uppercase text-[var(--ct-ink-2)] hover:text-[var(--ct-crimson)] transition-[color] duration-150"
            >
              Ofertas
            </a>
            <a
              href="#atendimento"
              className="h-full px-5 inline-flex items-center text-xs font-semibold tracking-wider uppercase text-[var(--ct-ink-2)] hover:text-[var(--ct-crimson)] transition-[color] duration-150"
            >
              Contato
            </a>
          </nav>

          {/* Inline Search Input + Mobile Menu Button */}
          <div className="flex items-center gap-2.5">
            <div className="relative hidden sm:block w-52 xl:w-64">
              <label htmlFor="header-search-input" className="sr-only">
                Buscar peças no catálogo
              </label>
              <input
                id="header-search-input"
                data-testid="catalog-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Buscar peças..."
                className="w-full h-10 pl-3.5 pr-9 border border-[var(--ct-rule)] bg-[var(--ct-surface)] text-xs text-[var(--ct-ink)] placeholder:text-[var(--ct-muted)] rounded-[var(--ct-radius)]"
              />
              <Search
                className="h-4 w-4 text-[var(--ct-muted)] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
            </div>

            <button
              ref={toggleRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="menu-mobile-catalogo"
              aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-[var(--ct-rule-2)] bg-[var(--ct-surface)] text-[var(--ct-ink)] rounded-[var(--ct-radius)] cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="menu-mobile-catalogo"
            initial={shouldReduceMotion ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: EASE_OUT_CUBIC }}
            className="lg:hidden border-b border-[var(--ct-rule)] bg-[var(--ct-surface)] px-5 py-4 space-y-3 shadow-sm"
          >
            <div className="relative sm:hidden">
              <label htmlFor="mobile-search-input" className="sr-only">
                Buscar peças
              </label>
              <input
                id="mobile-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Buscar peças, tecidos ou Ref."
                className="w-full h-10 pl-3.5 pr-9 border border-[var(--ct-rule-2)] bg-[var(--ct-bg-2)] text-sm text-[var(--ct-ink)] rounded-[var(--ct-radius)]"
              />
              <Search
                className="h-4 w-4 text-[var(--ct-muted)] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
            </div>

            <nav
              aria-label="Navegação móvel"
              className="flex flex-col divide-y divide-[var(--ct-rule)] text-xs font-semibold uppercase tracking-wider"
            >
              <button
                type="button"
                onClick={() => handleCategoryNav("Tudo")}
                className="py-3 text-left text-[var(--ct-ink)] cursor-pointer"
              >
                Toda a Coleção
              </button>
              <button
                type="button"
                onClick={() => handleCategoryNav("Masculino")}
                className="py-3 text-left text-[var(--ct-ink)] cursor-pointer"
              >
                Masculino
              </button>
              <button
                type="button"
                onClick={() => handleCategoryNav("Feminino")}
                className="py-3 text-left text-[var(--ct-ink)] cursor-pointer"
              >
                Feminino
              </button>
              <a
                href="#destaque"
                onClick={() => setMobileOpen(false)}
                className="py-3 text-[var(--ct-ink)]"
              >
                Destaque da Semana
              </a>
              <a
                href="#vitrines"
                onClick={() => setMobileOpen(false)}
                className="py-3 text-[var(--ct-ink)]"
              >
                Ofertas & Mais Pedidos
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
