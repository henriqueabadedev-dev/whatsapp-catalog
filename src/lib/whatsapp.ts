import { STORE_CONFIG } from "@/data/catalog";

export interface SingleOrderPayload {
  sku: string;
  productName: string;
  colorName: string;
  size: string;
  quantity: number;
  unitPrice: number;
  customerNote?: string;
}

export interface BagOrderItem {
  sku: string;
  productName: string;
  colorName: string;
  size: string;
  quantity: number;
  unitPrice: number;
}

export interface BagOrderPayload {
  items: BagOrderItem[];
  customerName: string;
  deliveryMethod: "Entrega (Motoboy / Correios)" | "Retirar na loja";
  paymentPreference:
    | "Pix (5% de desconto)"
    | "Cartão de crédito"
    | "Combinar com a atendente";
  customerNote?: string;
}

export function formatBRL(value: number): string {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export function buildSingleItemMessage(payload: SingleOrderPayload): string {
  const total = payload.unitPrice * payload.quantity;
  const lines = [
    "Olá! Vim pelo catálogo online e quero comprar este item:",
    "",
    `• *Peça:* ${payload.productName} (Ref. ${payload.sku})`,
    `• *Cor:* ${payload.colorName}`,
    `• *Tamanho:* ${payload.size}`,
    `• *Quantidade:* ${payload.quantity}`,
    `• *Valor:* ${formatBRL(total)} (${payload.quantity}x ${formatBRL(payload.unitPrice)})`,
  ];

  if (payload.customerNote?.trim()) {
    lines.push(`• *Observação:* ${payload.customerNote.trim()}`);
  }

  lines.push("", "Poderia confirmar a disponibilidade e as opções de entrega?");
  return lines.join("\n");
}

export function buildBagMessage(payload: BagOrderPayload): string {
  const subtotal = payload.items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );
  const pixTotal = subtotal * 0.95;

  const lines = [
    "Olá! Montei meu pedido pelo catálogo online:",
    "",
    `*Cliente:* ${payload.customerName.trim() || "Não informado"}`,
    `*Recebimento:* ${payload.deliveryMethod}`,
    `*Pagamento:* ${payload.paymentPreference}`,
    "",
    "*Itens selecionados:*",
  ];

  payload.items.forEach((item, index) => {
    lines.push(
      `${index + 1}. *${item.productName}* (Ref. ${item.sku}) — Cor: ${item.colorName} | Tam: ${item.size} | Qtd: ${item.quantity} | ${formatBRL(item.unitPrice * item.quantity)} (${item.quantity}x ${formatBRL(item.unitPrice)})`
    );
  });

  lines.push(
    "",
    `*Subtotal:* ${formatBRL(subtotal)}`,
    `*Com Pix (5% off):* ${formatBRL(pixTotal)}`
  );

  if (payload.customerNote?.trim()) {
    lines.push(`*Observação:* ${payload.customerNote.trim()}`);
  }

  lines.push("", "Aguardo a confirmação com a atendente!");
  return lines.join("\n");
}

export function createWhatsAppUrl(message: string): string {
  return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
