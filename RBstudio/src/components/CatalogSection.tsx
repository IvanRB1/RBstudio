import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import {
  CATEGORIES,
  PRODUCTS,
  Product,
  SubCategory,
  buildWhatsAppOrderUrl,
  formatPriceCOP,
} from '../data/catalog';
import { GarmentVisual } from './GarmentVisual';

export type ActiveCategoryKey = 'hombre' | 'nino' | 'calzado' | 'mujer' | 'accesorios' | 'interior';

interface CatalogSectionProps {
  initialCategory: ActiveCategoryKey | null;
  initialSubcategory: 'all' | SubCategory;
}

interface ProductCardProps {
  product: Product;
  index: number;
}

function ProductCard({ product, index }: ProductCardProps) {
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] ?? '');
  const [imgError, setImgError] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.2,
        delay: Math.min(index * 0.04, 0.16),
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group flex flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#121215] transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#C8A24A]/45"
    >
      <div>
        {/* Foto principal de la prenda (uniforme 4:5 en todas las tarjetas) */}
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#171410]">
          {product.image && !imgError ? (
            <img
              src={product.image}
              alt={`${product.name} — ${product.category}`}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
            />
          ) : (
            <GarmentVisual type={product.visualType} label={product.name} />
          )}

          {product.editionNote && (
            <span className="absolute left-2.5 top-2.5 bg-[#0A0A0B]/85 px-2 py-1 text-[11px] font-medium text-[#DFBE78] backdrop-blur-sm">
              {product.editionNote}
            </span>
          )}
        </div>

        {/* Metadatos limpios sin cápsulas */}
        <div className="p-3 sm:p-4">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#9B968B] sm:text-xs">
            <span>{product.category}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{product.subcategory}</span>
          </div>

          <h3 className="mt-1.5 line-clamp-2 min-h-[2.5rem] text-sm font-semibold leading-snug text-[#F5F2EB] sm:text-base">
            {product.name}
          </h3>

          <p className="mt-1.5 text-sm font-semibold tabular-nums text-[#DFBE78] sm:text-[15px]">
            {formatPriceCOP(product.price)}
          </p>

          {/* Tallas disponibles */}
          <div className="mt-3">
            <p className="text-[11px] text-[#8E897E]">Tallas disponibles</p>
            <div
              className="mt-1.5 flex flex-wrap gap-1.5"
              role="group"
              aria-label={`Tallas para ${product.name}`}
            >
              {product.sizes.map((size) => {
                const isSelected = selectedSize === size;
                return (
                  <motion.button
                    key={size}
                    type="button"
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setSelectedSize(size)}
                    aria-pressed={isSelected}
                    className={`min-h-[30px] min-w-[30px] rounded border px-2 text-xs font-medium tabular-nums transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A24A] ${
                      isSelected
                        ? 'border-[#C8A24A] bg-[#C8A24A] text-[#0A0A0B]'
                        : 'border-white/15 bg-[#19191D] text-[#D8D3C8] hover:border-white/35'
                    }`}
                  >
                    {size}
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Botón directo de pedido por WhatsApp con producto y talla */}
      <div className="px-3 pb-3 pt-1 sm:px-4 sm:pb-4">
        <motion.a
          href={buildWhatsAppOrderUrl(product, selectedSize)}
          target="_blank"
          rel="noopener noreferrer"
          whileTap={{ scale: 0.96 }}
          className="flex min-h-[40px] w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-[#C8A24A]/50 bg-[#1B1811] px-3 py-2 text-xs font-semibold text-[#F5F2EB] transition-colors duration-150 hover:bg-[#C8A24A] hover:text-[#0A0A0B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A24A]"
        >
          <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Pedir talla {selectedSize}</span>
        </motion.a>
      </div>
    </motion.article>
  );
}

export function CatalogSection({
  initialCategory,
  initialSubcategory,
}: CatalogSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ActiveCategoryKey | null>(
    initialCategory
  );
  const [selectedSubcategory, setSelectedSubcategory] = useState<'all' | SubCategory>(
    initialCategory ? initialSubcategory : 'all'
  );

  const syncUrlParams = (
    category: ActiveCategoryKey | null,
    subcategory: 'all' | SubCategory
  ) => {
    const params = new URLSearchParams();
    params.set('vista', 'catalogo');
    if (category) {
      params.set('cat', category);
      if (subcategory !== 'all') {
        params.set('sub', subcategory);
      }
    }
    window.history.replaceState(null, '', `?${params.toString()}`);
  };

  const handleSelectCategory = (
    category: ActiveCategoryKey | null,
    subcategory: 'all' | SubCategory = 'all'
  ) => {
    setSelectedCategory(category);
    setSelectedSubcategory(subcategory);
    syncUrlParams(category, subcategory);
  };

  const activeCategoryData = useMemo(() => {
    if (!selectedCategory) return null;
    return CATEGORIES.find((c) => c.id === selectedCategory) ?? null;
  }, [selectedCategory]);

  const availableSubcategories = useMemo(() => {
    return activeCategoryData ? activeCategoryData.subcategories : [];
  }, [activeCategoryData]);

  const filteredProducts = useMemo(() => {
    if (!selectedCategory) return [];
    return PRODUCTS.filter((item) => {
      if (item.categoryId !== selectedCategory) return false;
      if (selectedSubcategory !== 'all' && item.subcategory !== selectedSubcategory) {
        return false;
      }
      return true;
    });
  }, [selectedCategory, selectedSubcategory]);

  const availableCategoryBlocks = CATEGORIES.filter(
    (c): c is typeof c & { id: ActiveCategoryKey } => !c.comingSoon
  );
  const upcomingBlocks = CATEGORIES.filter((c) => c.comingSoon);

  const categoryTabs: { id: ActiveCategoryKey; label: string }[] = [
    { id: 'hombre', label: 'Hombre' },
    { id: 'nino', label: 'Niño' },
    { id: 'calzado', label: 'Calzado' },
    { id: 'mujer', label: 'Mujer' },
    { id: 'accesorios', label: 'Accesorios' },
    { id: 'interior', label: 'Ropa Interior' },
  ];

  return (
    <section id="catalogo" className="min-h-[72vh] bg-[#0A0A0B] py-12 sm:py-16">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Cabecera del catálogo */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-6 border-b border-white/10 pb-6 lg:flex-row lg:items-end"
        >
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-[#C8A24A]">
              <span>RB Studio</span>
              <span aria-hidden="true">·</span>
              <span>Catálogo Oficial</span>
            </div>
            <h1 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[#F5F2EB] sm:text-4xl [text-wrap:balance]">
              {selectedCategory && activeCategoryData
                ? `Colección ${activeCategoryData.name}`
                : 'Selecciona una categoría'}
            </h1>
            <p className="mt-2 max-w-xl text-sm text-[#B8B3A8]">
              {selectedCategory
                ? 'Explora las prendas disponibles, selecciona tu talla y realiza el pedido directo por WhatsApp.'
                : 'Elige una categoría para desplegar las prendas disponibles en esta sección.'}
            </p>
          </div>

          {/* Controles de selección de categoría */}
          <div className="flex flex-wrap items-center gap-3">
            <div
              className="overflow-x-auto inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#121215] p-1"
              role="tablist"
              aria-label="Seleccionar categoría del catálogo"
            >
              {categoryTabs.map((tab) => {
                const isActive = selectedCategory === tab.id;
                return (
                  <motion.button
                    key={tab.id}
                    type="button"
                    role="tab"
                    whileTap={{ scale: 0.94 }}
                    aria-selected={isActive}
                    onClick={() => handleSelectCategory(tab.id, 'all')}
                    className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-md px-4 py-1.5 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A24A] ${
                      isActive
                        ? 'bg-[#C8A24A] text-[#0A0A0B]'
                        : 'text-[#B8B3A8] hover:text-[#F5F2EB]'
                    }`}
                  >
                    {tab.label}
                  </motion.button>
                );
              })}
            </div>

            {selectedCategory && (
              <motion.button
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={() => handleSelectCategory(null, 'all')}
                className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/15 px-3.5 py-1.5 text-xs font-medium text-[#D8D3C8] transition-colors hover:border-[#C8A24A]/60 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A24A]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Cambiar categoría</span>
              </motion.button>
            )}
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          {/* Estado inicial: NO mostrar prendas hasta que se seleccione una categoría */}
          {!selectedCategory ? (
            <motion.div
              key="category-selector"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 space-y-6"
            >
              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {availableCategoryBlocks.map((cat, index) => (
                  <motion.div
                    key={cat.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.2,
                      delay: index * 0.04,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#121215] p-6 transition-colors duration-150 hover:border-[#C8A24A]/55"
                  >
                    <div>
                      <h2 className="font-display text-2xl font-bold text-[#F5F2EB]">
                        {cat.name}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-[#A39E93]">
                        {cat.summary}
                      </p>
                    </div>

                    <div className="mt-6 space-y-4 border-t border-white/10 pt-4">
                      <div className="flex flex-wrap gap-2">
                        {cat.subcategories.map((sub) => (
                          <motion.button
                            key={sub}
                            type="button"
                            whileTap={{ scale: 0.94 }}
                            onClick={() => handleSelectCategory(cat.id, sub)}
                            className="min-h-[36px] shrink-0 whitespace-nowrap rounded-lg border border-white/10 bg-[#1A1A1E] px-3 py-1.5 text-xs font-medium text-[#E5E0D5] transition-colors duration-150 hover:border-[#C8A24A] hover:bg-[#C8A24A] hover:text-[#0A0A0B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A24A]"
                          >
                            {sub}
                          </motion.button>
                        ))}
                      </div>

                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.97 }}
                        onClick={() => handleSelectCategory(cat.id, 'all')}
                        className="flex min-h-[42px] w-full items-center justify-center rounded-lg bg-[#C8A24A] px-4 py-2 text-xs font-semibold text-[#0A0A0B] transition-colors duration-150 hover:bg-[#D7B45F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F2EB]"
                      >
                        Ver prendas de {cat.name}
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Líneas próximas */}
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {upcomingBlocks.map((cat) => (
                  <div
                    key={cat.id}
                    className="flex flex-col justify-between gap-3 rounded-xl border border-white/10 bg-[#101012] p-5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-display text-lg font-bold text-[#E5E0D5]">
                          {cat.name}
                        </span>
                        <span aria-hidden="true" className="text-[#6E6A61]">
                          ·
                        </span>
                        <span className="text-xs font-medium text-[#C8A24A]">
                          Próximamente
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#9B968B]">{cat.summary}</p>
                    </div>

                    <motion.a
                      href={buildWhatsAppOrderUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileTap={{ scale: 0.96 }}
                      className="inline-flex min-h-[38px] shrink-0 items-center justify-center whitespace-nowrap rounded-lg border border-white/15 px-3.5 py-1.5 text-xs font-medium text-[#E5E0D5] transition-colors hover:border-[#C8A24A]/60 hover:text-white"
                    >
                      Consultar fecha
                    </motion.a>
                  </div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={`catalog-grid-${selectedCategory}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Subfiltros por prenda dentro de la categoría activa */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleSelectCategory(selectedCategory, 'all')}
                    className={`min-h-[34px] shrink-0 whitespace-nowrap rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                      selectedSubcategory === 'all'
                        ? 'bg-white/12 text-[#F5F2EB]'
                        : 'text-[#8E897E] hover:text-[#E5E0D5]'
                    }`}
                  >
                    Todo en {activeCategoryData?.name}
                  </motion.button>
                  {availableSubcategories.map((sub) => {
                    const isSubActive = selectedSubcategory === sub;
                    return (
                      <motion.button
                        key={sub}
                        type="button"
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleSelectCategory(selectedCategory, sub)}
                        className={`min-h-[34px] shrink-0 whitespace-nowrap rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                          isSubActive
                            ? 'bg-white/12 text-[#DFBE78]'
                            : 'text-[#8E897E] hover:text-[#E5E0D5]'
                        }`}
                      >
                        {sub}
                      </motion.button>
                    );
                  })}
                </div>

                <p className="text-xs tabular-nums text-[#8E897E]">
                  {filteredProducts.length}{' '}
                  {filteredProducts.length === 1
                    ? 'prenda disponible'
                    : 'prendas disponibles'}
                </p>
              </div>

              {/* Cuadrícula responsive: 2 columnas en móvil, 4 en escritorio */}
              <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
                {filteredProducts.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
