import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  X,
  Trash2,
  Minus,
  Plus,
  ShoppingBag,
  MessageCircle,
  AlertCircle,
  Copy,
  Check,
} from 'lucide-react';
import { RESTAURANT_CONFIG } from '../config/restaurantConfig';
import { useCart } from '../context/CartContext';
import { formatEuro } from '../utils/format';
import { buildWhatsAppOrderMessage, getWhatsAppOrderUrl } from '../utils/whatsapp';

export const CartDrawer: React.FC = () => {
  const {
    items,
    orderNotes,
    isCartOpen,
    totalItems,
    hasUnverifiedPrices,
    verifiedSubtotal,
    setCartOpen,
    setOrderNotes,
    updateQuantity,
    removeItem,
    updateItemNotes,
    clearCart,
    showToast,
  } = useCart();

  const [copiedSummary, setCopiedSummary] = useState(false);

  const preparedMessage = useMemo(
    () => buildWhatsAppOrderMessage(items, orderNotes, verifiedSubtotal),
    [items, orderNotes, verifiedSubtotal]
  );

  const whatsappUrl = getWhatsAppOrderUrl(preparedMessage);

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopiedSummary(true);
      showToast('Resumen del pedido copiado');
      window.setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      showToast('No se pudo copiar automáticamente');
    }
  };

  const handleContinueWhatsApp = () => {
    if (!whatsappUrl) return;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Resumen de pedido"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-[#1F1815]/60 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="relative z-10 w-full max-w-md bg-[#F6EFE4] border-l border-[#75452F]/20 h-full flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-[#75452F]/15 flex items-center justify-between bg-[#EDE2D2]/80">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#7A1E24]" />
                <h2 className="font-display text-2xl font-bold text-[#1F1815]">
                  Tu Pedido ({totalItems})
                </h2>
              </div>
              <div className="flex items-center gap-2">
                {items.length > 0 && (
                  <button
                    type="button"
                    onClick={clearCart}
                    className="text-xs font-medium text-[#5A463B] hover:text-[#7A1E24] cursor-pointer"
                  >
                    Vaciar
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setCartOpen(false)}
                  aria-label="Cerrar carrito"
                  className="w-9 h-9 rounded-full bg-[#F6EFE4] border border-[#75452F]/20 text-[#1F1815] flex items-center justify-center hover:bg-[#7A1E24] hover:text-[#F6EFE4] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#EDE2D2] border border-[#75452F]/20 flex items-center justify-center">
                    <ShoppingBag className="w-6 h-6 text-[#7A1E24]" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-display text-2xl font-bold text-[#1F1815]">
                      Tu carrito está vacío
                    </p>
                    <p className="text-sm text-[#5A463B] max-w-xs">
                      Explora nuestra carta y añade productos para preparar tu selección.
                    </p>
                  </div>
                  <a
                    href="#carta"
                    onClick={() => setCartOpen(false)}
                    className="px-5 py-2.5 rounded-xl bg-[#7A1E24] text-[#F6EFE4] text-sm font-semibold"
                  >
                    Ir a la carta
                  </a>
                </div>
              ) : (
                <>
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 rounded-2xl bg-[#EDE2D2]/80 border border-[#75452F]/20 space-y-3"
                    >
                      <div className="flex gap-3">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 rounded-xl object-cover shrink-0 border border-[#75452F]/15"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-semibold text-sm text-[#1F1815] leading-snug">
                              {item.name}
                            </h3>
                            <button
                              type="button"
                              onClick={() => removeItem(item.id)}
                              aria-label={`Eliminar ${item.name}`}
                              className="text-[#5A463B] hover:text-[#7A1E24] transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          {item.selectedOption && (
                            <p className="text-xs text-[#7A1E24] font-medium mt-0.5">
                              {item.selectedOption}
                            </p>
                          )}

                          <p className="text-xs font-semibold text-[#5A463B] mt-1">
                            {item.priceConfirmed && item.unitPrice !== null
                              ? formatEuro(item.unitPrice * item.quantity)
                              : 'Precio pendiente de validar'}
                          </p>
                        </div>
                      </div>

                      <input
                        type="text"
                        value={item.notes}
                        onChange={(e) => updateItemNotes(item.id, e.target.value)}
                        placeholder="Nota para este producto..."
                        aria-label={`Nota para ${item.name}`}
                        className="w-full px-3 py-1.5 rounded-lg bg-[#F6EFE4] border border-[#75452F]/20 text-xs text-[#1F1815] placeholder:text-[#5A463B]/65 focus:outline-none focus:border-[#7A1E24]"
                      />

                      <div className="flex items-center justify-between">
                        <div className="inline-flex items-center gap-1.5 bg-[#F6EFE4] border border-[#75452F]/20 rounded-lg p-1">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, -1)}
                            aria-label="Disminuir cantidad"
                            className="w-7 h-7 rounded flex items-center justify-center hover:bg-[#EDE2D2] text-[#1F1815] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-6 text-center text-xs font-bold tabular-nums text-[#1F1815]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, 1)}
                            aria-label="Aumentar cantidad"
                            className="w-7 h-7 rounded flex items-center justify-center hover:bg-[#EDE2D2] text-[#1F1815] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* General Order Notes */}
                  <div className="pt-2">
                    <label
                      htmlFor="general-order-notes"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#5A463B] mb-1.5"
                    >
                      Notas generales del pedido
                    </label>
                    <textarea
                      id="general-order-notes"
                      rows={2}
                      value={orderNotes}
                      onChange={(e) => setOrderNotes(e.target.value)}
                      placeholder="Alergias, intolerancias o comentarios..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#EDE2D2]/60 border border-[#75452F]/20 text-xs sm:text-sm text-[#1F1815] placeholder:text-[#5A463B]/65 focus:outline-none focus:border-[#7A1E24]"
                    />
                  </div>
                </>
              )}
            </div>

            {/* Footer Totals & WhatsApp Status */}
            {items.length > 0 && (
              <div className="p-5 bg-[#EDE2D2] border-t border-[#75452F]/20 space-y-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#5A463B]">
                    <span>Productos seleccionados</span>
                    <span className="font-semibold tabular-nums">{totalItems}</span>
                  </div>
                  <div className="flex justify-between items-baseline pt-2 border-t border-[#75452F]/15">
                    <span className="font-semibold text-[#1F1815]">Total</span>
                    {!hasUnverifiedPrices && verifiedSubtotal !== null ? (
                      <span className="font-display text-2xl font-bold text-[#1F1815] tabular-nums">
                        {formatEuro(verifiedSubtotal)}
                      </span>
                    ) : (
                      <span className="text-xs font-semibold text-[#7A1E24] text-right">
                        Pendiente de confirmar precios con el local
                      </span>
                    )}
                  </div>
                </div>

                {/* WhatsApp Disabled vs Enabled Architecture */}
                {!whatsappUrl ? (
                  <div className="p-3.5 rounded-2xl bg-[#F6EFE4] border border-[#75452F]/25 space-y-2.5">
                    <div className="flex items-start gap-2 text-xs text-[#1F1815]">
                      <AlertCircle className="w-4 h-4 text-[#7A1E24] shrink-0 mt-0.5" />
                      <div>
                        <strong className="block">{RESTAURANT_CONFIG.whatsappDisabledNotice}</strong>
                        <span className="text-[#5A463B] block mt-0.5">
                          El envío directo se habilitará cuando el restaurante facilite su número oficial de WhatsApp. Puedes conservar tu selección o copiar el resumen.
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#1F1815] hover:bg-[#7A1E24] text-[#F6EFE4] text-xs font-semibold transition-colors cursor-pointer"
                    >
                      {copiedSummary ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedSummary ? 'Resumen copiado' : 'Copiar resumen preparado'}</span>
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <button
                      type="button"
                      onClick={handleContinueWhatsApp}
                      className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-2xl bg-[#7A1E24] hover:bg-[#5E151A] text-[#F6EFE4] text-sm font-semibold shadow-md transition-all cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Continuar por WhatsApp</span>
                    </button>
                    <p className="text-[11px] text-center text-[#5A463B]">
                      El pedido queda pendiente hasta que el restaurante confirme disponibilidad y condiciones.
                    </p>
                  </div>
                )}
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
