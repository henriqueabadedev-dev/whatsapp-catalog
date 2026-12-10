import Image from "next/image";
import { Camera, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { PRODUCTS, STORE_CONFIG } from "@/data/catalog";
import { createWhatsAppUrl } from "@/lib/whatsapp";

export function HowItWorksAndFooter() {
  const conciergeUrl = createWhatsAppUrl(
    "Olá! Vim pelo catálogo online e gostaria de atendimento personalizado."
  );

  const lookbookPhotos = PRODUCTS.slice(0, 6);

  return (
    <footer
      id="atendimento"
      className="bg-[var(--ct-dark-3)] text-white/80"
    >
      {/* 4-Column Dark Footer (matches reference screenshot 5) */}
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand Emblem + Contact Us */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <BrandLogo variant="on-dark" className="h-9 w-9 shrink-0" />
              <h2 className="ct-display text-sm font-bold uppercase tracking-wider text-white">
                Contato
              </h2>
            </div>
            <ul className="space-y-3 text-xs leading-relaxed">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="h-4 w-4 text-[var(--ct-crimson)] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{STORE_CONFIG.city}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail
                  className="h-4 w-4 text-[var(--ct-crimson)] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{STORE_CONFIG.email}</span>
              </li>
              <li className="flex items-start gap-2.5 tabular-nums">
                <Phone
                  className="h-4 w-4 text-[var(--ct-crimson)] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>WhatsApp: {STORE_CONFIG.whatsappDisplay}</span>
              </li>
            </ul>
          </div>

          {/* Column 2: Information */}
          <div className="space-y-4">
            <h2 className="ct-display text-sm font-bold uppercase tracking-wider text-white">
              Informações
            </h2>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a
                  href="#catalogo"
                  className="hover:text-white transition-[color] duration-150"
                >
                  Catálogo completo
                </a>
              </li>
              <li>
                <a
                  href="#destaque"
                  className="hover:text-white transition-[color] duration-150"
                >
                  Destaque da semana
                </a>
              </li>
              <li>
                <a
                  href="#vitrines"
                  className="hover:text-white transition-[color] duration-150"
                >
                  Ofertas & mais pedidos
                </a>
              </li>
              <li>
                <a
                  href={conciergeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-[color] duration-150"
                >
                  Política de trocas (7 dias)
                </a>
              </li>
              <li>
                <a
                  href={conciergeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-[color] duration-150"
                >
                  Horário: {STORE_CONFIG.hours}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: 3x2 Lookbook Instagram Grid (matches screenshot 5) */}
          <div className="space-y-4">
            <h2 className="ct-display text-sm font-bold uppercase tracking-wider text-white">
              Instagram Lookbook
            </h2>
            <div className="grid grid-cols-3 gap-2">
              {lookbookPhotos.map((item) => (
                <a
                  key={item.id}
                  href="#catalogo"
                  aria-label={`Ver ${item.name} no catálogo`}
                  className="relative aspect-square bg-[var(--ct-dark)] overflow-hidden group"
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="90px"
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Column 4: Direct WhatsApp Concierge + Social */}
          <div className="space-y-4">
            <h2 className="ct-display text-sm font-bold uppercase tracking-wider text-white">
              Atendimento Online
            </h2>
            <p className="text-xs leading-relaxed text-white/70">
              Precisa de ajuda com medidas ou quer reservar uma peça para
              retirar na loja? Chame nossa atendente agora.
            </p>
            <a
              href={conciergeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 bg-[var(--ct-accent)] hover:bg-[var(--ct-accent-hover)] text-white text-xs font-semibold uppercase tracking-wider rounded-[var(--ct-radius)] transition-[background-color] duration-150"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Chamar no WhatsApp</span>
            </a>

            <div className="pt-2 flex items-center gap-2">
              <a
                href={conciergeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da loja"
                className="w-9 h-9 bg-white text-[var(--ct-dark)] hover:bg-[var(--ct-crimson)] hover:text-white inline-flex items-center justify-center rounded-[var(--ct-radius)] transition-[background-color,color] duration-150"
              >
                <Camera className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={conciergeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp da loja"
                className="w-9 h-9 bg-white text-[var(--ct-dark)] hover:bg-[var(--ct-accent)] hover:text-white inline-flex items-center justify-center rounded-[var(--ct-radius)] transition-[background-color,color] duration-150"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Pitch-Black Copyright Bar (matches screenshot 5) */}
      <div className="bg-[#111111] border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-white/60">
          <p>© 2026 Catálogo Digital Oficial. Pedido direto no WhatsApp.</p>
          <p>Pix com 5% off • Cartão em até 6x sem juros • Troca fácil</p>
        </div>
      </div>
    </footer>
  );
}
