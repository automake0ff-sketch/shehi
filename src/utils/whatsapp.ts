import { CartItem } from '../types/chechis';
import { formatEuro, sanitizePhoneDigits } from './format';

export interface OrderCheckoutData {
  customerName: string;
  customerPhone: string;
  modality: 'pickup' | 'delivery';
  desiredTime: string;
  address: string;
  observations: string;
  paymentMethod: string;
}

export interface ReservationFormData {
  name: string;
  phone: string;
  guests: number;
  date: string;
  time: string;
  observations: string;
}

export function buildOrderWhatsAppMessage(
  items: CartItem[],
  checkout: OrderCheckoutData,
  subtotalBase: number,
  extrasTotal: number,
  grandTotal: number,
  hasPendingPrices: boolean,
  modalityLabel: string,
  paymentConfirmed: boolean
): string {
  const itemLines = items
    .map((item) => {
      const unitTotal = (item.unitBasePrice ?? 0) + item.extrasPrice;
      const lineTotal = item.hasPendingPrice ? 'Precio por confirmar' : formatEuro(unitTotal * item.quantity);
      const selectedStr =
        item.selectedIngredients.length > 0 ? item.selectedIngredients.join(', ') : 'Estándar de la casa';
      const removedStr =
        item.removedIngredients.length > 0 ? `\n  Sin: ${item.removedIngredients.join(', ')}` : '';
      const extrasStr =
        item.selectedExtras.length > 0
          ? item.selectedExtras.map((e) => `${e.name} (+${formatEuro(e.price)})`).join(', ')
          : 'Ninguno';
      const obsStr = item.observations.trim() ? item.observations.trim() : 'Sin observaciones';

      return `- ${item.name} (${lineTotal})
- Cantidad: ${item.quantity}
- Ingredientes seleccionados: ${selectedStr}${removedStr}
- Extras: ${extrasStr}
- Observaciones: ${obsStr}`;
    })
    .join('\n\n');

  const addressLine =
    checkout.modality === 'delivery' && checkout.address.trim()
      ? `\nDirección de entrega: ${checkout.address.trim()}`
      : '';

  const paymentLine =
    paymentConfirmed && checkout.paymentMethod
      ? `\nMétodo de pago preferido: ${checkout.paymentMethod}`
      : '\nMétodo de pago: Pendiente de confirmar con el establecimiento';

  const generalObs = checkout.observations.trim()
    ? `\nNotas generales: ${checkout.observations.trim()}`
    : '';

  const pendingNote = hasPendingPrices
    ? ' (algunos productos tienen precio pendiente de confirmar)'
    : '';

  return `Hola Chechi's. Quiero realizar el siguiente pedido:

CLIENTE:
Nombre: ${checkout.customerName.trim()}
Teléfono: ${checkout.customerPhone.trim()}

PEDIDO:
${itemLines}

RESUMEN:
Subtotal: ${formatEuro(subtotalBase)}
Extras: ${formatEuro(extrasTotal)}
TOTAL: ${formatEuro(grandTotal)}${pendingNote}

MODALIDAD:
${modalityLabel}${addressLine}${paymentLine}${generalObs}

HORA DESEADA:
${checkout.desiredTime}

Por favor, confirmad disponibilidad y aceptación del pedido.`;
}

export function buildReservationWhatsAppMessage(form: ReservationFormData): string {
  const obs = form.observations.trim() ? form.observations.trim() : 'Sin observaciones';
  return `Hola Chechi's, me gustaría solicitar una reserva.

Nombre: ${form.name.trim()}
Teléfono: ${form.phone.trim()}
Fecha: ${form.date}
Hora: ${form.time}
Comensales: ${form.guests}
Observaciones: ${obs}

¿Podéis confirmarme la disponibilidad?`;
}

export function buildWhatsAppUrl(phoneNumber: string, message: string): string | null {
  const digits = sanitizePhoneDigits(phoneNumber);
  if (!digits || digits.length < 7) {
    return null;
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
