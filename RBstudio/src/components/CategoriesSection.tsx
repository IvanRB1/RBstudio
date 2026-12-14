import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import {
  CATEGORIES,
  buildCatalogUrl,
  buildWhatsAppOrderUrl,
} from '../data/catalog';

export function CategoriesSection() {
  const activeBlocks = CATEGORIES.filter(
    (c): c is typeof c & { id: 'hombre' | 'nino' | 'calzado' | 'mujer' | 'accesorios' | 'interior'} => !c.comingSoon
  );
  const upcomingBlocks = CATEGORIES.filter((c) => c.comingSoon);

  return (
    <section
      id="coleccion"
      className="border-b border-white/10 bg-[#0D0D0F] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium text-[#C8A24A]">Segmentación rápida</p>
            <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#F5F2EB] sm:text-3xl">
              Categorías principales
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#B8B3A8]">
            Elige una línea o prenda para abrir el catálogo en esta misma pestaña con
            esa categoría seleccionada.
          </p>
        </div>

        {/* Líneas disponibles: Hombre, Niño, Calzado */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {activeBlocks.map((cat, index) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.2,
                delay: index * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#121215] p-6 transition-colors duration-150 hover:border-[#C8A24A]/45"
            >
              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-2xl font-bold text-[#F5F2EB]">
                    {cat.name}
                  </h3>
                  <motion.a
                    href={buildCatalogUrl(cat.id)}
                    whileTap={{ scale: 0.95 }}
                    className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-semibold text-[#C8A24A] transition-colors hover:text-[#E2C274] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A24A]"
                  >
                    <span>Ver catálogo</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </motion.a>
                </div>

                <p className="mt-2 text-sm leading-relaxed text-[#A39E93]">
                  {cat.summary}
                </p>
              </div>

              {/* Subcategorías que cargan el catálogo en la misma pestaña */}
              <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                {cat.subcategories.map((sub) => (
                  <motion.a
                    key={sub}
                    href={buildCatalogUrl(cat.id, sub)}
                    whileTap={{ scale: 0.94 }}
                    className="inline-flex min-h-[36px] shrink-0 items-center whitespace-nowrap rounded-lg border border-white/10 bg-[#1A1A1E] px-3 py-1.5 text-xs font-medium text-[#E5E0D5] transition-colors duration-150 hover:border-[#C8A24A] hover:bg-[#C8A24A] hover:text-[#0A0A0B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A24A]"
                  >
                    {sub}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Próximos lanzamientos: Mujer y Accesorios */}
        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
          {upcomingBlocks.map((cat, index) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.2,
                delay: index * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col justify-between gap-4 rounded-xl border border-white/10 bg-[#101012] p-6 sm:flex-row sm:items-center"
            >
              <div>
                <div className="flex items-center gap-2.5">
                  <h3 className="font-display text-xl font-bold text-[#E5E0D5]">
                    {cat.name}
                  </h3>
                  <span aria-hidden="true" className="text-[#6E6A61]">
                    ·
                  </span>
                  <span className="text-xs font-medium text-[#C8A24A]">
                    Próximamente
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-[#9B968B]">{cat.summary}</p>
              </div>

              <motion.a
                href={buildWhatsAppOrderUrl()}
                target="_blank"
                rel="noopener noreferrer"
                whileTap={{ scale: 0.96 }}
                className="inline-flex min-h-[40px] shrink-0 items-center justify-center whitespace-nowrap rounded-lg border border-white/15 px-4 py-2 text-xs font-medium text-[#E5E0D5] transition-colors hover:border-[#C8A24A]/60 hover:text-white"
              >
                Consultar lanzamiento
              </motion.a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
