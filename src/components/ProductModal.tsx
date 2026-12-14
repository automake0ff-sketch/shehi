import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Minus, Plus, ShoppingBag, Info } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatEuro } from '../utils/format';

export const ProductModal: React.FC = () => {
  const { selectedProduct, setSelectedProduct, addItem, setCartOpen } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedOption, setSelectedOption] = useState<string | undefined>(undefined);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    setQuantity(1);
    setSelectedOption(selectedProduct?.confirmedOptions[0]);
    setNotes('');
  }, [selectedProduct?.id]);

  if (!selectedProduct) return null;

  const handleAdd = () => {
    addItem(selectedProduct, quantity, selectedOption, notes);
    setSelectedProduct(null);
    setCartOpen(true);
  };

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedProduct(null)}
          className="fixed inset-0 bg-[#1F1815]/70 backdrop-blur-sm"
        />

        <motion.div
          initial={{ opacity: 0, y: 36, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.98 }}
          transition={{ type: 'spring', stiffness: 280, damping: 26 }}
          className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#F6EFE4] border border-[#75452F]/25 rounded-t-3xl sm:rounded-3xl shadow-2xl grid grid-cols-1 md:grid-cols-12"
        >
          <button
            type="button"
            onClick={() => setSelectedProduct(null)}
            aria-label="Cerrar detalle del producto"
            className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-[#F6EFE4]/90 border border-[#1F1815]/15 text-[#1F1815] flex items-center justify-center hover:bg-[#7A1E24] hover:text-[#F6EFE4] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="md:col-span-5 relative bg-[#1F1815] min-h-[240px]">
            <img
              src={selectedProduct.image}
              alt={selectedProduct.imageAlt}
              className="w-full h-full object-cover"
            />
            {selectedProduct.isTemporaryVisual && (
              <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-[#1F1815]/85 text-[#F6EFE4] text-[11px]">
                Imagen ilustrativa temporal
              </span>
            )}
          </div>

          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A1E24]">
                  {selectedProduct.category}
                </span>
                <h3
                  id="product-modal-title"
                  className="font-display text-3xl font-bold text-[#1F1815] mt-1"
                >
                  {selectedProduct.name}
                </h3>
              </div>

              <div className="inline-flex items-center px-3 py-1 rounded-xl bg-[#EDE2D2] border border-[#75452F]/20 text-sm font-semibold text-[#7A1E24]">
                {selectedProduct.priceConfirmed && selectedProduct.price !== null
                  ? formatEuro(selectedProduct.price)
                  : 'Precio pendiente de validar en carta'}
              </div>

              <p className="text-sm text-[#5A463B] leading-relaxed">
                {selectedProduct.description}
              </p>

              {/* Confirmed Options Only */}
              {selectedProduct.confirmedOptions.length > 0 && (
                <div className="space-y-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#1F1815] block">
                    Opciones mencionadas en fuentes
                  </span>
                  <div className="space-y-2">
                    {selectedProduct.confirmedOptions.map((opt) => {
                      const active = selectedOption === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setSelectedOption(opt)}
                          className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs font-medium transition-all cursor-pointer ${
                            active
                              ? 'bg-[#7A1E24]/10 border-[#7A1E24] text-[#1F1815]'
                              : 'bg-[#EDE2D2]/60 border-[#75452F]/20 text-[#5A463B]'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="p-3 rounded-xl bg-[#EDE2D2] border border-[#75452F]/20 flex items-start gap-2 text-xs text-[#5A463B]">
                <Info className="w-4 h-4 text-[#7A1E24] shrink-0 mt-0.5" />
                <span>{selectedProduct.validationNote}</span>
              </div>

              <div>
                <label
                  htmlFor="product-notes-input"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#1F1815] mb-1.5"
                >
                  Preferencias o notas (opcional)
                </label>
                <input
                  id="product-notes-input"
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ej. Indicar alergias o preferencia al restaurante..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#EDE2D2]/60 border border-[#75452F]/25 text-sm text-[#1F1815] placeholder:text-[#5A463B]/70 focus:outline-none focus:border-[#7A1E24]"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-[#75452F]/15 flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center bg-[#EDE2D2] border border-[#75452F]/25 rounded-xl p-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Restar cantidad"
                  className="w-9 h-9 rounded-lg hover:bg-[#F6EFE4] flex items-center justify-center text-[#1F1815] cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-8 text-center font-bold text-sm tabular-nums">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Sumar cantidad"
                  className="w-9 h-9 rounded-lg hover:bg-[#F6EFE4] flex items-center justify-center text-[#1F1815] cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#7A1E24] hover:bg-[#5E151A] text-[#F6EFE4] text-sm font-semibold transition-all active:scale-95 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Añadir al pedido</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
