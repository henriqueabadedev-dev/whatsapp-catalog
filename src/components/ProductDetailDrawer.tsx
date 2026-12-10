"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, MessageCircle, Minus, Plus, ShoppingBag, X } from "lucide-react";
import type { CatalogProduct, SizeOption } from "@/data/catalog";
import {
  buildSingleItemMessage,
  createWhatsAppUrl,
  formatBRL,
} from "@/lib/whatsapp";
import { OVERLAY_TRANSITION } from "@/lib/motion";

export interface ProductDetailDrawerProps {
  product: CatalogProduct | null;
  initialColorIndex: number;
  onClose: () => void;
  onAddToBag: (payload: {
    product: CatalogProduct;
    colorIndex: number;
    size: SizeOption;
    quantity: number;
  }) => void;
  onOpenBag: () => void;
}

export function ProductDetailDrawer({
  product,
  initialColorIndex,
  onClose,
  onAddToBag,
  onOpenBag,
}: ProductDetailDrawerProps) {
  const shouldReduceMotion = useReducedMotion();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const [colorIndex, setColorIndex] = useState(initialColorIndex);
  const [size, setSize] = useState<SizeOption>(
    product?.sizes.includes("M") ? "M" : product?.sizes[0] ?? "P"
  );
  const [quantity, setQuantity] = useState(1);
  const [customerNote, setCustomerNote] = useState("");
  const [showPreview, setShowPreview] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (!product) return;

    const previousFocus = document.activeElement as HTMLElement | null;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus?.();
    };
  }, [product, onClose]);

  const activeColor = product
    ? product.colors[colorIndex] ?? product.colors[0]
    : null;

  const whatsappMessage =
    product && activeColor
      ? buildSingleItemMessage({
          sku: product.sku,
          productName: product.name,
          colorName: activeColor.name,
          size,
          quantity,
          unitPrice: product.price,
          customerNote,
        })
      : "";

  const whatsappUrl = whatsappMessage ? createWhatsAppUrl(whatsappMessage) : "#";

  const handleAdd = () => {
    if (!product) return;
    onAddToBag({
      product,
      colorIndex,
      size,
      quantity,
    });
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1800);
  };

  return (
    <AnimatePresence>
      {product && activeColor && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-product-title"
        >
          {/* Paired backdrop */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={OVERLAY_TRANSITION}
            onClick={onClose}
            className="fixed inset-0 bg-[var(--ct-ink)]/50 backdrop-blur-[2px]"
            aria-hidden="true"
          />

          {/* Paired drawer panel */}
          <motion.div
            initial={
              shouldReduceMotion ? false : { transform: "translateX(100%)" }
            }
            animate={{ transform: "translateX(0%)" }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { transform: "translateX(100%)" }
            }
            transition={OVERLAY_TRANSITION}
            className="relative z-10 w-full max-w-[540px] h-full bg-[var(--ct-surface)] border-l border-[var(--ct-rule)] overflow-y-auto flex flex-col justify-between"
          >
            <div className="p-6 sm:p-8 space-y-6">
              {/* Top Bar */}
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-[var(--ct-rule)]">
                <span className="text-xs font-medium text-[var(--ct-muted)] tabular-nums">
                  {product.category} — Ref. {product.sku}
                </span>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Fechar detalhes do produto"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-[var(--ct-radius)] border border-[var(--ct-rule-2)] bg-[var(--ct-bg)] hover:bg-[var(--ct-bg-2)] text-[var(--ct-ink)] cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Photo + Core Summary */}
              <div className="grid grid-cols-[120px_minmax(0,1fr)] sm:grid-cols-[140px_minmax(0,1fr)] gap-5 items-start">
                <div className="relative aspect-[3/4] w-full rounded-[var(--ct-radius)] overflow-hidden bg-[var(--ct-bg-2)] border border-[var(--ct-rule)]">
                  <Image
                    src={product.image}
                    alt={product.alt}
                    fill
                    sizes="140px"
                    className="object-cover object-top"
                  />
                </div>

                <div className="space-y-2 min-w-0">
                  <h2
                    id="drawer-product-title"
                    className="ct-display text-2xl sm:text-[1.75rem] leading-tight text-[var(--ct-ink)]"
                  >
                    {product.name}
                  </h2>
                  <div className="tabular-nums">
                    <p className="text-xl font-semibold text-[var(--ct-ink)]">
                      {formatBRL(product.price)}
                    </p>
                    <p className="text-xs text-[var(--ct-muted)]">
                      ou {product.installments}x de{" "}
                      {formatBRL(product.price / product.installments)} sem juros
                      • {formatBRL(product.price * 0.95)} no Pix
                    </p>
                  </div>
                  <p className="text-xs text-[var(--ct-accent)] font-medium pt-1">
                    {product.fabric}
                  </p>
                </div>
              </div>

              <p className="ct-body text-sm leading-[1.68] text-[var(--ct-ink-2)]">
                {product.description}{" "}
                <span className="text-[var(--ct-muted)]">
                  ({product.fitNote}.)
                </span>
              </p>

              {/* Color Selection */}
              <div className="space-y-2">
                <p className="text-sm font-medium text-[var(--ct-ink)]">
                  Cor:{" "}
                  <span className="font-normal text-[var(--ct-ink-2)]">
                    {activeColor.name}
                  </span>
                </p>
                <div className="flex items-center gap-2.5 flex-wrap">
                  {product.colors.map((color, idx) => {
                    const active = idx === colorIndex;
                    return (
                      <button
                        key={color.name}
                        type="button"
                        onClick={() => setColorIndex(idx)}
                        aria-pressed={active}
                        className={`inline-flex items-center gap-2 min-h-[40px] px-3 rounded-[var(--ct-radius)] border text-xs font-medium cursor-pointer transition-[border-color,background-color] duration-150 ${
                          active
                            ? "border-[var(--ct-accent)] bg-[var(--ct-accent-soft)] text-[var(--ct-ink)]"
                            : "border-[var(--ct-rule)] bg-[var(--ct-bg)] text-[var(--ct-ink-2)] hover:border-[var(--ct-rule-2)]"
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
                          style={{ backgroundColor: color.hex }}
                          aria-hidden="true"
                        />
                        <span>{color.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Size Selection */}
              <div className="space-y-2">
                <p className="text-sm font-medium text-[var(--ct-ink)]">
                  Tamanho:{" "}
                  <span className="font-normal text-[var(--ct-ink-2)]">
                    {size}
                  </span>
                </p>
                <div className="flex items-center gap-2 flex-wrap">
                  {product.sizes.map((option) => {
                    const active = size === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        data-testid={`drawer-size-${option}`}
                        onClick={() => setSize(option)}
                        aria-pressed={active}
                        className={`min-w-[46px] min-h-[42px] px-3 rounded-[var(--ct-radius)] border text-sm font-medium cursor-pointer transition-[border-color,background-color,color] duration-150 ${
                          active
                            ? "border-[var(--ct-ink)] bg-[var(--ct-ink)] text-white"
                            : "border-[var(--ct-rule-2)] bg-[var(--ct-surface)] text-[var(--ct-ink)] hover:bg-[var(--ct-bg)]"
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity + Optional Note */}
              <div className="grid grid-cols-1 sm:grid-cols-[140px_minmax(0,1fr)] gap-4 items-end">
                <div className="space-y-1.5">
                  <span className="block text-sm font-medium text-[var(--ct-ink)]">
                    Quantidade
                  </span>
                  <div className="inline-flex items-center border border-[var(--ct-rule-2)] rounded-[var(--ct-radius)] bg-[var(--ct-bg)]">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Diminuir quantidade"
                      className="w-10 h-10 inline-flex items-center justify-center text-[var(--ct-ink)] cursor-pointer hover:bg-[var(--ct-bg-2)]"
                    >
                      <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <span
                      data-testid="drawer-quantity"
                      className="w-10 text-center text-sm font-medium tabular-nums"
                    >
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      aria-label="Aumentar quantidade"
                      className="w-10 h-10 inline-flex items-center justify-center text-[var(--ct-ink)] cursor-pointer hover:bg-[var(--ct-bg-2)]"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="drawer-obs"
                    className="block text-sm font-medium text-[var(--ct-ink)] mb-1.5"
                  >
                    Observação para a atendente (opcional)
                  </label>
                  <input
                    id="drawer-obs"
                    type="text"
                    value={customerNote}
                    onChange={(e) => setCustomerNote(e.target.value)}
                    placeholder="Ex.: Entrega rápida, embrulho para presente"
                    className="w-full min-h-[40px] px-3 rounded-[var(--ct-radius)] border border-[var(--ct-rule-2)] bg-[var(--ct-bg)] text-sm text-[var(--ct-ink)] placeholder:text-[var(--ct-muted)]/75"
                  />
                </div>
              </div>

              {/* Live Message Preview Toggle */}
              <div className="border-t border-[var(--ct-rule)] pt-4 space-y-2">
                <button
                  type="button"
                  onClick={() => setShowPreview((p) => !p)}
                  aria-expanded={showPreview}
                  className="text-xs font-medium text-[var(--ct-accent)] underline underline-offset-4 cursor-pointer"
                >
                  {showPreview
                    ? "Ocultar prévia da mensagem do WhatsApp"
                    : "Ver prévia exata da mensagem para a atendente"}
                </button>

                {showPreview && (
                  <pre
                    data-testid="whatsapp-message-preview"
                    className="whitespace-pre-wrap font-sans text-xs leading-relaxed bg-[var(--ct-bg)] border border-[var(--ct-rule)] p-3.5 rounded-[var(--ct-radius)] text-[var(--ct-ink-2)]"
                  >
                    {whatsappMessage}
                  </pre>
                )}
              </div>
            </div>

            {/* Sticky Bottom Action Bar */}
            <div className="sticky bottom-0 border-t border-[var(--ct-rule)] bg-[var(--ct-surface)] p-5 sm:px-8 space-y-2.5">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[var(--ct-muted)]">Total deste item</span>
                <span className="font-semibold text-[var(--ct-ink)] tabular-nums">
                  {formatBRL(product.price * quantity)}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="drawer-send-whatsapp"
                  className="flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-[var(--ct-radius)] bg-[var(--ct-accent)] hover:bg-[var(--ct-accent-hover)] text-white text-sm font-medium active:scale-[0.98] transition-[background-color,transform] duration-150"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Enviar pedido no WhatsApp</span>
                </a>

                <button
                  type="button"
                  data-testid="drawer-add-to-bag"
                  onClick={handleAdd}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 rounded-[var(--ct-radius)] border border-[var(--ct-ink)] bg-[var(--ct-surface)] hover:bg-[var(--ct-bg-2)] text-[var(--ct-ink)] text-sm font-medium cursor-pointer active:scale-[0.98] transition-[background-color,transform] duration-150"
                >
                  {addedFeedback ? (
                    <>
                      <Check
                        className="h-4 w-4 text-[var(--ct-accent)]"
                        aria-hidden="true"
                      />
                      <span>Adicionado</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                      <span>Pôr na sacola</span>
                    </>
                  )}
                </button>
              </div>

              <div aria-live="polite" className="min-h-[20px]">
                {addedFeedback && (
                  <p className="text-xs text-[var(--ct-accent)] flex items-center justify-between gap-2">
                    <span>Item adicionado à sua sacola.</span>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenBag();
                      }}
                      className="font-semibold underline underline-offset-2 cursor-pointer"
                    >
                      Ver sacola
                    </button>
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
