export type MainCategoryId = 'hombre' | 'nino' | 'calzado' | 'mujer' | 'accesorios';

export type SubCategory =
  | 'Camisetas'
  | 'Camisas'
  | 'Bermudas'
  | 'Ropa interior'
  | 'Chanclas';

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
  category: 'Hombre' | 'Niño' | 'Calzado';
  categoryId: 'hombre' | 'nino' | 'calzado';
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
  category?: 'hombre' | 'nino' | 'calzado',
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
    subcategories: ['Camisetas', 'Camisas', 'Bermudas', 'Ropa interior'],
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
    comingSoon: true,
    subcategories: [],
    summary: 'Cápsula femenina en desarrollo.',
  },
  {
    id: 'accesorios',
    name: 'Accesorios',
    comingSoon: true,
    subcategories: [],
    summary: 'Gorras, medias y marroquinería urbana en camino.',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'camisa-hombre-jordan',
    name: 'Camiseta Oversize Air Jordan',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisetas',
    price: 95000,
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/camisetas/c1.png',
    visualType: 'tee-airmail',
    editionNote: 'Edición destacada',
  },
  {
    id: 'camisa-',
    name: 'Camisa tipo polo',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Camisas',
    price: 135000,
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/camisas/c1.png',
    visualType: 'shirt-cuban',
  },
  {
    id: 'camiseta-negra',
    name: 'Camiseta Oversize Negra',
    category: 'Hombre',        
    categoryId: 'hombre',    
    subcategory: 'Camisetas', 
    price: 85000,             
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/camisetas/c12.jpeg', 
    visualType: 'tee-airmail',
    editionNote: 'Nuevo',     
  },
  {
    id: 'bermuda-b1',
    name: 'modelo 1',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Bermudas',
    price: 120000,
    sizes: ['28', '30', '32', '34'],
    image: '/assets/bermudas/b1.jfif', 
    visualType: 'bermuda-cargo',
  },
  {
    id: 'interior-i1',
    name: 'Paquete Bóxer x3',
    category: 'Hombre',
    categoryId: 'hombre',
    subcategory: 'Ropa interior',
    price: 78000,
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/interior/i1.jpeg', 
    visualType: 'underwear-pack',
  },





  
  {
    id: 'camisa-nino-1',
    name: 'Camiseta Junior Graphic RB',
    category: 'Niño',
    categoryId: 'nino',
    subcategory: 'Camisetas',
    price: 65000,
    sizes: ['6', '8', '10', '12'],
    image: '/assets/nino/c1.jpeg', 
    visualType: 'kids-tee',
  },

  {
    id: 'bermuda-nino-1',
    name: 'Bermuda Junior French Terry',
    category: 'Niño',
    categoryId: 'nino',
    subcategory: 'Bermudas',
    price: 72000,
    sizes: ['6', '8', '10', '12'],
    image: '/assets/nino/b1.jpeg', 
    visualType: 'kids-bermuda',
  },
  
  
  
  
  {
    id: 'chanclas-azules',
    name: 'Chanclas Azules',
    category: 'Calzado',
    categoryId: 'calzado',
    subcategory: 'Chanclas',
    price: 75000,
    sizes: ['38', '40', '42', '44'],
    image: '/assets/chanclas/Azules.jpeg',
    visualType: 'slide-sandal',
    editionNote: 'Nuevo ingreso',
  },
    {
    id: 'chanclas-negras',
    name: 'Chanclas negras',
    category: 'Calzado',
    categoryId: 'calzado',
    subcategory: 'Chanclas',
    price: 75000,
    sizes: ['38', '40', '42', '44'],
    image: '/assets/chanclas/Negras.jpeg',
    visualType: 'slide-sandal',
    editionNote: 'Nuevo ingreso',
  },
];








// comingSoon: false en Mujer o Accesorios, define sus subcategories (o agrega un nuevo objeto si es una categoría nueva).
// add MainCategoryId, SubCategory, Product (category y categoryId) y buildCatalogUrl. add at least a product with that categoryId inside PRODUCTS.

// src/components/CatalogSection.tsx
// add id (ej. 'mujer' o 'accesorios') al tipo ActiveCategoryKey y al arreglo categoryTabs para que aparezca la pestaña en el selector del catálogo.

// src/App.tsx
// Include the new id dentro de VALID_CATEGORIES (y las subcategorías nuevas en VALID_SUBCATEGORIES) para que la URL las reconozca al abrir esa categoría.

// (En src/components/CategoriesSection.tsx también se usa la lista 'hombre' | 'nino' | 'calzado' al filtrar los bloques activos, así que amplía ese tipo si agregas otro id.)
