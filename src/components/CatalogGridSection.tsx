"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Check, MessageCircle, Plus, X } from "lucide-react";
import {
  ALL_SIZES,
  CATEGORIES,
  type CatalogProduct,
  type ProductCategory,
  type SizeOption,
} from "@/data/catalog";
import { formatBRL } from "@/lib/whatsapp";
import { TAB_SPRING } from "@/lib/motion";

export interface CatalogGridSectionProps {
  products: CatalogProduct[];
  activeCategory: "Tudo" | ProductCategory;
  activeSize: SizeOption | null;
  searchQuery: string;
  onSelectCategory: (category: string) => void;
  onSelectSize: (size: SizeOption | null) => void;
  onClearFilters: () => void;
  onInspectProduct: (product: CatalogProduct, preselectedColorIndex?: number) => void;
  onQuickAddBag: (product: CatalogProduct, colorIndex: number) => void;
}

type SortOption = "featured" | "price-asc" | "price-desc";

export function CatalogGridSection({
  products,
  activeCategory,
  activeSize,
  searchQuery,
  onSelectCategory,
  onSelectSize,
  onClearFilters,
  onInspectProduct,
  onQuickAddBag,
}: CatalogGridSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [cardColors, setCardColors] = useState<Record<string, number>>({});
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const list = products.filter((item) => {
      if (activeCategory !== "Tudo") {
        if (activeCategory === "Masculino" || activeCategory === "Feminino") {
          if (item.department !== activeCategory) return false;
        } else if (item.category !== activeCategory) {
          return false;
        }
      }
      if (activeSize && !item.sizes.includes(activeSize)) {
        return false;
      }
      if (normalizedQuery) {
        const haystack =
          `${item.name} ${item.category} ${item.department} ${item.sku} ${item.fabric}`.toLowerCase();
        if (!haystack.includes(normalizedQuery)) {
          return false;
        }
      }
      return true;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [products, activeCategory, activeSize, searchQuery, sortBy]);

  const handleQuickAdd = (product: CatalogProduct, colorIdx: number) => {
    onQuickAddBag(product, colorIdx);
    setJustAddedId(product.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 1500);
  };

  const hasActiveFilters =
    activeCategory !== "Tudo" ||
    activeSize !== null ||
    searchQuery.trim() !== "";

  const promoWomen = products.find((p) => p.id === "conjunto-linho-aveia") ?? products[1];
  const promoMen = products.find((p) => p.id === "terno-slim-obsidian") ?? products[0];

  return (
    <section
      id="catalogo"
      className="py-14 sm:py-20 bg-[var(--ct-surface)] border-b border-[var(--ct-rule)]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10 space-y-10">
        {/* Centered Reference Section Heading + Signature Crimson/Gray Bar */}
        <div className="text-center space-y-3">
          <h2 className="ct-display text-2xl sm:text-3xl font-bold uppercase tracking-wider text-[var(--ct-ink)]">
            Nova Coleção
          </h2>
          <div className="flex items-center justify-center gap-1" aria-hidden="true">
            <span className="w-6 h-[3px] bg-[var(--ct-crimson)]" />
            <span className="w-6 h-[3px] bg-[var(--ct-rule-2)]" />
          </div>
          <p className="text-sm text-[var(--ct-muted)] max-w-[52ch] mx-auto">
            Clique em qualquer peça para escolher tamanho e cor e enviar o
            pedido pronto para nossa atendente no WhatsApp.
          </p>
        </div>

        {/* Filter Bar: Categories + Sizes + Sort */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[var(--ct-rule)]">
          <div
            role="group"
            aria-label="Filtrar por categoria"
            className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0"
          >
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  data-testid={`category-tab-${category}`}
                  aria-pressed={isSelected}
                  onClick={() => onSelectCategory(category)}
                  className={`relative min-h-[38px] px-4 text-xs font-semibold uppercase tracking-wider whitespace-nowrap cursor-pointer rounded-[var(--ct-radius)] transition-[color] duration-150 ${
                    isSelected
                      ? "text-white"
                      : "text-[var(--ct-ink-2)] hover:text-[var(--ct-crimson)] bg-[var(--ct-bg-2)]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId={
                        shouldReduceMotion ? undefined : "active-category-bg"
                      }
                      transition={TAB_SPRING}
                      className="absolute inset-0 bg-[var(--ct-dark-2)] rounded-[var(--ct-radius)] z-0"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              className="flex items-center gap-1"
              role="group"
              aria-label="Filtrar por tamanho"
            >
              <span className="text-xs text-[var(--ct-muted)] mr-1">Tam:</span>
              {ALL_SIZES.map((size) => {
                const selected = activeSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => onSelectSize(selected ? null : size)}
                    className={`min-w-[34px] min-h-[34px] px-2 text-xs font-medium rounded-[var(--ct-radius)] border cursor-pointer transition-[background-color,border-color,color] duration-150 ${
                      selected
                        ? "border-[var(--ct-crimson)] bg-[var(--ct-crimson)] text-white"
                        : "border-[var(--ct-rule)] bg-[var(--ct-surface)] text-[var(--ct-ink-2)] hover:border-[var(--ct-ink)]"
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>

            <div>
              <label htmlFor="ordenar-catalogo" className="sr-only">
                Ordenar peças
              </label>
              <select
                id="ordenar-catalogo"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="min-h-[36px] px-3 rounded-[var(--ct-radius)] border border-[var(--ct-rule-2)] bg-[var(--ct-surface)] text-xs text-[var(--ct-ink)] cursor-pointer"
              >
                <option value="featured">Destaques</option>
                <option value="price-asc">Menor preço</option>
                <option value="price-desc">Maior preço</option>
              </select>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={onClearFilters}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--ct-crimson)] hover:underline cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Limpar</span>
              </button>
            )}
          </div>
        </div>

        {/* 4-Column Product Vitrine (matches reference screenshot 3) */}
        {filteredProducts.length === 0 ? (
          <div
            data-testid="catalog-empty-state"
            className="border border-[var(--ct-rule)] bg-[var(--ct-bg-2)] p-10 text-center space-y-4 rounded-[var(--ct-radius)]"
          >
            <p className="ct-display text-xl font-bold text-[var(--ct-ink)]">
              Nenhuma peça encontrada com esses filtros.
            </p>
            <p className="text-sm text-[var(--ct-muted)]">
              Limpe a busca ou escolha outra categoria para ver a coleção completa.
            </p>
            <button
              type="button"
              onClick={onClearFilters}
              className="inline-flex items-center justify-center min-h-[42px] px-5 bg-[var(--ct-dark-2)] text-white text-xs font-semibold uppercase tracking-wider rounded-[var(--ct-radius)] cursor-pointer"
            >
              Mostrar toda a coleção
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-9">
            {filteredProducts.map((product) => {
              const selectedColorIdx = cardColors[product.id] ?? 0;
              const activeColor =
                product.colors[selectedColorIdx] ?? product.colors[0];
              const isAdded = justAddedId === product.id;

              return (
                <article
                  key={product.id}
                  data-testid={`product-card-${product.id}`}
                  className="ct-product-card flex flex-col justify-between bg-[var(--ct-surface)] border border-[var(--ct-rule)] rounded-[var(--ct-radius)] overflow-hidden"
                >
                  <div>
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() =>
                          onInspectProduct(product, selectedColorIdx)
                        }
                        aria-label={`Ver detalhes de ${product.name}`}
                        className="ct-photo-frame block relative aspect-[3/4] w-full cursor-pointer text-left focus-visible:outline-offset-[-2px]"
                      >
                        <Image
                          src={product.image}
                          alt={product.alt}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px"
                          className="object-cover object-top"
                        />
                      </button>

                      {product.badge && (
                        <span
                          className={`absolute top-3 left-3 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white pointer-events-none ${
                            product.badge === "OFERTA"
                              ? "bg-[var(--ct-crimson)]"
                              : "bg-[var(--ct-dark-2)]"
                          }`}
                        >
                          {product.badge}
                        </span>
                      )}
                    </div>

                    <div className="p-4 space-y-2.5">
                      <div className="space-y-0.5">
                        <p className="text-[11px] text-[var(--ct-muted)]">
                          {product.department} — Ref. {product.sku}
                        </p>
                        <h3 className="text-sm font-semibold text-[var(--ct-ink)] leading-snug">
                          <button
                            type="button"
                            onClick={() =>
                              onInspectProduct(product, selectedColorIdx)
                            }
                            className="text-left hover:text-[var(--ct-crimson)] cursor-pointer transition-[color] duration-150"
                          >
                            {product.name}
                          </button>
                        </h3>
                      </div>

                      <div className="flex items-baseline gap-2 tabular-nums">
                        <span className="text-base font-bold text-[var(--ct-ink)]">
                          {formatBRL(product.price)}
                        </span>
                        {product.originalPrice && (
                          <span className="text-xs text-[var(--ct-muted)] line-through">
                            {formatBRL(product.originalPrice)}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-0.5">
                        <div className="flex items-center gap-1.5">
                          {product.colors.map((color, idx) => {
                            const isColorActive = idx === selectedColorIdx;
                            return (
                              <button
                                key={color.name}
                                type="button"
                                onClick={() =>
                                  setCardColors((prev) => ({
                                    ...prev,
                                    [product.id]: idx,
                                  }))
                                }
                                aria-label={`Selecionar cor ${color.name} para ${product.name}`}
                                aria-pressed={isColorActive}
                                title={color.name}
                                className={`w-5 h-5 rounded-full border cursor-pointer transition-transform duration-150 ${
                                  isColorActive
                                    ? "ring-2 ring-[var(--ct-crimson)] ring-offset-1 border-[var(--ct-ink)]"
                                    : "border-[var(--ct-rule-2)] hover:scale-105"
                                }`}
                                style={{ backgroundColor: color.hex }}
                              />
                            );
                          })}
                        </div>
                        <span className="text-[11px] text-[var(--ct-muted)] truncate">
                          {activeColor.name}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Direct WhatsApp + Quick Bag Buttons */}
                  <div className="px-4 pb-4 pt-1 flex items-center gap-1.5">
                    <button
                      type="button"
                      data-testid={`buy-whatsapp-${product.id}`}
                      onClick={() =>
                        onInspectProduct(product, selectedColorIdx)
                      }
                      className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3 rounded-[var(--ct-radius)] bg-[var(--ct-accent)] hover:bg-[var(--ct-accent-hover)] text-white text-xs font-semibold cursor-pointer active:scale-[0.98] transition-[background-color,transform] duration-150"
                    >
                      <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </button>

                    <button
                      type="button"
                      data-testid={`add-bag-${product.id}`}
                      onClick={() => handleQuickAdd(product, selectedColorIdx)}
                      aria-label={`Adicionar ${product.name} à sacola`}
                      title="Adicionar à sacola (tamanho M padrão ou altere nos detalhes)"
                      className={`inline-flex items-center justify-center gap-1 min-h-[40px] px-2.5 rounded-[var(--ct-radius)] border text-xs font-medium cursor-pointer active:scale-[0.97] transition-[background-color,border-color,color,transform] duration-150 ${
                        isAdded
                          ? "border-[var(--ct-accent)] bg-[var(--ct-accent-soft)] text-[var(--ct-accent)]"
                          : "border-[var(--ct-rule-2)] bg-[var(--ct-bg-2)] hover:bg-[var(--ct-rule)] text-[var(--ct-ink)]"
                      }`}
                    >
                      {isAdded ? (
                        <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      ) : (
                        <Plus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      )}
                      <span>{isAdded ? "OK" : "Sacola"}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* 2-Column Editorial Split Promo Cards (matches reference screenshot 3 bottom) */}
        <div className="pt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {[
            {
              kicker: "Linha Feminina",
              product: promoWomen,
              bullets: [
                "Linho misto italiano respirável",
                "Opção de tamanhos diferentes para blazer e calça",
                "Envio imediato pela atendente no WhatsApp",
              ],
            },
            {
              kicker: "Linha Masculina",
              product: promoMen,
              bullets: [
                "Lã Super 120 com corte italiano slim",
                "Acabamento interno pespontado de alfaiataria",
                "5% de desconto no Pix ou 6x sem juros",
              ],
            },
          ].map(({ kicker, product, bullets }) => (
            <div
              key={product.id}
              className="bg-[var(--ct-bg-2)] border border-[var(--ct-rule)] grid grid-cols-1 sm:grid-cols-[minmax(0,0.46fr)_minmax(0,0.54fr)] overflow-hidden rounded-[var(--ct-radius)]"
            >
              <div className="relative aspect-[4/5] sm:aspect-auto sm:min-h-[280px] bg-[var(--ct-dark)]">
                <Image
                  src={product.image}
                  alt={product.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 280px"
                  className="object-cover object-top"
                />
              </div>

              <div className="p-6 sm:p-8 flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <p className="text-xs font-medium text-[var(--ct-muted)]">
                    {kicker}
                  </p>
                  <h3 className="ct-display text-2xl font-bold text-[var(--ct-ink)] leading-tight">
                    {product.name}
                  </h3>
                  <p className="text-xl font-bold text-[var(--ct-ink)] tabular-nums">
                    {formatBRL(product.price)}
                  </p>
                  <ul className="space-y-1.5 pt-1 text-xs text-[var(--ct-ink-2)]">
                    {bullets.map((line) => (
                      <li key={line} className="flex items-start gap-2">
                        <span
                          className="w-1.5 h-1.5 bg-[var(--ct-crimson)] mt-1.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => onInspectProduct(product, 0)}
                    className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 bg-[var(--ct-dark-2)] hover:bg-[var(--ct-crimson)] text-white text-xs font-semibold uppercase tracking-wider rounded-[var(--ct-radius)] cursor-pointer transition-[background-color] duration-150"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Pedir no WhatsApp</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="sr-only" aria-live="polite">
          {justAddedId ? "Peça adicionada à sacola de pedido." : ""}
        </div>
      </div>
    </section>
  );
}
