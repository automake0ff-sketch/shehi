export type MenuCategory =
  | 'Hamburguesas'
  | 'Sándwiches'
  | 'Acompañamientos y Salsas'
  | 'Repostería y Postres'
  | 'Bebidas';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  ingredients: string[];
  ingredientsConfirmed: boolean;
  price: number | null; // null cuando el precio no está verificado en la carta
  priceConfirmed: boolean;
  variants: string[];
  variantsConfirmed: boolean;
  sizes: string[];
  sizesConfirmed: boolean;
  confirmedOptions: string[]; // Solo opciones expresamente mencionadas en fuentes
  image: string;
  imageAlt: string;
  isTemporaryVisual: boolean;
  validationNote: string;
}

export interface CartItem {
  id: string;
  menuItemId: string;
  name: string;
  image: string;
  isTemporaryVisual: boolean;
  unitPrice: number | null;
  priceConfirmed: boolean;
  quantity: number;
  selectedOption?: string;
  notes: string;
}
