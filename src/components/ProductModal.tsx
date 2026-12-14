import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Minus, Plus, Check, ShoppingBag, ZoomIn, AlertCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatEuro } from '../utils/format';

export const ProductModal: React.FC = () => {
  const { activeProductModal, setActiveProductModal, addToCart, setCartOpen } = useStore();
  const [removedIngredients, setRemovedIngredients] = useState<string[]>([]);
  const [selectedExtraIds, setSelectedExtraIds] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [observations, setObservations] = useState('');
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setRemovedIngredients([]);
    setSelectedExtraIds([]);
    setQuantity(1);
    setObservations('');
    setZoomed(false);
  }, [activeProductModal?.id]);

  if (!activeProductModal) return null;

  const item = activeProductModal;
  const activeExtras = item.extras.filter((ex) => selectedExtraIds.includes(ex.id) && ex.available);
  const extrasSum = activeExtras.reduce((acc, ex) => acc + ex.price, 0);
  const unitTotal = item.price !== null ? item.price + extrasSum : null;
  const grandTotal = unitTotal !== null ? unitTotal * quantity : null;

  const toggleRemoveIngredient = (ing: string) => {
    if (!item.allowIngredientRemoval) return;
    setRemovedIngredients((prev) =>
      prev.includes(ing) ? prev.filter((x) => x !== ing) : [...prev, ing]
    );
  };

  const toggleExtra = (id: string) => {
    setSelectedExtraIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleAdd = () => {
    if (item.availability === 'sold_out') return;
    const keptIngredients = item.ingredients.filter((ing) => !removedIngredients.includes(ing));
    addToCart({
      sourceType: 'menu',
      menuItemId: item.id,
      name: item.name,
      image: item.image,
      isProvisionalImage: item.isProvisionalImage,
      unitBasePrice: item.price,
      extrasPrice: extrasSum,
      quantity,
      selectedIngredients: keptIngredients,
      removedIngredients,
      selectedExtras: activeExtras.map((e) => ({ id: e.id, name: e.name, price: e.price })),
      observations: observations.trim(),
      hasPendingPrice: item.price === null || !item.priceConfirmed,
    });
    setActiveProductModal(null);
    setCartOpen(true);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setActiveProductModal(null)}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm"
        />

        {/* Modal Sheet */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 280, damping: 26 }}
          className="relative z-10 w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#171412] border border-[#F5EBDD]/15 rounded-t-3xl sm:rounded-3xl shadow-2xl grid grid-cols-1 md:grid-cols-12"
        >
          {/* Close button */}
          <button
            type="button"
            onClick={() => setActiveProductModal(null)}
            aria-label="Cerrar ficha"
            className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#111111]/85 border border-[#F5EBDD]/20 text-[#F5EBDD] flex items-center justify-center hover:bg-[#B52B26] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left Visual Column */}
          <div className="md:col-span-5 relative bg-[#111111] min-h-[260px] md:min-h-[460px] overflow-hidden">
            <img
              src={item.image}
              alt={item.name}
              onClick={() => setZoomed((z) => !z)}
              className={`w-full h-full object-cover transition-transform duration-500 cursor-zoom-in ${
                zoomed ? 'scale-125' : 'scale-100'
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#171412] via-transparent to-black/30 pointer-events-none" />

            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#111111]/80 border border-[#F5EBDD]/20 text-xs text-[#F5EBDD] cursor-pointer"
            >
              <ZoomIn className="w-3.5 h-3.5" />
              <span>{zoomed ? 'Alejar' : 'Ampliar foto'}</span>
            </button>

            {item.isProvisionalImage && (
              <span className="absolute bottom-4 left-4 px-2.5 py-1 rounded-full bg-[#111111]/80 border border-[#F5EBDD]/20 text-[11px] text-[#F5EBDD]/80">
                Visual provisional (Demo)
              </span>
            )}
          </div>

          {/* Right Configuration Column */}
          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <div>
                <span className="text-xs uppercase tracking-[0.2em] text-[#B52B26] font-semibold">
                  {item.category}
                </span>
                <div className="flex items-start justify-between gap-4 mt-1">
                  <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#F5EBDD] leading-tight">
                    {item.name}
                  </h3>
                </div>
                <p className="text-sm text-[#F5EBDD]/75 mt-2 leading-relaxed">{item.description}</p>
              </div>

              {!item.priceConfirmed && (
                <div className="flex items-start gap-2 px-3.5 py-2.5 rounded-xl bg-[#111111] border border-[#75452F]/50 text-xs text-[#F5EBDD]/80">
                  <AlertCircle className="w-4 h-4 text-[#F2A922] shrink-0 mt-0.5" />
                  <span>
                    Ficha de demostración editable: ingredientes y precio pendientes de confirmación oficial por Chechi&apos;s.
                  </span>
                </div>
              )}

              {/* Ingredients (with toggleable removal when allowed) */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs uppercase tracking-widest text-[#F5EBDD]/65 font-semibold">
                    Ingredientes incluidos
                  </span>
                  {item.allowIngredientRemoval && (
                    <span className="text-[11px] text-[#F5EBDD]/55">
                      Pulsa un ingrediente para retirarlo
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {item.ingredients.map((ing) => {
                    const canRemove =
                      item.allowIngredientRemoval &&
                      (item.removableIngredients.length === 0 ||
                        item.removableIngredients.includes(ing));
                    const isRemoved = removedIngredients.includes(ing);

                    return (
                      <button
                        key={ing}
                        type="button"
                        disabled={!canRemove}
                        onClick={() => canRemove && toggleRemoveIngredient(ing)}
                        className={`px-3 py-1.5 rounded-xl text-xs border transition-all ${
                          isRemoved
                            ? 'bg-red-950/40 border-[#B52B26]/50 text-[#F5EBDD]/50 line-through cursor-pointer'
                            : canRemove
                            ? 'bg-[#111111] border-[#F5EBDD]/20 text-[#F5EBDD] hover:border-[#B52B26] cursor-pointer'
                            : 'bg-[#111111]/60 border-[#F5EBDD]/10 text-[#F5EBDD]/75 cursor-default'
                        }`}
                      >
                        {isRemoved ? `Sin ${ing}` : ing}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Extras */}
              {item.extras.length > 0 && (
                <div>
                  <span className="text-xs uppercase tracking-widest text-[#F5EBDD]/65 font-semibold block mb-2.5">
                    Extras opcionales
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {item.extras
                      .filter((ex) => ex.available)
                      .map((ex) => {
                        const selected = selectedExtraIds.includes(ex.id);
                        return (
                          <button
                            key={ex.id}
                            type="button"
                            onClick={() => toggleExtra(ex.id)}
                            className={`p-3 rounded-xl border text-left flex items-center justify-between gap-2 transition-all cursor-pointer ${
                              selected
                                ? 'bg-[#B52B26]/18 border-[#B52B26] text-[#F5EBDD]'
                                : 'bg-[#111111] border-[#F5EBDD]/12 text-[#F5EBDD]/80 hover:border-[#F5EBDD]/30'
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              <span
                                className={`w-4 h-4 rounded flex items-center justify-center border ${
                                  selected
                                    ? 'bg-[#B52B26] border-[#B52B26] text-white'
                                    : 'border-[#F5EBDD]/30'
                                }`}
                              >
                                {selected && <Check className="w-3 h-3" />}
                              </span>
                              <span className="text-xs font-medium">{ex.name}</span>
                            </div>
                            <span className="text-xs font-semibold tabular-nums">
                              +{formatEuro(ex.price)}
                            </span>
                          </button>
                        );
                      })}
                  </div>
                </div>
              )}

              {/* Observations */}
              <div>
                <label className="block text-xs uppercase tracking-widest text-[#F5EBDD]/65 font-semibold mb-1.5">
                  Observaciones para cocina
                </label>
                <input
                  type="text"
                  value={observations}
                  onChange={(e) => setObservations(e.target.value)}
                  placeholder="Alergias, punto de la carne, salsa aparte..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#111111] border border-[#F5EBDD]/15 text-sm text-[#F5EBDD] placeholder:text-[#F5EBDD]/35 focus:outline-none focus:border-[#B52B26]"
                />
              </div>
            </div>

            {/* Footer Quantity & Add to Cart */}
            <div className="pt-4 border-t border-[#F5EBDD]/12 flex flex-wrap items-center justify-between gap-4">
              <div className="inline-flex items-center gap-3 bg-[#111111] border border-[#F5EBDD]/15 rounded-xl p-1.5">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-9 h-9 rounded-lg hover:bg-[#F5EBDD]/10 flex items-center justify-center text-[#F5EBDD] cursor-pointer"
                  aria-label="Restar cantidad"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-6 text-center font-bold text-base tabular-nums">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-9 h-9 rounded-lg hover:bg-[#F5EBDD]/10 flex items-center justify-center text-[#F5EBDD] cursor-pointer"
                  aria-label="Sumar cantidad"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                disabled={item.availability === 'sold_out'}
                onClick={handleAdd}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#B52B26] hover:bg-[#9E231F] disabled:bg-[#2A2421] text-white font-display tracking-wider text-base uppercase shadow-lg shadow-[#B52B26]/25 transition-all active:scale-95 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>
                  {item.availability === 'sold_out'
                    ? 'Producto agotado'
                    : grandTotal !== null
                    ? `Añadir al carrito · ${formatEuro(grandTotal)}`
                    : 'Añadir (Precio por confirmar)'}
                </span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
