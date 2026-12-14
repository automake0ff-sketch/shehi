import { RESTAURANT_CONFIG } from '../config/restaurantConfig';
import { CartItem } from '../types/menu';
import { formatEuro, sanitizePhoneDigits } from './format';

export function buildWhatsAppOrderMessage(
  items: CartItem[],
  orderNotes: string,
  verifiedSubtotal: number | null
): string {
  const lines = items.map((item) => {
    const priceText =
      item.priceConfirmed && item.unitPrice !== null
        ? formatEuro(item.unitPrice * item.quantity)
        : 'Precio pendiente de confirmar';
    const optionText = item.selectedOption ? `\n  Opción: ${item.selectedOption}` : '';
    const notesText = item.notes ? `\n  Nota: ${item.notes}` : '';
    return `- ${item.name} x${item.quantity} (${priceText})${optionText}${notesText}`;
  });

  const totalLine =
    verifiedSubtotal !== null
      ? `Total verificado: ${formatEuro(verifiedSubtotal)}`
      : 'Total: Pendiente de confirmar precios por el restaurante';

  const generalNotes = orderNotes.trim()
    ? `\n\nObservaciones generales:\n${orderNotes.trim()}`
    : '';

  return `Hola ${RESTAURANT_CONFIG.fullName}, me gustaría consultar disponibilidad para el siguiente pedido:

${lines.join('\n')}

${totalLine}${generalNotes}

Quedo a la espera de vuestra confirmación sobre disponibilidad y condiciones del pedido.`;
}

export function getWhatsAppOrderUrl(message: string): string | null {
  if (!RESTAURANT_CONFIG.whatsappEnabled) {
    return null;
  }
  const digits = sanitizePhoneDigits(RESTAURANT_CONFIG.whatsappPhone);
  if (!digits || digits.length < 7) {
    return null;
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
