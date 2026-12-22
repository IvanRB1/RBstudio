export type MainCategoryId = 'hombre' | 'nino' | 'calzado' | 'mujer' | 'accesorios' | 'interior';

export type SubCategory =
  | 'Camisetas'
  | 'Camisas'
  | 'Bermudas'
  | 'Camisillas'
  | 'Chanclas'
  | 'Gorras'
  | 'Hombre'
  | 'Medias';

export type GarmentVisualType =
  | 'tee-airmail'
  | 'shirt-cuban'
  | 'bermuda-cargo'
  | 'underwear-pack'
  | 'kids-tee'
  | 'kids-shirt'
  | 'kids-bermuda'
  | 'slide-sandal';

export interface CategoryBlock {
  id: MainCategoryId;
  name: string;
  comingSoon: boolean;
  subcategories: SubCategory[];
  summary: string;
}

export interface Product {
  id: string;
  name: string;
  category: 'Hombre' | 'Niño' | 'Calzado' | 'Mujer' | 'Accesorios' | 'Ropa Interior';
  categoryId: 'hombre' | 'nino' | 'calzado' | 'mujer' | 'accesorios' | 'interior';
  subcategory: SubCategory;
  price: number;
  sizes: string[];
  image?: string;
  visualType: GarmentVisualType;
  editionNote?: string;
}

export const WHATSAPP_DISPLAY = '+573143859093';
export const WHATSAPP_DIGITS = '573143859093';

export function buildWhatsAppOrderUrl(product?: Product, selectedSize?: string): string {
  const base = `https://wa.me/${WHATSAPP_DIGITS}`;
  if (!product) {
    const text = encodeURIComponent(
      'Hola RB Studio, quiero consultar disponibilidad y hacer un pedido.'
    );
    return `${base}?text=${text}`;
  }
  const sizePart = selectedSize ? ` en talla ${selectedSize}` : '';
  const priceFormatted = formatPriceCOP(product.price);
  const text = encodeURIComponent(
    `Hola RB Studio, me interesa pedir: ${product.name}${sizePart} (${priceFormatted}).`
  );
  return `${base}?text=${text}`;
}

export function formatPriceCOP(value: number): string {
  return `$${value.toLocaleString('es-CO')} COP`;
}

export function buildCatalogUrl(
  category?: 'hombre' | 'nino' | 'calzado' | 'mujer' | 'accesorios' | 'interior',
  subcategory?: SubCategory
): string {
  const params = new URLSearchParams();
  params.set('vista', 'catalogo');
  if (category) {
    params.set('cat', category);
  }
  if (subcategory) {
    params.set('sub', subcategory);
  }
  return `?${params.toString()}`;
}

export const CATEGORIES: CategoryBlock[] = [
  {
    id: 'hombre',
    name: 'Hombre',
    comingSoon: false,
    subcategories: ['Camisetas', 'Camisas', 'Bermudas','Camisillas'],
    summary: 'Siluetas oversize, sastrería urbana y esenciales diarios en algodón pesado.',
  },
  {
    id: 'nino',
    name: 'Niño',
    comingSoon: false,
    subcategories: ['Camisetas', 'Camisas', 'Bermudas'],
    summary: 'Prendas cómodas con estética urbana adaptada al movimiento diario.',
  },
  {
    id: 'calzado',
    name: 'Calzado',
    comingSoon: false,
    subcategories: ['Chanclas'],
    summary: 'Diseño ergonómico minimalista con emblema en relieve.',
  },
  {
    id: 'mujer',
    name: 'Mujer',
    comingSoon: false,
    subcategories: ['Camisetas','Bermudas'],
    summary: 'Cápsula femenina en desarrollo.',
  },
  {
    id: 'accesorios',
    name: 'Accesorios',
    comingSoon: false,
    subcategories: ['Gorras'],
    summary: 'Gorras, medias y marroquinería urbana en camino.',
  },
  {
    id: 'interior',
    name: 'Ropa Interior',
    comingSoon: false,
    subcategories: ['Hombre', 'Medias'],
    summary: 'Gorras, medias y marroquinería urbana en camino.',
  },
];
















export const PRODUCTS: Product[] = [


  // Hombre-camisetas
  {
    id: 'camiseta-1',
    name: 'Camiseta Oversize Air Jordan',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisetas',
    price: 0,
    sizes: [ 'S', 'M', 'L', 'XL'],
    image: '/assets/camisetas/c1.png',
    visualType: 'tee-airmail',
    editionNote: 'Edición destacada',
  },
  {
    id: 'camiseta-2',
    name: 'Camiseta Oversize Air Jordan 2',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisetas',
    price: 0,
    sizes: [ 'S', 'M', 'L', 'XL'],
    image: '/assets/camisetas/c2.png',
    visualType: 'tee-airmail',
    editionNote: 'Edición destacada',
  },
  {
    id: 'camiseta-3',
    name: 'Sueter tela fria 1',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisetas',
    price: 0,
    sizes: [ 'S', 'M', 'L', 'XL'],
    image: '/assets/camisetas/c3.png',
    visualType: 'tee-airmail',
    editionNote: 'Edición destacada',
  },
  {
    id: 'camiseta-4',
    name: 'Sueter tela fria 2',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisetas',
    price: 0,
    sizes: [ 'S', 'M', 'L', 'XL'],
    image: '/assets/camisetas/c4.png',
    visualType: 'tee-airmail',
    editionNote: 'Edición destacada',
  },
  {
    id: 'camiseta-5',
    name: 'Sueter tela fria 3',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisetas',
    price: 0,
    sizes: [ 'S', 'M', 'L', 'XL'],
    image: '/assets/camisetas/c5.png',
    visualType: 'tee-airmail',
    editionNote: 'Edición destacada',
  },
  {
    id: 'camiseta-6',
    name: 'Sueter tela fria 4',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisetas',
    price: 0,
    sizes: [ 'S', 'M', 'L', 'XL'],
    image: '/assets/camisetas/c6.png',
    visualType: 'tee-airmail',
    editionNote: 'Edición destacada',
  },
  {
    id: 'camiseta-7',
    name: 'Sueter tela fria 5',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisetas',
    price: 0,
    sizes: [ 'S', 'M', 'L', 'XL'],
    image: '/assets/camisetas/c7.png',
    visualType: 'tee-airmail',
    editionNote: 'Edición destacada',
  },
  {
    id: 'camiseta-8',
    name: 'Sueter tela fria 6',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisetas',
    price: 0,
    sizes: [ 'S', 'M', 'L', 'XL'],
    image: '/assets/camisetas/c8.png',
    visualType: 'tee-airmail',
    editionNote: 'Edición destacada',
  },
  {
    id: 'camiseta-9',
    name: 'Sueter tela pesada 1',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisetas',
    price: 0,
    sizes: [ 'S', 'M', 'L', 'XL'],
    image: '/assets/camisetas/c9.png',
    visualType: 'tee-airmail',
    editionNote: 'Edición destacada',
  },
  {
    id: 'camiseta-10',
    name: 'Sueter tela pesada 2',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisetas',
    price: 0,
    sizes: [ 'S', 'M', 'L', 'XL'],
    image: '/assets/camisetas/c10.jpeg',
    visualType: 'tee-airmail',
    editionNote: 'Edición destacada',
  },
  {
    id: 'camiseta-11',
    name: 'Sueter tela pesada 3',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisetas',
    price: 0,
    sizes: [ 'S', 'M', 'L', 'XL'],
    image: '/assets/camisetas/c11.jpeg',
    visualType: 'tee-airmail',
    editionNote: 'Edición destacada',
  },

  {
    id: 'camiseta-14',
    name: 'Oversize Hugo',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisetas',
    price: 0,
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/camisetas/c14.png',
    visualType: 'tee-airmail',
    editionNote: 'Edición destacada',
  },
  {
    id: 'camiseta-15',
    name: 'Oversize',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisetas',
    price: 0,
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/camisetas/c15.jpeg',
    visualType: 'tee-airmail',
    editionNote: 'Edición destacada',
  },
  {
    id: 'camiseta-16',
    name: 'Oversize',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisetas',
    price: 0,
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/camisetas/c16.jpeg',
    visualType: 'tee-airmail',
    editionNote: 'Edición destacada',
  },
  {
    id: 'camiseta-17',
    name: 'Oversize',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisetas',
    price: 0,
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/camisetas/c17.jpeg',
    visualType: 'tee-airmail',
    editionNote: 'Edición destacada',
  },
  {
    id: 'camiseta-18',
    name: 'Oversize',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisetas',
    price: 0,
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/camisetas/c18.jpeg',
    visualType: 'tee-airmail',
    editionNote: 'Edición destacada',
  },
  {
    id: 'camiseta-19',
    name: 'Oversize',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisetas',
    price: 0,
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/camisetas/c19.jpeg',
    visualType: 'tee-airmail',
    editionNote: 'Edición destacada',
  },
  {
    id: 'camiseta-20',
    name: 'Oversize',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisetas',
    price: 0,
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/camisetas/c20.jpeg',
    visualType: 'tee-airmail',
    editionNote: 'Edición destacada',
  },
  {
    id: 'camiseta-21',
    name: 'Oversize',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisetas',
    price: 0,
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/camisetas/c21.jpeg',
    visualType: 'tee-airmail',
    editionNote: 'Edición destacada',
  },
  {
    id: 'camiseta-22',
    name: 'Oversize',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisetas',
    price: 0,
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/camisetas/c22.jpeg',
    visualType: 'tee-airmail',
    editionNote: 'Edición destacada',
  },
  {
    id: 'camiseta-23',
    name: 'Oversize',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisetas',
    price: 0,
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/camisetas/c23.jpeg',
    visualType: 'tee-airmail',
    editionNote: 'Edición destacada',
  },
  {
    id: 'camiseta-24',
    name: 'Oversize',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisetas',
    price: 0,
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/camisetas/c24.jpeg',
    visualType: 'tee-airmail',
    editionNote: 'Edición destacada',
  },
  {
    id: 'camiseta-25',
    name: 'Oversize',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisetas',
    price: 0,
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/camisetas/c25.jpeg',
    visualType: 'tee-airmail',
    editionNote: 'Edición destacada',
  },
  {
    id: 'camiseta-26',
    name: 'Oversize',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisetas',
    price: 0,
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/camisetas/c26.jpeg',
    visualType: 'tee-airmail',
    editionNote: 'Edición destacada',
  },
  {
    id: 'camiseta-27',
    name: 'Oversize',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisetas',
    price: 0,
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/camisetas/c27.jpeg',
    visualType: 'tee-airmail',
    editionNote: 'Edición destacada',
  },

  // Hombre-camisas
  // falta -7 -18
  {
    id: 'camisa-33',
    name: 'Jordan tipo polo',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisas',
    price: 0,
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/camisas/c33.jpeg',
    visualType: 'shirt-cuban',
    editionNote: 'Nuevo - Edición destacada'
  },
  {
    id: 'camisa-34',
    name: 'Jordan tipo polo 2',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisas',
    price: 0,
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/camisas/c34.jpeg',
    visualType: 'shirt-cuban',
    editionNote: 'Nuevo - Edición destacada'
  },
  {
    id: 'camisa-35',
    name: 'Camisa hugo polo',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisas',
    price: 0,
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/camisas/c35.jpeg',
    visualType: 'shirt-cuban',
    editionNote: 'Nuevo - Edición destacada'
  },
  {
    id: 'camisa-36',
    name: 'Camisa polo - tela fria 1',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisas',
    price: 0,
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/camisas/c36.jpeg',
    visualType: 'shirt-cuban',
    editionNote: 'Nuevo - Edición destacada'
  },
  {
    id: 'camisa-1',
    name: 'Camisa polo - tela fria',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisas',
    price: 0,
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/camisas/c1.png',
    visualType: 'shirt-cuban',
  },
  {
    id: 'camisa-2',
    name: 'Camisa tipo polo - tela fria 2',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisas',
    price: 0,
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/camisas/c2.png',
    visualType: 'shirt-cuban',
  },
  {
    id: 'camisa-3',
    name: 'Camisa tipo polo - tela fria 3',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisas',
    price: 0,
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/camisas/c3.png',
    visualType: 'shirt-cuban',
  },
  {
    id: 'camisa-4',
    name: 'Camisa - tela fria',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisas',
    price: 0,
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/camisas/c4.png',
    visualType: 'shirt-cuban',
  },
  {
    id: 'camisa-5',
    name: 'Camisa tipo polo - textura',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisas',
    price: 0,
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/camisas/c5.png',
    visualType: 'shirt-cuban',
  },
  {
    id: 'camisa-6',
    name: 'Camisa tipo polo - puma',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisas',
    price: 0,
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/camisas/c6.png',
    visualType: 'shirt-cuban',
  },


  {
    id: 'camisa-8',
    name: 'Camisa tipo polo - tela fria',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisas',
    price: 0,
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/camisas/c8.jpeg',
    visualType: 'shirt-cuban',
  },
  {
    id: 'camisa-10',
    name: 'Camisa clasica',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisas',
    price: 0,
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/camisas/c10.jpeg',
    visualType: 'shirt-cuban',
  },
  {
    id: 'camisa-11',
    name: 'Camisa clasica',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisas',
    price: 0,
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/camisas/c11.jpeg',
    visualType: 'shirt-cuban',
  },

  {
    id: 'camisa-13',
    name: 'Camisa - textura',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisas',
    price:0,
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/camisas/c13.jpeg',
    visualType: 'shirt-cuban',
  },
  {
    id: 'camisa-14',
    name: 'Camisa - textura',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisas',
    price: 0,
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/camisas/c14.jpeg',
    visualType: 'shirt-cuban',
  },
  {
    id: 'camisa-15',
    name: 'Camisa tipo polo - textura',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisas',
    price: 0,
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/camisas/c15.jpeg',
    visualType: 'shirt-cuban',
  },
  {
    id: 'camisa-16',
    name: 'Camisa - textura',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisas',
    price: 0,
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/camisas/c16.jpeg',
    visualType: 'shirt-cuban',
  },
  {
    id: 'camisa-21',
    name: 'Camisa Clasica',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisas',
    price: 0,
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/camisas/c21.jpeg',
    visualType: 'shirt-cuban',
  },
  {
    id: 'camisa-22',
    name: 'Camisa tipo polo - tela fria',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisas',
    price: 0,
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/camisas/c22.png',
    visualType: 'shirt-cuban',
  },
  {
    id: 'camisa-23',
    name: 'Camisa tipo polo - tela fria',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisas',
    price: 0,
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/camisas/c23.png',
    visualType: 'shirt-cuban',
  },
  {
    id: 'camisa-24',
    name: 'Camisa - textura',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisas',
    price: 0,
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/camisas/c24.png',
    visualType: 'shirt-cuban',
  },
  {
    id: 'camisa-25',
    name: 'Camisa tipo polo - textura',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisas',
    price: 0,
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/camisas/c25.png',
    visualType: 'shirt-cuban',
  },
  {
    id: 'camisa-27',
    name: 'Camisa tipo polo - tela fria',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisas',
    price: 0,
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/camisas/c27.jpeg',
    visualType: 'shirt-cuban',
  },
  {
    id: 'camisa-28',
    name: 'Camisa tipo polo - tela fria',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisas',
    price: 0,
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/camisas/c28.jpeg',
    visualType: 'shirt-cuban',
  },
  {
    id: 'camisa-29',
    name: 'Camisa tipo polo - tela fria',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisas',
    price: 0,
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/camisas/c29.jpeg',
    visualType: 'shirt-cuban',
  },
  {
    id: 'camisa-30',
    name: 'Camisa tipo polo - tela fria',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisas',
    price: 0,
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/camisas/c30.jpeg',
    visualType: 'shirt-cuban',
  },
  {
    id: 'camisa-31',
    name: 'Camisa tipo polo - tela fria',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisas',
    price: 0,
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/camisas/c31.jpeg',
    visualType: 'shirt-cuban',
  },
  {
    id: 'camisa-32',
    name: 'Camisa tipo polo - tela fria',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisas',
    price: 0,
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/camisas/c32.jpeg',
    visualType: 'shirt-cuban',
  },




  // Hombre-camisillas
  // Hombre-bermudas
  {
    id: 'bermuda-b1',
    name: 'Carga 1',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Bermudas',
    price: 0,
    sizes: ['28', '30', '32', '34'],
    image: '/assets/bermudas/b1.jfif',
    visualType: 'bermuda-cargo',
  },
  {
    id: 'bermuda-b4',
    name: 'Lisa 1',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Bermudas',
    price: 0,
    sizes: ['28', '30', '32', '34'],
    image: '/assets/bermudas/b4.jfif',
    visualType: 'bermuda-cargo',
  },
  {
    id: 'bermuda-b6',
    name: 'Lisa 3',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Bermudas',
    price: 0,
    sizes: ['28', '30', '32', '34'],
    image: '/assets/bermudas/b6.jfif',
    visualType: 'bermuda-cargo',
  },
  {
    id: 'bermuda-b7',
    name: 'Lisa 4',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Bermudas',
    price: 0,
    sizes: ['28', '30', '32', '34'],
    image: '/assets/bermudas/b7.jfif',
    visualType: 'bermuda-cargo',
  },
  {
    id: 'bermuda-b8',
    name: 'carga 2',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Bermudas',
    price: 0,
    sizes: ['28', '30', '32', '34'],
    image: '/assets/bermudas/b8.jfif',
    visualType: 'bermuda-cargo',
  },
  {
    id: 'bermuda-b9',
    name: 'Lisa 5',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Bermudas',
    price: 0,
    sizes: ['28', '30', '32', '34'],
    image: '/assets/bermudas/b9.jfif',
    visualType: 'bermuda-cargo',
  },
  {
    id: 'bermuda-b10',
    name: 'carga 3',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Bermudas',
    price: 0,
    sizes: ['28', '30', '32', '34'],
    image: '/assets/bermudas/b10.jfif',
    visualType: 'bermuda-cargo',
  },
  {
    id: 'bermuda-b11',
    name: 'carga 4',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Bermudas',
    price: 0,
    sizes: ['28', '30', '32', '34'],
    image: '/assets/bermudas/b11.jfif',
    visualType: 'bermuda-cargo',
  },
  {
    id: 'bermuda-b12',
    name: 'Lisa 6',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Bermudas',
    price: 0,
    sizes: ['28', '30', '32', '34'],
    image: '/assets/bermudas/b12.jfif',
    visualType: 'bermuda-cargo',
  },


  // niño-camisas
  
  // niño-camisetas
  {
    id: 'camisa-nino-1',
    name: 'Camiseta 1',
    category: 'Niño',
    categoryId: 'nino',
    subcategory: 'Camisetas',
    price: 0,
    sizes: ['4','6','8', '10'],
    image: '/assets/nino/c1.jpeg',
    visualType: 'kids-tee',
  },
  {
    id: 'camisa-nino-2',
    name: 'Camiseta 2',
    category: 'Niño',
    categoryId: 'nino',
    subcategory: 'Camisetas',
    price: 0,
    sizes: ['4','6','8', '10'],
    image: '/assets/nino/c2.jpeg',
    visualType: 'kids-tee',
  },
  {
    id: 'camisa-nino-3',
    name: 'Camiseta 3',
    category: 'Niño',
    categoryId: 'nino',
    subcategory: 'Camisetas',
    price: 0,
    sizes: ['4','6','8', '10'],
    image: '/assets/nino/c3.jpeg',
    visualType: 'kids-tee',
  },
  {
    id: 'camisa-nino-4',
    name: 'Camiseta 4',
    category: 'Niño',
    categoryId: 'nino',
    subcategory: 'Camisetas',
    price: 0,
    sizes: ['4','6','8', '10'],
    image: '/assets/nino/c4.jpeg',
    visualType: 'kids-tee',
  },
  {
    id: 'camisa-nino-5',
    name: 'Camiseta 5',
    category: 'Niño',
    categoryId: 'nino',
    subcategory: 'Camisetas',
    price: 0,
    sizes: ['4','6','8', '10'],
    image: '/assets/nino/c5.jpeg',
    visualType: 'kids-tee',
  },
  {
    id: 'camisa-nino-6',
    name: 'Camiseta 6',
    category: 'Niño',
    categoryId: 'nino',
    subcategory: 'Camisetas',
    price: 0,
    sizes: ['4','6','8', '10'],
    image: '/assets/nino/c6.jpeg',
    visualType: 'kids-tee',
  },
  {
    id: 'camisa-nino-7',
    name: 'Camiseta 7',
    category: 'Niño',
    categoryId: 'nino',
    subcategory: 'Camisetas',
    price: 0,
    sizes: ['4','6','8', '10'],
    image: '/assets/nino/c7.jpeg',
    visualType: 'kids-tee',
  },

  // nino-bermudas
  {
    id: 'bermuda-nino-1',
    name: 'Lisa 1',
    category: 'Niño',
    categoryId: 'nino',
    subcategory: 'Bermudas',
    price: 0,
    sizes: ['6', '8', '10'],
    image: '/assets/nino/b1.jpeg',
    visualType: 'kids-bermuda',
  },
  {
    id: 'bermuda-nino-2',
    name: 'Con apliques 1',
    category: 'Niño',
    categoryId: 'nino',
    subcategory: 'Bermudas',
    price: 0,
    sizes: ['6', '8', '10'],
    image: '/assets/nino/b2.jpeg',
    visualType: 'bermuda-cargo',
  },
  {
    id: 'bermuda-nino-3',
    name: 'Con apliques 2',
    category: 'Niño',
    categoryId: 'nino',
    subcategory: 'Bermudas',
    price: 0,
    sizes: ['6', '8', '10'],
    image: '/assets/nino/b3.jpeg',
    visualType: 'bermuda-cargo',
  },
  {
    id: 'bermuda-nino-4',
    name: 'Lisa 2',
    category: 'Niño',
    categoryId: 'nino',
    subcategory: 'Bermudas',
    price: 0,
    sizes: ['6', '8', '10'],
    image: '/assets/nino/b4.jpeg',
    visualType: 'bermuda-cargo',
  },
  {
    id: 'bermuda-nino-5',
    name: 'Lisa 3',
    category: 'Niño',
    categoryId: 'nino',
    subcategory: 'Bermudas',
    price: 0,
    sizes: ['6', '8', '10'],
    image: '/assets/nino/b5.jpeg',
    visualType: 'bermuda-cargo',
  },
  {
    id: 'bermuda-nino-6',
    name: 'Lisa 4',
    category: 'Niño',
    categoryId: 'nino',
    subcategory: 'Bermudas',
    price: 0,
    sizes: ['6', '8', '10'],
    image: '/assets/nino/b6.jpeg',
    visualType: 'bermuda-cargo',
  },

  // mujer-bermudas
  {
    id: 'bermuda-b1',
    name: 'Bermuda lisa 1',
    category: 'Mujer',
    categoryId: 'mujer',
    subcategory: 'Bermudas',
    price: 0,
    sizes: ['10', '12', '14', '16'],
    image: '/assets/bermudasm/b1.jfif',
    visualType: 'bermuda-cargo',
  },
  {
    id: 'bermuda-b2',
    name: 'Bermuda lisa 2',
    category: 'Mujer',
    categoryId: 'mujer',
    subcategory: 'Bermudas',
    price: 0,
    sizes: ['10', '12', '14', '16'],
    image: '/assets/bermudasm/b2.jpeg',
    visualType: 'bermuda-cargo',
  },
  {
    id: 'bermuda-b3',
    name: 'Short',
    category: 'Mujer',
    categoryId: 'mujer',
    subcategory: 'Bermudas',
    price: 0,
    sizes: ['10', '12', '14', '16'],
    image: '/assets/bermudasm/b3.jpeg',
    visualType: 'bermuda-cargo',
  },
  {
    id: 'bermuda-b4',
    name: 'Bermuda lisa 3',
    category: 'Mujer',
    categoryId: 'mujer',
    subcategory: 'Bermudas',
    price: 0,
    sizes: ['10', '12', '14', '16'],
    image: '/assets/bermudasm/b4.jpeg',
    visualType: 'bermuda-cargo',
  },
  {
    id: 'bermuda-b5',
    name: 'Short en algodón',
    category: 'Mujer',
    categoryId: 'mujer',
    subcategory: 'Bermudas',
    price: 0,
    sizes: ['10', '12', '14', '16'],
    image: '/assets/bermudasm/b5.jpeg',
    visualType: 'bermuda-cargo',
  },
  {
    id: 'bermuda-b6',
    name: 'Short 2',
    category: 'Mujer',
    categoryId: 'mujer',
    subcategory: 'Bermudas',
    price: 0,
    sizes: ['10', '12', '14', '16'],
    image: '/assets/bermudasm/b6.jpeg',
    visualType: 'bermuda-cargo',
  },
  {
    id: 'bermuda-b7',
    name: 'Falda short',
    category: 'Mujer',
    categoryId: 'mujer',
    subcategory: 'Bermudas',
    price: 0,
    sizes: ['10', '12', '14', '16'],
    image: '/assets/bermudasm/b7.jpeg',
    visualType: 'bermuda-cargo',
  },



  // mujer-camisetas
  {
    id: 'Camiseta-crop-1',
    name: 'Oversize crop',
    category: 'Mujer',
    categoryId: 'mujer',
    subcategory: 'Camisetas',
    price: 0,
    sizes: ['S','M','L','XL'],
    image: '/assets/camisetasm/c2.jpeg',
    visualType: 'bermuda-cargo',
    editionNote: 'Nuevo'
  },
  {
    id: 'Camiseta-crop-2',
    name: 'Oversize crop 2',
    category: 'Mujer',
    categoryId: 'mujer',
    subcategory: 'Camisetas',
    price: 0,
    sizes: ['S','M','L','XL'],
    image: '/assets/camisetasm/c1.jpeg',
    visualType: 'bermuda-cargo',
  },






  // Calzado-chanclas

  {
    id: 'chanclas-azules',
    name: 'Chanclas tipo slide',
    category: 'Calzado',
    categoryId: 'calzado',
    subcategory: 'Chanclas',
    price: 0,
    sizes: ['44 Azul', '35 Negra'],
    image: '/assets/chanclas/Azules.jpeg',
    visualType: 'slide-sandal',
    editionNote: 'Nuevo ingreso',
  },
    {
    id: 'chanclas-negras',
    name: 'Chanclas acolchadas',
    category: 'Calzado',
    categoryId: 'calzado',
    subcategory: 'Chanclas',
    price: 0,
    sizes: ['35 Negra', '39 Negra'],
    image: '/assets/chanclas/Negras.jpeg',
    visualType: 'slide-sandal',
    editionNote: 'Nuevo ingreso',
  },


  // Ropa Interior

  {
    id: 'interior-1',
    name: 'Bóxer c/u',
    category: 'Ropa Interior',
    categoryId: 'interior',
    subcategory: 'Hombre',
    price: 0,
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/interior/i1.jpeg',
    visualType: 'underwear-pack',
  },
  {
    id: 'interior-2',
    name: 'Medias',
    category: 'Ropa Interior',
    categoryId: 'interior',
    subcategory: 'Medias',
    price: 0,
    sizes: ['Bunny', 'Adidas', 'Nike'],
    image: '/assets/interior/m1.jpeg',
    visualType: 'underwear-pack',
  },



  // Accesorios-gorras

  {
    id: 'gorra-1',
    name: 'gorra 1',
    category: 'Accesorios',
    categoryId: 'accesorios',
    subcategory: 'Gorras',
    price: 0,
    sizes: ['Unica'],
    image: '/assets/gorras/g1.jpeg',
    visualType: 'underwear-pack',
  },
  {
    id: 'gorra-2',
    name: 'gorra 2',
    category: 'Accesorios',
    categoryId: 'accesorios',
    subcategory: 'Gorras',
    price: 0,
    sizes: ['Unica'],
    image: '/assets/gorras/g2.jpeg',
    visualType: 'underwear-pack',
  },
  {
    id: 'gorra-3',
    name: 'gorra 3',
    category: 'Accesorios',
    categoryId: 'accesorios',
    subcategory: 'Gorras',
    price: 0,
    sizes: ['Unica'],
    image: '/assets/gorras/g3.jpeg',
    visualType: 'underwear-pack',
  },
  {
    id: 'gorra-4',
    name: 'gorra 4',
    category: 'Accesorios',
    categoryId: 'accesorios',
    subcategory: 'Gorras',
    price: 0,
    sizes: ['Unica'],
    image: '/assets/gorras/g4.jpeg',
    visualType: 'underwear-pack',
  },
  {
    id: 'gorra-5',
    name: 'gorra 5',
    category: 'Accesorios',
    categoryId: 'accesorios',
    subcategory: 'Gorras',
    price: 0,
    sizes: ['Unica'],
    image: '/assets/gorras/g5.jpeg',
    visualType: 'underwear-pack',
  },
  {
    id: 'gorra-6',
    name: 'gorra 5',
    category: 'Accesorios',
    categoryId: 'accesorios',
    subcategory: 'Gorras',
    price: 0,
    sizes: ['Unica'],
    image: '/assets/gorras/g6.jpeg',
    visualType: 'underwear-pack',
  },
  {
    id: 'gorra-7',
    name: 'gorra 5',
    category: 'Accesorios',
    categoryId: 'accesorios',
    subcategory: 'Gorras',
    price: 0,
    sizes: ['Unica'],
    image: '/assets/gorras/g7.jpeg',
    visualType: 'underwear-pack',
  },

];








// comingSoon: false en Mujer o Accesorios, define sus subcategories (o agrega un nuevo objeto si es una categoría nueva).
// add MainCategoryId, SubCategory, Product (category y categoryId) y buildCatalogUrl. add at least a product with that categoryId inside PRODUCTS.

// src/components/CatalogSection.tsx
// add id (ej. 'mujer' o 'accesorios') al tipo ActiveCategoryKey y al arreglo categoryTabs para que aparezca la pestaña en el selector del catálogo.

// src/App.tsx
// Include the new id dentro de VALID_CATEGORIES (y las subcategorías nuevas en VALID_SUBCATEGORIES) para que la URL las reconozca al abrir esa categoría.

// (En src/components/CategoriesSection.tsx también se usa la lista 'hombre' | 'nino' | 'calzado' al filtrar los bloques activos, así que amplía ese tipo si agregas otro id.)