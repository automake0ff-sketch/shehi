export type MenuCategory =
  | 'Hamburguesas'
  | 'Especialidades'
  | 'Entrantes'
  | 'Patatas y acompañamientos'
  | 'Bebidas'
  | 'Postres';

export type AvailabilityStatus = 'available' | 'sold_out' | 'pending';

export interface HourEntry {
  id: string;
  label: string;
  hours: string;
  confirmed: boolean;
}

export interface BusinessConfig {
  name: string;
  subtitle: string;
  address: string;
  city: string;
  mapsUrl: string;
  instagramUrl: string;
  instagramHandle: string;
  whatsappNumber: string; // Digits only with country code e.g. 34600000000. Empty = Demo pending mode
  whatsappConfirmed: boolean;
  pickupEnabled: boolean;
  pickupConfirmed: boolean;
  deliveryEnabled: boolean;
  deliveryConfirmed: boolean;
  paymentMethods: string[];
  paymentConfirmed: boolean;
  hours: HourEntry[];
  reservationNote: string;
  openWeekdays: number[]; // 0=Sun, 1=Mon...6=Sat
  reservationSlots: string[];
  demoBannerText: string;
}

export interface ExtraOption {
  id: string;
  name: string;
  price: number;
  available: boolean;
  pendingConfirmation: boolean;
}

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  ingredients: string[];
  removableIngredients: string[];
  allowIngredientRemoval: boolean;
  price: number | null; // null = pendiente de confirmar
  priceConfirmed: boolean;
  availability: AvailabilityStatus;
  image: string;
  isProvisionalImage: boolean;
  customizable: boolean;
  featured?: boolean;
  badge?: string;
  extras: ExtraOption[];
}

export type BuilderStepKey = 'base' | 'ingredients' | 'cheese' | 'sauces' | 'extras';

export interface BuilderOption {
  id: string;
  step: BuilderStepKey;
  name: string;
  subtitle: string;
  priceDelta: number;
  available: boolean;
  pendingConfirmation: boolean;
  colorHex: string;
  accentHex?: string;
  layerShape:
    | 'bun-brioche'
    | 'bun-potato'
    | 'bun-pretzel'
    | 'patty-beef'
    | 'patty-chicken'
    | 'patty-veggie'
    | 'lettuce'
    | 'tomato'
    | 'onion'
    | 'pickles'
    | 'cheese-cheddar'
    | 'cheese-aged'
    | 'cheese-curds'
    | 'sauce-maple'
    | 'sauce-house'
    | 'sauce-gravy'
    | 'extra-bacon'
    | 'extra-caramel-onion'
    | 'extra-double-patty';
}

export interface BuilderState {
  selectedBunId: string;
  selectedPattyId: string;
  selectedIngredientIds: string[];
  selectedCheeseId: string | null;
  selectedSauceIds: string[];
  selectedExtraIds: string[];
  customName: string;
  observations: string;
}

export interface CartItem {
  id: string;
  sourceType: 'menu' | 'custom_burger';
  menuItemId?: string;
  name: string;
  image: string;
  isProvisionalImage: boolean;
  unitBasePrice: number | null;
  extrasPrice: number;
  quantity: number;
  selectedIngredients: string[];
  removedIngredients: string[];
  selectedExtras: { id: string; name: string; price: number }[];
  observations: string;
  hasPendingPrice: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  tag: string;
  image: string;
  isProvisionalImage: boolean;
  aspect: 'tall' | 'wide' | 'square';
}

export interface AppConfigState {
  business: BusinessConfig;
  categories: MenuCategory[];
  menuItems: MenuItem[];
  builderOptions: BuilderOption[];
  galleryItems: GalleryItem[];
}
