import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, MessageCircle } from 'lucide-react';
import {
  WHATSAPP_DISPLAY,
  buildCatalogUrl,
  buildWhatsAppOrderUrl,
} from '../data/catalog';

interface FooterProps {
  isCatalogPage?: boolean;
}

export function Footer({ isCatalogPage = false }: FooterProps) {
  const [bannerError, setBannerError] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyNumber = async () => {
    try {
      await navigator.clipboard.writeText(WHATSAPP_DISPLAY);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Silencio seguro si el portapapeles no está disponible
    }
  };

  return (
    <footer
      id="contacto"
      className="border-t border-white/10 bg-[#070708] text-[#E5E0D5]"
    >
      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Identidad visual con banner oficial RB Studio */}
          <div className="flex flex-col items-start gap-4 lg:col-span-5">
            {!bannerError ? (
              <img
                src="/assets/aistudio/banner_5ed00e63.jpeg"
                alt="RB Studio — Urban Style"
                referrerPolicy="no-referrer"
                onError={() => setBannerError(true)}
                className="h-24 w-auto rounded-lg border border-white/10 bg-black object-contain p-2"
              />
            ) : (
              <p className="font-display text-2xl font-bold text-[#F5F2EB]">
                RB Studio · Urban Style
              </p>
            )}
            <p className="max-w-sm text-sm leading-relaxed text-[#9B968B]">
              Moda urbana para hombre y niño con atención personalizada para tallas,
              disponibilidad y envíos.
            </p>
          </div>

          {/* Llamado principal de pedido por WhatsApp */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-xl border border-[#C8A24A]/35 bg-[#100F0C] p-6 sm:p-8 lg:col-span-7"
          >
            <p className="text-xs font-medium text-[#C8A24A]">Atención y pedidos</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F5F2EB] sm:text-3xl [text-wrap:balance]">
              Haz tu pedido al WhatsApp {WHATSAPP_DISPLAY}
            </h2>
            <p className="mt-2 text-sm text-[#B8B3A8]">
              Escríbenos con el nombre de la prenda y tu talla para confirmar stock y
              coordinar la entrega.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <motion.a
                href={buildWhatsAppOrderUrl()}
                target="_blank"
                rel="noopener noreferrer"
                whileTap={{ scale: 0.96 }}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#C8A24A] px-5 py-2.5 text-sm font-semibold text-[#0A0A0B] transition-colors duration-150 hover:bg-[#D7B45F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F2EB]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Escribir por WhatsApp</span>
              </motion.a>

              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={handleCopyNumber}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-white/15 px-4 py-2.5 text-xs font-medium text-[#E5E0D5] transition-colors duration-150 hover:border-[#C8A24A]/60 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A24A]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#DFBE78]" aria-hidden="true" />
                    <span>Número copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copiar {WHATSAPP_DISPLAY}</span>
                  </>
                )}
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Pie legal y enlaces rápidos */}
        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#8E897E] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} RB Studio · Urban Style. Todos los derechos
            reservados.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={isCatalogPage ? './' : '#inicio'}
              className="transition-colors hover:text-[#F5F2EB]"
            >
              Inicio
            </a>
            <a
              href={isCatalogPage ? './#coleccion' : '#coleccion'}
              className="transition-colors hover:text-[#F5F2EB]"
            >
              Colección
            </a>
            {!isCatalogPage && (
              <a
                href={buildCatalogUrl()}
                className="transition-colors hover:text-[#F5F2EB]"
              >
                Ver catálogo
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
