"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { MessageCircle, Minus, Plus, Trash2, X } from "lucide-react";
import type { CatalogProduct, SizeOption } from "@/data/catalog";
import {
  buildBagMessage,
  createWhatsAppUrl,
  formatBRL,
  type BagOrderPayload,
} from "@/lib/whatsapp";
import { OVERLAY_TRANSITION } from "@/lib/motion";

export interface BagLineItem {
  key: string;
  product: CatalogProduct;
  colorIndex: number;
  size: SizeOption;
  quantity: number;
}

export interface BagDrawerProps {
  isOpen: boolean;
  items: BagLineItem[];
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearBag: () => void;
}

export function BagDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearBag,
}: BagDrawerProps) {
  const shouldReduceMotion = useReducedMotion();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const [customerName, setCustomerName] = useState("");
  const [deliveryMethod, setDeliveryMethod] = useState<
    BagOrderPayload["deliveryMethod"]
  >("Entrega (Motoboy / Correios)");
  const [paymentPreference, setPaymentPreference] = useState<
    BagOrderPayload["paymentPreference"]
  >("Pix (5% de desconto)");
  const [customerNote, setCustomerNote] = useState("");

  useEffect(() => {
    if (!isOpen) return;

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
  }, [isOpen, onClose]);

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const bagMessage =
    items.length > 0
      ? buildBagMessage({
          items: items.map((item) => ({
            sku: item.product.sku,
            productName: item.product.name,
            colorName:
              (item.product.colors[item.colorIndex] ?? item.product.colors[0])
                .name,
            size: item.size,
            quantity: item.quantity,
            unitPrice: item.product.price,
          })),
          customerName,
          deliveryMethod,
          paymentPreference,
          customerNote,
        })
      : "";

  const whatsappUrl = bagMessage ? createWhatsAppUrl(bagMessage) : "#";

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="bag-drawer-title"
        >
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={OVERLAY_TRANSITION}
            onClick={onClose}
            className="fixed inset-0 bg-[var(--ct-ink)]/50 backdrop-blur-[2px]"
            aria-hidden="true"
          />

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
            className="relative z-10 w-full max-w-[520px] h-full bg-[var(--ct-surface)] border-l border-[var(--ct-rule)] overflow-y-auto flex flex-col justify-between"
          >
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-[var(--ct-rule)]">
                <div>
                  <h2
                    id="bag-drawer-title"
                    className="ct-display text-2xl text-[var(--ct-ink)]"
                  >
                    Sua sacola de pedido
                  </h2>
                  <p className="text-xs text-[var(--ct-muted)]">
                    Envie tudo organizado de uma só vez para a atendente
                  </p>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Fechar sacola"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-[var(--ct-radius)] border border-[var(--ct-rule-2)] bg-[var(--ct-bg)] hover:bg-[var(--ct-bg-2)] text-[var(--ct-ink)] cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {items.length === 0 ? (
                <div className="py-14 text-center space-y-4">
                  <p className="ct-display text-2xl text-[var(--ct-ink)]">
                    Sua sacola está vazia.
                  </p>
                  <p className="text-sm text-[var(--ct-muted)] max-w-[34ch] mx-auto">
                    Adicione as peças que você gostou para montar um pedido
                    único e enviar direto para o WhatsApp da loja.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-[var(--ct-radius)] bg-[var(--ct-ink)] text-white text-sm font-medium cursor-pointer"
                  >
                    Voltar para a coleção
                  </button>
                </div>
              ) : (
                <>
                  {/* Items List */}
                  <ul className="divide-y divide-[var(--ct-rule)] border-b border-[var(--ct-rule)]">
                    {items.map((item) => {
                      const color =
                        item.product.colors[item.colorIndex] ??
                        item.product.colors[0];

                      return (
                        <li
                          key={item.key}
                          className="py-4 flex items-start gap-4"
                        >
                          <div className="relative w-16 aspect-[3/4] rounded-[var(--ct-radius)] overflow-hidden bg-[var(--ct-bg-2)] border border-[var(--ct-rule)] shrink-0">
                            <Image
                              src={item.product.image}
                              alt={item.product.alt}
                              fill
                              sizes="64px"
                              className="object-cover object-top"
                            />
                          </div>

                          <div className="flex-1 min-w-0 space-y-1">
                            <div className="flex items-start justify-between gap-2">
                              <p className="text-sm font-medium text-[var(--ct-ink)] truncate">
                                {item.product.name}
                              </p>
                              <button
                                type="button"
                                onClick={() => onRemoveItem(item.key)}
                                aria-label={`Remover ${item.product.name}`}
                                className="text-[var(--ct-muted)] hover:text-[var(--ct-danger)] p-1 cursor-pointer transition-[color] duration-150"
                              >
                                <Trash2 className="h-4 w-4" aria-hidden="true" />
                              </button>
                            </div>

                            <p className="text-xs text-[var(--ct-muted)]">
                              Ref. {item.product.sku} • Cor: {color.name} • Tam:{" "}
                              {item.size}
                            </p>

                            <div className="flex items-center justify-between pt-2">
                              <div className="inline-flex items-center border border-[var(--ct-rule-2)] rounded-[var(--ct-radius)] bg-[var(--ct-bg)]">
                                <button
                                  type="button"
                                  onClick={() =>
                                    onUpdateQuantity(item.key, -1)
                                  }
                                  aria-label={`Diminuir quantidade de ${item.product.name} (${item.size})`}
                                  className="w-8 h-8 inline-flex items-center justify-center cursor-pointer"
                                >
                                  <Minus
                                    className="h-3 w-3"
                                    aria-hidden="true"
                                  />
                                </button>
                                <span className="w-8 text-center text-xs font-medium tabular-nums">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => onUpdateQuantity(item.key, 1)}
                                  aria-label={`Aumentar quantidade de ${item.product.name} (${item.size})`}
                                  className="w-8 h-8 inline-flex items-center justify-center cursor-pointer"
                                >
                                  <Plus
                                    className="h-3 w-3"
                                    aria-hidden="true"
                                  />
                                </button>
                              </div>

                              <span className="text-sm font-semibold text-[var(--ct-ink)] tabular-nums">
                                {formatBRL(item.product.price * item.quantity)}
                              </span>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>

                  {/* Order Metadata for Attendant */}
                  <div className="space-y-4">
                    <div>
                      <label
                        htmlFor="bag-customer-name"
                        className="block text-xs font-medium text-[var(--ct-ink)] mb-1"
                      >
                        Seu nome
                      </label>
                      <input
                        id="bag-customer-name"
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Como a atendente pode te chamar?"
                        className="w-full min-h-[42px] px-3 rounded-[var(--ct-radius)] border border-[var(--ct-rule-2)] bg-[var(--ct-bg)] text-sm text-[var(--ct-ink)]"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label
                          htmlFor="bag-delivery"
                          className="block text-xs font-medium text-[var(--ct-ink)] mb-1"
                        >
                          Recebimento
                        </label>
                        <select
                          id="bag-delivery"
                          value={deliveryMethod}
                          onChange={(e) =>
                            setDeliveryMethod(
                              e.target.value as BagOrderPayload["deliveryMethod"]
                            )
                          }
                          className="w-full min-h-[42px] px-3 rounded-[var(--ct-radius)] border border-[var(--ct-rule-2)] bg-[var(--ct-bg)] text-xs text-[var(--ct-ink)]"
                        >
                          <option value="Entrega (Motoboy / Correios)">
                            Entrega (Motoboy / Correios)
                          </option>
                          <option value="Retirar na loja">
                            Retirar na loja
                          </option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="bag-payment"
                          className="block text-xs font-medium text-[var(--ct-ink)] mb-1"
                        >
                          Pagamento preferido
                        </label>
                        <select
                          id="bag-payment"
                          value={paymentPreference}
                          onChange={(e) =>
                            setPaymentPreference(
                              e.target
                                .value as BagOrderPayload["paymentPreference"]
                            )
                          }
                          className="w-full min-h-[42px] px-3 rounded-[var(--ct-radius)] border border-[var(--ct-rule-2)] bg-[var(--ct-bg)] text-xs text-[var(--ct-ink)]"
                        >
                          <option value="Pix (5% de desconto)">
                            Pix (5% de desconto)
                          </option>
                          <option value="Cartão de crédito">
                            Cartão de crédito
                          </option>
                          <option value="Combinar com a atendente">
                            Combinar com a atendente
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="bag-note"
                        className="block text-xs font-medium text-[var(--ct-ink)] mb-1"
                      >
                        Alguma observação? (opcional)
                      </label>
                      <input
                        id="bag-note"
                        type="text"
                        value={customerNote}
                        onChange={(e) => setCustomerNote(e.target.value)}
                        placeholder="Ex.: CEP para cálculo de frete ou dúvida de medida"
                        className="w-full min-h-[42px] px-3 rounded-[var(--ct-radius)] border border-[var(--ct-rule-2)] bg-[var(--ct-bg)] text-sm text-[var(--ct-ink)]"
                      />
                    </div>
                  </div>
                </>
              )}
            </div>

            {items.length > 0 && (
              <div className="sticky bottom-0 border-t border-[var(--ct-rule)] bg-[var(--ct-surface)] p-5 sm:px-8 space-y-3">
                <div className="space-y-1 text-sm tabular-nums">
                  <div className="flex items-center justify-between">
                    <span className="text-[var(--ct-muted)]">Subtotal</span>
                    <span className="font-semibold text-[var(--ct-ink)]">
                      {formatBRL(subtotal)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-[var(--ct-accent)]">
                    <span>No Pix (5% off)</span>
                    <span className="font-semibold">
                      {formatBRL(subtotal * 0.95)}
                    </span>
                  </div>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="bag-send-whatsapp"
                  className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-[var(--ct-radius)] bg-[var(--ct-accent)] hover:bg-[var(--ct-accent-hover)] text-white text-sm font-medium active:scale-[0.98] transition-[background-color,transform] duration-150"
                >
                  <MessageCircle
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Enviar pedido completo no WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={onClearBag}
                  className="w-full text-xs text-[var(--ct-muted)] hover:text-[var(--ct-ink)] py-1 cursor-pointer"
                >
                  Limpar sacola
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
