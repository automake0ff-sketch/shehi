import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Trash2, Minus, Plus, ShoppingBag, ArrowRight, AlertCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatEuro } from '../utils/format';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    cartCount,
    cartSubtotalBase,
    cartExtrasTotal,
    cartGrandTotal,
    cartHasPendingPrice,
    isCartOpen,
    setCartOpen,
    setCheckoutOpen,
    updateCartQuantity,
    removeFromCart,
    updateCartItemObservations,
    clearCart,
  } = useStore();

  const handleCheckout = () => {
    setCartOpen(false);
    setCheckoutOpen(true);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="relative z-10 w-full max-w-md bg-[#141110] border-l border-[#F5EBDD]/15 h-full flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-[#F5EBDD]/12 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#B52B26]" />
                <h2 className="font-display text-2xl font-bold uppercase text-[#F5EBDD]">
                  Tu Pedido ({cartCount})
                </h2>
              </div>
              <div className="flex items-center gap-2">
                {cart.length > 0 && (
                  <button
                    type="button"
                    onClick={clearCart}
                    className="text-xs text-[#F5EBDD]/55 hover:text-[#B52B26] transition-colors cursor-pointer"
                  >
                    Vaciar
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setCartOpen(false)}
                  aria-label="Cerrar carrito"
                  className="w-9 h-9 rounded-full bg-[#1E1916] text-[#F5EBDD] flex items-center justify-center hover:bg-[#B52B26] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-[#1E1916] border border-[#F5EBDD]/10 flex items-center justify-center">
                    <ShoppingBag className="w-7 h-7 text-[#F5EBDD]/40" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-display text-2xl uppercase text-[#F5EBDD]">
                      Tu carrito está vacío
                    </p>
                    <p className="text-sm text-[#F5EBDD]/60 max-w-xs">
                      Explora la carta o diseña tu propia hamburguesa artesanal en el configurador 3D.
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                    <a
                      href="#carta"
                      onClick={() => setCartOpen(false)}
                      className="px-5 py-2.5 rounded-xl bg-[#B52B26] text-white text-sm font-semibold"
                    >
                      Ver la Carta
                    </a>
                    <a
                      href="#builder"
                      onClick={() => setCartOpen(false)}
                      className="px-5 py-2.5 rounded-xl bg-[#1E1916] border border-[#F5EBDD]/15 text-[#F5EBDD] text-sm font-semibold"
                    >
                      Crea tu Burger
                    </a>
                  </div>
                </div>
              ) : (
                cart.map((item) => {
                  const unitTotal = (item.unitBasePrice ?? 0) + item.extrasPrice;
                  return (
                    <div
                      key={item.id}
                      className="p-4 rounded-2xl bg-[#1A1614] border border-[#F5EBDD]/12 space-y-3"
                    >
                      <div className="flex gap-3">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 rounded-xl object-cover shrink-0 border border-[#F5EBDD]/10"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-semibold text-sm text-[#F5EBDD] leading-snug">
                              {item.name}
                            </h3>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.id)}
                              aria-label="Eliminar producto"
                              className="text-[#F5EBDD]/40 hover:text-[#B52B26] transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <p className="text-xs text-[#F5EBDD]/60 mt-1 line-clamp-2">
                            {item.selectedIngredients.join(', ')}
                          </p>
                          {item.removedIngredients.length > 0 && (
                            <p className="text-[11px] text-[#B52B26] mt-0.5">
                              Sin: {item.removedIngredients.join(', ')}
                            </p>
                          )}
                          {item.selectedExtras.length > 0 && (
                            <p className="text-[11px] text-[#F2A922] mt-0.5">
                              Extras: {item.selectedExtras.map((e) => e.name).join(', ')}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Inline Observation Input */}
                      <input
                        type="text"
                        value={item.observations}
                        onChange={(e) => updateCartItemObservations(item.id, e.target.value)}
                        placeholder="Añadir observación para este plato..."
                        className="w-full px-3 py-1.5 rounded-lg bg-[#111111] border border-[#F5EBDD]/10 text-xs text-[#F5EBDD] placeholder:text-[#F5EBDD]/35 focus:outline-none focus:border-[#B52B26]"
                      />

                      <div className="flex items-center justify-between pt-1">
                        <div className="inline-flex items-center gap-2 bg-[#111111] border border-[#F5EBDD]/12 rounded-lg p-1">
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.id, -1)}
                            className="w-7 h-7 rounded flex items-center justify-center hover:bg-[#F5EBDD]/10 cursor-pointer"
                            aria-label="Disminuir cantidad"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-5 text-center text-xs font-bold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.id, 1)}
                            className="w-7 h-7 rounded flex items-center justify-center hover:bg-[#F5EBDD]/10 cursor-pointer"
                            aria-label="Aumentar cantidad"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="text-right">
                          <span className="font-display text-lg font-bold text-[#F5EBDD] tabular-nums">
                            {item.unitBasePrice === null
                              ? 'Por confirmar'
                              : formatEuro(unitTotal * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer Totals & Checkout CTA */}
            {cart.length > 0 && (
              <div className="p-5 bg-[#181412] border-t border-[#F5EBDD]/15 space-y-4">
                {cartHasPendingPrice && (
                  <div className="flex items-start gap-2 text-[11px] text-[#F5EBDD]/75 bg-[#111111] p-2.5 rounded-xl border border-[#75452F]/40">
                    <AlertCircle className="w-4 h-4 text-[#F2A922] shrink-0 mt-0.5" />
                    <span>
                      Tu pedido incluye precios demo o pendientes de confirmar por Chechi&apos;s al recibir el WhatsApp.
                    </span>
                  </div>
                )}

                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#F5EBDD]/70">
                    <span>Subtotal base</span>
                    <span className="tabular-nums">{formatEuro(cartSubtotalBase)}</span>
                  </div>
                  <div className="flex justify-between text-[#F5EBDD]/70">
                    <span>Suplementos / Extras</span>
                    <span className="tabular-nums">{formatEuro(cartExtrasTotal)}</span>
                  </div>
                  <div className="flex justify-between text-base font-bold text-[#F5EBDD] pt-2 border-t border-[#F5EBDD]/10">
                    <span>Total estimado</span>
                    <span className="font-display text-2xl tabular-nums">
                      {formatEuro(cartGrandTotal)}
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={handleCheckout}
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-2xl bg-[#B52B26] hover:bg-[#9E231F] text-white font-display tracking-wider text-base uppercase shadow-lg shadow-[#B52B26]/30 transition-all active:scale-95 cursor-pointer"
                  >
                    <span>Finalizar Pedido</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setCartOpen(false)}
                    className="w-full py-2.5 text-xs font-medium text-[#F5EBDD]/70 hover:text-[#F5EBDD] transition-colors cursor-pointer"
                  >
                    Continuar comprando
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
