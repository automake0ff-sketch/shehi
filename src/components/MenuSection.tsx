import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Search,
  Plus,
  Minus,
  ShoppingBag,
  AlertCircle,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Info,
} from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS, MENU_PAGES_STATUS } from '../data/menuData';
import { RESTAURANT_CONFIG } from '../config/restaurantConfig';
import { MenuCategory, MenuItem } from '../types/menu';
import { useCart } from '../context/CartContext';
import { formatEuro } from '../utils/format';

export const MenuSection: React.FC = () => {
  const { addItem, setSelectedProduct } = useCart();
  const [activeCategory, setActiveCategory] = useState<'Todas' | MenuCategory>('Todas');
  const [searchTerm, setSearchTerm] = useState('');
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [showPagesStatus, setShowPagesStatus] = useState(false);

  const filteredItems = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (activeCategory !== 'Todas' && item.category !== activeCategory) return false;
      if (!q) return true;
      return `${item.name} ${item.description} ${item.category}`.toLowerCase().includes(q);
    });
  }, [activeCategory, searchTerm]);

  const getQty = (id: string) => quantities[id] ?? 1;

  const changeQty = (e: React.MouseEvent, id: string, delta: number) => {
    e.stopPropagation();
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(1, (prev[id] ?? 1) + delta),
    }));
  };

  const handleAdd = (e: React.MouseEvent, item: MenuItem) => {
    e.stopPropagation();
    addItem(item, getQty(item.id));
  };

  return (
    <section id="carta" className="py-16 sm:py-24 bg-[#F6EFE4]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="space-y-2.5 max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7A1E24] block">
              Carta Digital
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#1F1815]">
              Propuesta gastronómica
            </h2>
            <p className="text-sm sm:text-base text-[#5A463B] leading-relaxed">
              Consulta los platos corroborados en las fuentes disponibles, selecciona cantidades y añádelos a tu carrito. Ningún precio ni ingrediente no verificado se muestra como oficial.
            </p>
          </div>

          {/* Search */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#5A463B] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar producto o categoría..."
              aria-label="Buscar en la carta"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#EDE2D2]/80 border border-[#75452F]/25 text-sm text-[#1F1815] placeholder:text-[#5A463B]/70 focus:outline-none focus:border-[#7A1E24]"
            />
          </div>
        </div>

        {/* Category Filter */}
        <div
          className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 no-scrollbar"
          role="tablist"
          aria-label="Categorías de la carta"
        >
          {(['Todas', ...MENU_CATEGORIES] as const).map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat)}
                className={`shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                  active
                    ? 'bg-[#7A1E24] border-[#7A1E24] text-[#F6EFE4] shadow-sm'
                    : 'bg-[#EDE2D2]/75 border-[#75452F]/20 text-[#5A463B] hover:text-[#1F1815] hover:border-[#75452F]/45'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Source Accuracy & 10 Menu Pages Transparency Banner */}
        <div className="mb-8 rounded-2xl bg-[#EDE2D2] border border-[#75452F]/25 p-4 sm:p-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3 text-xs sm:text-sm text-[#1F1815]">
              <AlertCircle className="w-4 h-4 text-[#7A1E24] shrink-0 mt-0.5" />
              <div>
                <strong>Estado de verificación de carta:</strong> las 10 fotografías originales en{' '}
                <a
                  href={RESTAURANT_CONFIG.menuReferenceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-[#7A1E24] underline-offset-2 font-medium hover:text-[#7A1E24] inline-flex items-center gap-1"
                >
                  <span>la fuente de referencia</span>
                  <ExternalLink className="w-3 h-3" />
                </a>{' '}
                devolvieron error <code className="text-xs font-mono">HTTP 403</code> en caché externa, por lo que los precios e ingredientes detallados constan como{' '}
                <strong>pendientes de validar</strong> (ver <code className="text-xs font-mono">PENDIENTE_VALIDACION.md</code>).
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowPagesStatus((s) => !s)}
              className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F6EFE4] border border-[#75452F]/25 text-xs font-semibold text-[#1F1815] hover:border-[#7A1E24] cursor-pointer self-start sm:self-center"
            >
              <span>{showPagesStatus ? 'Ocultar 10 páginas' : 'Ver estado de las 10 páginas'}</span>
              {showPagesStatus ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>

          <AnimatePresence>
            {showPagesStatus && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-4 mt-4 border-t border-[#75452F]/15">
                  {MENU_PAGES_STATUS.map((pg) => (
                    <div
                      key={pg.page}
                      className="p-2.5 rounded-xl bg-[#F6EFE4] border border-[#75452F]/15 text-[11px]"
                    >
                      <div className="font-semibold text-[#1F1815]">{pg.label}</div>
                      <div className="text-[#7A1E24] font-medium mt-0.5">{pg.status}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Product List */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-14 rounded-3xl bg-[#EDE2D2]/60 border border-[#75452F]/20">
            <p className="text-[#5A463B]">No hay elementos que coincidan con tu búsqueda.</p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('Todas');
                setSearchTerm('');
              }}
              className="mt-3 px-4 py-2 rounded-xl bg-[#7A1E24] text-[#F6EFE4] text-sm font-semibold cursor-pointer"
            >
              Mostrar todos los productos
            </button>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, idx) => {
                const qty = getQty(item.id);
                return (
                  <motion.article
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.2) }}
                    onClick={() => setSelectedProduct(item)}
                    className="group rounded-3xl overflow-hidden bg-[#EDE2D2]/75 border border-[#75452F]/20 hover:border-[#7A1E24]/50 transition-all cursor-pointer flex flex-col justify-between shadow-sm hover:shadow-md"
                  >
                    <div>
                      <div className="relative aspect-[4/3] overflow-hidden bg-[#1F1815]">
                        <img
                          src={item.image}
                          alt={item.imageAlt}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1F1815]/70 via-transparent to-transparent" />
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#F6EFE4]/95 text-[#1F1815] text-[11px] font-semibold">
                          {item.category}
                        </span>
                        {item.isTemporaryVisual && (
                          <span className="absolute bottom-2.5 left-3 px-2.5 py-0.5 rounded-md bg-[#1F1815]/80 text-[#F6EFE4]/90 text-[10px]">
                            Visual ilustrativo temporal
                          </span>
                        )}
                      </div>

                      <div className="p-5 space-y-3">
                        <div className="flex items-start justify-between gap-3">
                          <h3 className="font-display text-2xl font-bold text-[#1F1815] leading-snug">
                            {item.name}
                          </h3>
                        </div>

                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#F6EFE4] border border-[#75452F]/20 text-xs font-semibold text-[#7A1E24]">
                          {item.priceConfirmed && item.price !== null
                            ? formatEuro(item.price)
                            : 'Precio pendiente de validar'}
                        </div>

                        <p className="text-sm text-[#5A463B] leading-relaxed">
                          {item.description}
                        </p>

                        <div className="flex items-start gap-1.5 text-[11px] text-[#5A463B]/90 pt-1">
                          <Info className="w-3.5 h-3.5 text-[#7A1E24] shrink-0 mt-0.5" />
                          <span>{item.validationNote}</span>
                        </div>
                      </div>
                    </div>

                    {/* Quantity + Add Controls */}
                    <div
                      className="px-5 pb-5 pt-2 flex items-center gap-2.5"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="inline-flex items-center bg-[#F6EFE4] border border-[#75452F]/25 rounded-xl p-1">
                        <button
                          type="button"
                          onClick={(e) => changeQty(e, item.id, -1)}
                          aria-label={`Disminuir cantidad de ${item.name}`}
                          className="w-8 h-8 rounded-lg hover:bg-[#EDE2D2] flex items-center justify-center text-[#1F1815] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-7 text-center text-xs font-bold text-[#1F1815] tabular-nums">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => changeQty(e, item.id, 1)}
                          aria-label={`Aumentar cantidad de ${item.name}`}
                          className="w-8 h-8 rounded-lg hover:bg-[#EDE2D2] flex items-center justify-center text-[#1F1815] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => handleAdd(e, item)}
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#7A1E24] hover:bg-[#5E151A] text-[#F6EFE4] text-xs sm:text-sm font-semibold transition-all active:scale-95 cursor-pointer"
                      >
                        <ShoppingBag className="w-4 h-4" />
                        <span>Añadir</span>
                      </button>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
};
