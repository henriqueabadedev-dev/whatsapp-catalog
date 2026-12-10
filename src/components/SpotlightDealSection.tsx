"use client";

import Image from "next/image";
import { Eye, MessageCircle, ShoppingBag } from "lucide-react";
import type { CatalogProduct } from "@/data/catalog";
import { formatBRL } from "@/lib/whatsapp";

export interface SpotlightDealSectionProps {
  product: CatalogProduct;
  onInspectProduct: (product: CatalogProduct, colorIndex?: number) => void;
  onQuickAddBag: (product: CatalogProduct, colorIndex: number) => void;
}

export function SpotlightDealSection({
  product,
  onInspectProduct,
  onQuickAddBag,
}: SpotlightDealSectionProps) {
  return (
    <section
      id="destaque"
      className="bg-[var(--ct-bg-2)] py-12 sm:py-16 border-b border-[var(--ct-rule)] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Lookbook Visual with subtle geometric studio frame (reference screenshot 2) */}
          <div className="lg:col-span-6 relative flex justify-center">
            <div className="relative w-full max-w-[420px] aspect-[3/4] bg-[var(--ct-surface)] border border-[var(--ct-rule)] overflow-hidden">
              <Image
                src={product.image}
                alt={product.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 420px"
                className="object-cover object-top"
              />
            </div>
          </div>

          {/* Right High-Contrast Charcoal Feature Card + Condition Strip */}
          <div className="lg:col-span-6 space-y-5">
            <div className="bg-[var(--ct-dark-3)] text-white p-7 sm:p-10 space-y-5 rounded-[var(--ct-radius)]">
              <div className="space-y-1.5">
                <p className="text-xs font-medium text-white/70">
                  Destaque da Semana — Ref. {product.sku}
                </p>
                <h2 className="ct-display text-2xl sm:text-3xl font-bold uppercase tracking-wide text-white">
                  {product.name}
                </h2>
              </div>

              <div className="flex items-baseline gap-3 tabular-nums">
                <span className="text-2xl sm:text-3xl font-bold text-white">
                  {formatBRL(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-sm text-white/50 line-through">
                    {formatBRL(product.originalPrice)}
                  </span>
                )}
              </div>

              <p className="ct-body text-sm leading-relaxed text-white/75 max-w-[50ch]">
                {product.description}
              </p>

              {/* Action Row (WhatsApp + Quick Bag + Quick View) */}
              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => onInspectProduct(product, 0)}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 bg-[var(--ct-accent)] hover:bg-[var(--ct-accent-hover)] text-white text-xs font-semibold uppercase tracking-wider rounded-[var(--ct-radius)] cursor-pointer active:scale-[0.98] transition-[background-color,transform] duration-150"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Comprar no WhatsApp</span>
                </button>

                <button
                  type="button"
                  onClick={() => onQuickAddBag(product, 0)}
                  aria-label={`Adicionar ${product.name} à sacola`}
                  title="Adicionar à sacola"
                  className="inline-flex items-center justify-center w-11 h-11 border border-white/35 hover:border-white hover:bg-white hover:text-[var(--ct-dark)] text-white rounded-[var(--ct-radius)] cursor-pointer transition-[background-color,color,border-color] duration-150"
                >
                  <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onInspectProduct(product, 0)}
                  aria-label={`Ver detalhes de ${product.name}`}
                  title="Ver detalhes e medidas"
                  className="inline-flex items-center justify-center w-11 h-11 border border-white/35 hover:border-white hover:bg-white hover:text-[var(--ct-dark)] text-white rounded-[var(--ct-radius)] cursor-pointer transition-[background-color,color,border-color] duration-150"
                >
                  <Eye className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* White Metric / Condition Bar below dark card (modernized version of countdown box) */}
            <div className="bg-[var(--ct-surface)] border border-[var(--ct-rule)] grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[var(--ct-rule)] text-center py-4 px-2 rounded-[var(--ct-radius)]">
              <div className="px-3 py-1">
                <p className="text-base font-bold text-[var(--ct-ink)] tabular-nums">
                  5% OFF
                </p>
                <p className="text-[11px] uppercase tracking-wider text-[var(--ct-muted)]">
                  No Pix
                </p>
              </div>
              <div className="px-3 py-1">
                <p className="text-base font-bold text-[var(--ct-ink)] tabular-nums">
                  {product.installments}X
                </p>
                <p className="text-[11px] uppercase tracking-wider text-[var(--ct-muted)]">
                  Sem juros
                </p>
              </div>
              <div className="px-3 py-1">
                <p className="text-base font-bold text-[var(--ct-ink)]">
                  P ao GG
                </p>
                <p className="text-[11px] uppercase tracking-wider text-[var(--ct-muted)]">
                  Grade ativa
                </p>
              </div>
              <div className="px-3 py-1">
                <p className="text-base font-bold text-[var(--ct-crimson)]">
                  HOJE
                </p>
                <p className="text-[11px] uppercase tracking-wider text-[var(--ct-muted)]">
                  Envio Rápido
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
