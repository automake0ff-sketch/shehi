export const WHATSAPP_ENABLED = false;
export const WHATSAPP_PHONE = '';

export const RESTAURANT_CONFIG = {
  brandName: "Chechi's",
  fullName: "Chechi's Cocina Canadiense",
  subtitle: 'Cocina canadiense en Sevilla',
  addressLine1: 'Calle Llerena 2, acceso 6',
  postalCodeCity: '41008 Sevilla',
  fullAddress: 'Calle Llerena 2, acceso 6, 41008 Sevilla',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Calle+Llerena+2+acceso+6+41008+Sevilla',
  instagramUrl: 'https://www.instagram.com/chechiscocina/',
  instagramHandle: '@chechiscocina',
  menuReferenceUrl:
    'https://restaurantes-cerca-de-mi.es/f/chechi-s-cocina-canadiense-424569/menu/',
  whatsappEnabled: WHATSAPP_ENABLED,
  whatsappPhone: WHATSAPP_PHONE,
  whatsappDisabledNotice: 'Pedidos por WhatsApp próximamente',
} as const;
