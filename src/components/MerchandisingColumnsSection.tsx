"use client";

import Image from "next/image";
import { Eye, MessageCircle, ShoppingBag } from "lucide-react";
import type { CatalogProduct } from "@/data/catalog";
import { formatBRL } from "@/lib/whatsapp";

export interface MerchandisingColumnsSectionProps {
  products: CatalogProduct[];
  onInspectProduct: (product: CatalogProduct, colorIndex?: number) => void;
  onQuickAddBag: (product: CatalogProduct, colorIndex: number) => void;
}

export function MerchandisingColumnsSection({
  products,
  onInspectProduct,
  onQuickAddBag,
}: MerchandisingColumnsSectionProps) {
  const columns = [
    {
      title: "Novidades",
      items: products.filter((p) => p.isNew).slice(0, 3),
    },
    {
      title: "Em Oferta",
      items: products.filter((p) => p.onSale).slice(0, 3),
    },
    {
      title: "Mais Pedidos",
      items: products.filter((p) => p.topRated).slice(0, 3),
    },
  ];

  return (
    <section id="vitrines">
      {/* Dark Editorial Concierge Band (matches reference screenshot 4 top banner) */}
      <div className="relative bg-[var(--ct-dark)] text-white py-14 sm:py-16 overflow-hidden">
        <div className="max-w-[1000px] mx-auto px-5 sm:px-8 text-center space-y-4 relative z-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--ct-crimson)]">
            Atendimento Consultivo no WhatsApp
          </p>
          <h2 className="ct-display text-2xl sm:text-3xl font-bold text-white">
            “Você escolhe no catálogo e nossa equipe envia medidas reais, fotos
            no corpo e finaliza sua entrega em minutos.”
          </h2>
          <p className="text-sm text-white/70">
            Sem cadastro longo, sem carrinho abandonado — atendimento humano
            direto pelo WhatsApp da loja.
          </p>
        </div>
      </div>

      {/* 3-Column Merchandising Lists (matches reference screenshot 4 bottom) */}
      <div className="bg-[var(--ct-surface)] py-14 sm:py-20 border-b border-[var(--ct-rule)]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {columns.map((col) => (
              <div key={col.title} className="space-y-6">
                <div className="space-y-2">
                  <h3 className="ct-display text-base font-bold uppercase tracking-wider text-[var(--ct-ink)]">
                    {col.title}
                  </h3>
                  <div className="flex items-center gap-1" aria-hidden="true">
                    <span className="w-5 h-[3px] bg-[var(--ct-crimson)]" />
                    <span className="w-5 h-[3px] bg-[var(--ct-rule-2)]" />
                  </div>
                </div>

                <ul className="space-y-5">
                  {col.items.map((item) => (
                    <li
                      key={`${col.title}-${item.id}`}
                      className="flex items-center gap-4 pb-5 border-b border-[var(--ct-rule)] last:border-b-0 last:pb-0"
                    >
                      <button
                        type="button"
                        onClick={() => onInspectProduct(item, 0)}
                        aria-label={`Ver detalhes de ${item.name}`}
                        className="relative w-20 h-24 bg-[var(--ct-bg-2)] border border-[var(--ct-rule)] overflow-hidden shrink-0 cursor-pointer"
                      >
                        <Image
                          src={item.image}
                          alt={item.alt}
                          fill
                          sizes="80px"
                          className="object-cover object-top"
                        />
                      </button>

                      <div className="min-w-0 flex-1 space-y-2">
                        <div>
                          <button
                            type="button"
                            onClick={() => onInspectProduct(item, 0)}
                            className="text-sm font-medium text-[var(--ct-ink)] hover:text-[var(--ct-crimson)] text-left line-clamp-1 cursor-pointer transition-[color] duration-150"
                          >
                            {item.name}
                          </button>
                          <div className="flex items-baseline gap-2 tabular-nums mt-0.5">
                            <span className="text-sm font-bold text-[var(--ct-ink)]">
                              {formatBRL(item.price)}
                            </span>
                            {item.originalPrice && (
                              <span className="text-xs text-[var(--ct-muted)] line-through">
                                {formatBRL(item.originalPrice)}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => onInspectProduct(item, 0)}
                            aria-label={`Comprar ${item.name} no WhatsApp`}
                            title="Comprar no WhatsApp"
                            className="inline-flex items-center justify-center w-8 h-8 border border-[var(--ct-accent)] bg-[var(--ct-accent-soft)] text-[var(--ct-accent)] hover:bg-[var(--ct-accent)] hover:text-white rounded-[var(--ct-radius)] cursor-pointer transition-[background-color,color] duration-150"
                          >
                            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>

                          <button
                            type="button"
                            onClick={() => onQuickAddBag(item, 0)}
                            aria-label={`Adicionar ${item.name} à sacola`}
                            title="Adicionar à sacola"
                            className="inline-flex items-center justify-center w-8 h-8 border border-[var(--ct-rule-2)] bg-[var(--ct-surface)] text-[var(--ct-ink-2)] hover:border-[var(--ct-ink)] hover:text-[var(--ct-ink)] rounded-[var(--ct-radius)] cursor-pointer transition-[border-color,color] duration-150"
                          >
                            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>

                          <button
                            type="button"
                            onClick={() => onInspectProduct(item, 0)}
                            aria-label={`Visualização rápida de ${item.name}`}
                            title="Ver detalhes"
                            className="inline-flex items-center justify-center w-8 h-8 border border-[var(--ct-rule-2)] bg-[var(--ct-surface)] text-[var(--ct-ink-2)] hover:border-[var(--ct-ink)] hover:text-[var(--ct-ink)] rounded-[var(--ct-radius)] cursor-pointer transition-[border-color,color] duration-150"
                          >
                            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
