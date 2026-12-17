/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'motion/react';
import { Analytics } from '@vercel/analytics/react';
import { CategoriesSection } from './components/CategoriesSection';
import { ActiveCategoryKey, CatalogSection } from './components/CatalogSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { SubCategory } from './data/catalog';

const VALID_CATEGORIES: ActiveCategoryKey[] = ['hombre', 'nino', 'calzado' , 'mujer', 'accesorios', 'interior'];
const VALID_SUBCATEGORIES: SubCategory[] = [
  'Camisetas',
  'Camisas',
  'Camisillas',
  'Bermudas',
  'Chanclas',
  'Gorras'
];

function parseCatalogRoute(): {
  isCatalogPage: boolean;
  initialCategory: ActiveCategoryKey | null;
  initialSubcategory: 'all' | SubCategory;
} {
  const params = new URLSearchParams(window.location.search);
  const vista = params.get('vista');
  const isCatalogPage =
    vista === 'catalogo' || window.location.pathname.endsWith('/catalogo');

  const rawCat = params.get('cat') as ActiveCategoryKey | null;
  const initialCategory =
    rawCat && VALID_CATEGORIES.includes(rawCat) ? rawCat : null;

  const rawSub = params.get('sub') as SubCategory | null;
  const initialSubcategory =
    initialCategory && rawSub && VALID_SUBCATEGORIES.includes(rawSub)
      ? rawSub
      : 'all';

  return { isCatalogPage, initialCategory, initialSubcategory };
}

export default function App() {
  const { isCatalogPage, initialCategory, initialSubcategory } = parseCatalogRoute();

  return (
    <MotionConfig reducedMotion="user">
      <Analytics />
      <div className="min-h-screen bg-[#0A0A0B] text-[#F5F2EB]">
        <Header isCatalogPage={isCatalogPage} />
        <main>
          {isCatalogPage ? (
            <CatalogSection
              initialCategory={initialCategory}
              initialSubcategory={initialSubcategory}
            />
          ) : (
            <>
              <Hero />
              <CategoriesSection />
            </>
          )}
        </main>
        <Footer isCatalogPage={isCatalogPage} />
      </div>
    </MotionConfig>
  );
}
