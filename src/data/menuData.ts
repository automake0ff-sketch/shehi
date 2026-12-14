import { MenuCategory, MenuItem } from '../types/menu';

export const MENU_CATEGORIES: MenuCategory[] = [
  'Hamburguesas',
  'Sándwiches',
  'Acompañamientos y Salsas',
  'Repostería y Postres',
  'Bebidas',
];

/**
 * Datos estrictamente alineados con las fuentes verificables disponibles.
 * Ningún precio, ingrediente no confirmado o nombre inventado se presenta como oficial.
 * Ver PENDIENTE_VALIDACION.md para el detalle de las 10 páginas fotográficas de la carta.
 */
export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'hamburguesas-personalizables',
    name: 'Hamburguesas personalizables',
    category: 'Hamburguesas',
    description:
      'Hamburguesas elaboradas al momento según preferencias. Las fuentes consultadas confirman opciones con carne, alternativa vegetariana/vegana y salsas de la casa.',
    ingredients: [],
    ingredientsConfirmed: false,
    price: null,
    priceConfirmed: false,
    variants: [],
    variantsConfirmed: false,
    sizes: [],
    sizesConfirmed: false,
    confirmedOptions: [
      'Opción vegetariana / vegana (mencionada en reseñas verificadas)',
      'Salsa Chechi (mencionada en reseñas verificadas)',
    ],
    image: '/images/hero-burger.jpg',
    imageAlt: 'Imagen ilustrativa temporal de hamburguesa artesanal (no fotografía oficial del restaurante)',
    isTemporaryVisual: true,
    validationNote:
      'Nombre comercial exacto en carta, lista completa de ingredientes, variantes y precio pendientes de validar en las páginas 1–10.',
  },
  {
    id: 'hamburguesa-del-mes',
    name: 'Hamburguesa del mes',
    category: 'Hamburguesas',
    description:
      'Propuesta especial que varía mensualmente según elaboración de cocina. Mencionada de forma recurrente por clientes en la ficha de referencia.',
    ingredients: [],
    ingredientsConfirmed: false,
    price: null,
    priceConfirmed: false,
    variants: [],
    variantsConfirmed: false,
    sizes: [],
    sizesConfirmed: false,
    confirmedOptions: [],
    image: '/images/burger-maple.jpg',
    imageAlt: 'Imagen ilustrativa temporal de hamburguesa especial (no fotografía oficial del restaurante)',
    isTemporaryVisual: true,
    validationNote:
      'Receta vigente del mes, ingredientes exactos y precio pendientes de confirmar con el local o en @chechiscocina.',
  },
  {
    id: 'grilled-cheese-sandwiches',
    name: 'Grilled cheese sándwiches',
    category: 'Sándwiches',
    description:
      'Sándwiches calientes de queso fundido a la plancha mencionados expresamente en reseñas de la ficha de referencia.',
    ingredients: [],
    ingredientsConfirmed: false,
    price: null,
    priceConfirmed: false,
    variants: [],
    variantsConfirmed: false,
    sizes: [],
    sizesConfirmed: false,
    confirmedOptions: [],
    image: '/images/cheese-closeup.jpg',
    imageAlt: 'Imagen ilustrativa temporal de queso fundido (no fotografía oficial del restaurante)',
    isTemporaryVisual: true,
    validationNote:
      'Variantes de pan y quesos, ingredientes adicionales y precio pendientes de validar en carta.',
  },
  {
    id: 'patatas-fritas',
    name: 'Patatas fritas',
    category: 'Acompañamientos y Salsas',
    description:
      'Patatas fritas crujientes servidas como acompañamiento, mencionadas repetidamente en las reseñas de clientes.',
    ingredients: [],
    ingredientsConfirmed: false,
    price: null,
    priceConfirmed: false,
    variants: [],
    variantsConfirmed: false,
    sizes: [],
    sizesConfirmed: false,
    confirmedOptions: [],
    image: '/images/poutine-fries.jpg',
    imageAlt: 'Imagen ilustrativa temporal de patatas fritas (no fotografía oficial del restaurante)',
    isTemporaryVisual: true,
    validationNote:
      'Formatos, raciones, posibles salsas y precio pendientes de validar en carta.',
  },
  {
    id: 'salsa-chechi',
    name: 'Salsa Chechi',
    category: 'Acompañamientos y Salsas',
    description:
      'Salsa propia de la casa citada en reseñas para acompañar hamburguesas y elaboraciones.',
    ingredients: [],
    ingredientsConfirmed: false,
    price: null,
    priceConfirmed: false,
    variants: [],
    variantsConfirmed: false,
    sizes: [],
    sizesConfirmed: false,
    confirmedOptions: [],
    image: '/images/burger-smash.jpg',
    imageAlt: 'Imagen ilustrativa temporal de salsa en hamburguesa (no fotografía oficial del restaurante)',
    isTemporaryVisual: true,
    validationNote:
      'Composición exacta y precio como extra individual pendientes de validar en carta.',
  },
  {
    id: 'galletas-caseras',
    name: 'Galletas caseras',
    category: 'Repostería y Postres',
    description:
      'Repostería artesanal del local citada en opiniones verificadas de clientes.',
    ingredients: [],
    ingredientsConfirmed: false,
    price: null,
    priceConfirmed: false,
    variants: [],
    variantsConfirmed: false,
    sizes: [],
    sizesConfirmed: false,
    confirmedOptions: [],
    image: '/images/artisan-dessert.jpg',
    imageAlt: 'Imagen ilustrativa temporal de repostería artesanal (no fotografía oficial del restaurante)',
    isTemporaryVisual: true,
    validationNote:
      'Sabores disponibles, unidades y precio pendientes de validar en carta.',
  },
  {
    id: 'cerveza-y-bebidas',
    name: 'Cerveza y bebidas',
    category: 'Bebidas',
    description:
      'Selección de bebidas del establecimiento (cerveza fría mencionada en reseñas de clientes).',
    ingredients: [],
    ingredientsConfirmed: false,
    price: null,
    priceConfirmed: false,
    variants: [],
    variantsConfirmed: false,
    sizes: [],
    sizesConfirmed: false,
    confirmedOptions: [],
    image: '/images/craft-drink.svg',
    imageAlt: 'Ilustración temporal de bebida fría (no fotografía oficial del restaurante)',
    isTemporaryVisual: true,
    validationNote:
      'Listado completo de bebidas, formatos y precios pendientes de validar en las páginas de la carta.',
  },
];

export const MENU_PAGES_STATUS = Array.from({ length: 10 }, (_, idx) => ({
  page: idx + 1,
  label: `Página ${idx + 1} de 10`,
  status: 'Pendiente de validar',
  reason: 'Imagen externa inaccesible (HTTP 403 Forbidden en caché de fuente)',
}));
