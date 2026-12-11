import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { buildCatalogUrl } from '../data/catalog';

export function Hero() {
  const [heroImgError, setHeroImgError] = useState(false);

  return (
    <section
      id="inicio"
      className="relative border-b border-white/10 bg-[#0A0A0B]"
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-stretch gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-16">
        {/* Columna izquierda: propuesta de estilo y acceso al catálogo en la misma pestaña */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-8 lg:col-span-6 lg:py-6"
        >
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-xs font-medium text-[#C8A24A]">
              <span>RB Studio</span>
              <span aria-hidden="true">·</span>
              <span>Urban Style</span>
              <span aria-hidden="true">·</span>
              <span>Colección Actual</span>
            </div>

            <h1 className="max-w-xl font-display text-[clamp(2.25rem,4vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-[#F5F2EB] [text-wrap:balance]">
              Silueta urbana con acabado de vitrina.
            </h1>

            <p className="max-w-lg text-base leading-relaxed text-[#B8B3A8]">
              Camisetas oversize, camisas de corte limpio, bermudas, ropa interior y
              calzado seleccionados para hombre y niño. Entra al catálogo y elige tu
              categoría.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <motion.a
                href={buildCatalogUrl()}
                whileTap={{ scale: 0.96 }}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#C8A24A] px-6 py-3 text-sm font-semibold text-[#0A0A0B] transition-colors duration-150 hover:bg-[#D7B45F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F2EB]"
              >
                <span>Ver prendas destacadas</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </motion.a>

              <motion.a
                href="#coleccion"
                whileTap={{ scale: 0.96 }}
                className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap rounded-lg border border-white/15 px-5 py-3 text-sm font-medium text-[#F5F2EB] transition-colors duration-150 hover:border-[#C8A24A]/60 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A24A]"
              >
                Explorar categorías
              </motion.a>
            </div>
          </div>

          {/* Banda inferior editorial con identidad de marca */}
          <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
            <div>
              <p className="text-xs text-[#8E897E]">Líneas activas</p>
              <p className="mt-1 text-sm font-semibold text-[#F5F2EB]">Hombre y Niño</p>
            </div>
            <div>
              <p className="text-xs text-[#8E897E]">Calzado</p>
              <p className="mt-1 text-sm font-semibold text-[#F5F2EB]">Chanclas RB</p>
            </div>
            <div>
              <p className="text-xs text-[#8E897E]">Atención directa</p>
              <p className="mt-1 text-sm font-semibold text-[#F5F2EB]">WhatsApp +57</p>
            </div>
          </div>
        </motion.div>

        {/* Columna derecha: Fotografía principal de la vitrina actual */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6"
        >
          <div className="relative h-full min-h-[380px] overflow-hidden rounded-xl border border-[#C8A24A]/30 bg-[#14120F] sm:min-h-[480px]">
            {!heroImgError ? (
              <img
                src="/assets/aistudio/n1_2e7ab392.png"
                alt="Exhibición principal RB Studio Urban Style con camisetas oversize blancas y logo iluminado"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgError(true)}
                className="h-full w-full object-cover object-center"
              />
            ) : (
              <img
                src="/assets/aistudio/banner_5ed00e63.jpeg"
                alt="RB Studio Urban Style"
                referrerPolicy="no-referrer"
                className="h-full w-full bg-black object-contain p-8"
              />
            )}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
              <div>
                <p className="text-xs font-medium text-[#DFBE78]">En vitrina</p>
                <p className="mt-0.5 text-sm font-semibold text-[#F5F2EB]">
                  Camiseta Oversize Air Mail 23
                </p>
              </div>
              <a
                href={buildCatalogUrl()}
                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-[#F5F2EB] underline underline-offset-4 transition-all hover:text-[#DFBE78] active:scale-95"
              >
                <span>Ir al catálogo</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
