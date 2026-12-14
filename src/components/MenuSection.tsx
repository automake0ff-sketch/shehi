import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Sliders, Plus, Sparkles, AlertTriangle, CheckCircle2, Clock } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { MenuCategory, MenuItem } from '../types/chechis';
import { formatEuro } from '../utils/format';

export const MenuSection: React.FC = () => {
  const { config, addToCart, setActiveProductModal } = useStore();
  const [activeCategory, setActiveCategory] = useState<'Todas' | MenuCategory>('Todas');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return config.menuItems.filter((item) => {
      if (activeCategory !== 'Todas' && item.category !== activeCategory) return false;
      if (onlyAvailable && item.availability === 'sold_out') return false;
      if (q) {
        const hay = `${item.name} ${item.description} ${item.ingredients.join(' ')} ${item.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [config.menuItems, activeCategory, onlyAvailable, searchQuery]);

  const handleQuickAdd = (e: React.MouseEvent, item: MenuItem) => {
    e.stopPropagation();
    if (item.availability === 'sold_out') return;
    addToCart({
      sourceType: 'menu',
      menuItemId: item.id,
      name: item.name,
      image: item.image,
      isProvisionalImage: item.isProvisionalImage,
      unitBasePrice: item.price,
      extrasPrice: 0,
      quantity: 1,
      selectedIngredients: item.ingredients,
      removedIngredients: [],
      selectedExtras: [],
      observations: '',
      hasPendingPrice: item.price === null || !item.priceConfirmed,
    });
  };

  return (
    <section id="carta" className="py-20 sm:py-28 bg-[#111111] border-t border-[#F5EBDD]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#B52B26] font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Carta Digital Interactiva</span>
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-[#F5EBDD]">
              SABOR ARTESANAL DE AUTOR
            </h2>
            <p className="text-sm sm:text-base text-[#F5EBDD]/70 leading-relaxed">
              Explora nuestras categorías, abre cualquier ficha para ajustar ingredientes o extras y añade directamente a tu pedido.
            </p>
          </div>

          {/* Search & Availability Filter */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-[#F5EBDD]/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar burger, poutine, salsa..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#1A1614] border border-[#F5EBDD]/15 text-sm text-[#F5EBDD] placeholder:text-[#F5EBDD]/40 focus:outline-none focus:border-[#B52B26]"
              />
            </div>

            <button
              type="button"
              onClick={() => setOnlyAvailable((v) => !v)}
              className={`px-4 py-2.5 rounded-xl border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                onlyAvailable
                  ? 'bg-[#B52B26]/20 border-[#B52B26] text-[#F5EBDD]'
                  : 'bg-[#1A1614] border-[#F5EBDD]/15 text-[#F5EBDD]/70 hover:text-white'
              }`}
            >
              {onlyAvailable ? 'Mostrando disponibles' : 'Ocultar agotados'}
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {(['Todas', ...config.categories] as const).map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`shrink-0 px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium border transition-all cursor-pointer ${
                  active
                    ? 'bg-[#F5EBDD] text-[#111111] border-[#F5EBDD] font-semibold shadow-md'
                    : 'bg-[#181512] text-[#F5EBDD]/75 border-[#F5EBDD]/12 hover:border-[#F5EBDD]/35 hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Demo Disclaimer Strip */}
        <div className="mb-8 px-4 py-3 rounded-2xl bg-[#181412] border border-[#75452F]/40 flex flex-wrap items-center justify-between gap-3 text-xs text-[#F5EBDD]/75">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-[#F2A922] shrink-0" />
            <span>
              Los productos, composiciones y precios sin confirmación oficial se muestran como{' '}
              <strong className="text-[#F5EBDD]">propuesta de demostración editable</strong>. Visita{' '}
              <a
                href={config.business.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F5EBDD] underline decoration-[#B52B26] underline-offset-2 hover:text-[#B52B26]"
              >
                {config.business.instagramHandle}
              </a>{' '}
              para novedades reales del local.
            </span>
          </div>
        </div>

        {/* Product Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-[#181412] rounded-3xl border border-[#F5EBDD]/10">
            <p className="text-[#F5EBDD]/70 text-base">
              No encontramos platos que coincidan con tu búsqueda.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('Todas');
                setSearchQuery('');
                setOnlyAvailable(false);
              }}
              className="mt-4 px-5 py-2.5 rounded-xl bg-[#B52B26] text-white text-sm font-semibold cursor-pointer"
            >
              Ver toda la carta
            </button>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, idx) => (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.25) }}
                  onClick={() => setActiveProductModal(item)}
                  className={`group rounded-3xl overflow-hidden border transition-all cursor-pointer flex flex-col justify-between ${
                    item.featured
                      ? 'bg-gradient-to-b from-[#1E1916] to-[#141110] border-[#75452F]/55 hover:border-[#B52B26]'
                      : 'bg-[#171412] border-[#F5EBDD]/12 hover:border-[#F5EBDD]/35'
                  }`}
                >
                  <div>
                    {/* Visual Image Container */}
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#100E0D]">
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#171412] via-transparent to-black/35" />

                      {/* Top Badges */}
                      <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2">
                        <span className="px-2.5 py-1 rounded-full bg-[#111111]/85 backdrop-blur-md border border-[#F5EBDD]/15 text-[10px] uppercase tracking-wider text-[#F5EBDD]/90 font-medium">
                          {item.category}
                        </span>
                        <AvailabilityPill availability={item.availability} />
                      </div>

                      {/* Provisional visual warning */}
                      {item.isProvisionalImage && (
                        <div className="absolute bottom-2.5 left-3">
                          <span className="px-2 py-0.5 rounded-md bg-[#111111]/80 backdrop-blur-sm border border-[#F5EBDD]/15 text-[10px] text-[#F5EBDD]/75">
                            Visual provisional (Demo)
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-5 sm:p-6 space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-[#F5EBDD] leading-tight group-hover:text-white">
                          {item.name}
                        </h3>
                        <div className="text-right shrink-0">
                          <span className="font-display text-2xl font-bold text-[#F5EBDD] tabular-nums block">
                            {item.price !== null ? formatEuro(item.price) : 'Por confirmar'}
                          </span>
                          {!item.priceConfirmed && item.price !== null && (
                            <span className="text-[10px] uppercase tracking-wider text-[#F5EBDD]/50 block">
                              Demo editable
                            </span>
                          )}
                        </div>
                      </div>

                      <p className="text-sm text-[#F5EBDD]/70 leading-relaxed line-clamp-2">
                        {item.description}
                      </p>

                      {/* Ingredients Tags */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {item.ingredients.slice(0, 4).map((ing) => (
                          <span
                            key={ing}
                            className="px-2.5 py-1 rounded-lg bg-[#111111] border border-[#F5EBDD]/10 text-[11px] text-[#F5EBDD]/75"
                          >
                            {ing}
                          </span>
                        ))}
                        {item.ingredients.length > 4 && (
                          <span className="px-2 py-1 text-[11px] text-[#F5EBDD]/50">
                            +{item.ingredients.length - 4} más
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-2 flex items-center gap-2.5">
                    <button
                      type="button"
                      disabled={item.availability === 'sold_out'}
                      onClick={(e) => handleQuickAdd(e, item)}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#B52B26] hover:bg-[#9E231F] disabled:bg-[#2A2421] disabled:text-[#F5EBDD]/40 text-white text-xs sm:text-sm font-semibold transition-all active:scale-95 cursor-pointer disabled:cursor-not-allowed"
                    >
                      <Plus className="w-4 h-4" />
                      <span>
                        {item.availability === 'sold_out' ? 'Agotado' : 'Añadir al pedido'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveProductModal(item);
                      }}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-[#221D1A] hover:bg-[#2C2521] border border-[#F5EBDD]/15 text-[#F5EBDD] text-xs sm:text-sm font-medium transition-colors cursor-pointer"
                    >
                      <Sliders className="w-3.5 h-3.5 text-[#B52B26]" />
                      <span>{item.customizable ? 'Personalizar' : 'Ver ficha'}</span>
                    </button>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
};

const AvailabilityPill: React.FC<{ availability: MenuItem['availability'] }> = ({ availability }) => {
  if (availability === 'available') {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-950/85 border border-emerald-500/35 text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
        <CheckCircle2 className="w-3 h-3" />
        <span>Disponible</span>
      </span>
    );
  }
  if (availability === 'pending') {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-950/85 border border-amber-500/35 text-[10px] font-semibold uppercase tracking-wider text-amber-200">
        <Clock className="w-3 h-3" />
        <span>Por confirmar</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-red-950/90 border border-red-500/40 text-[10px] font-semibold uppercase tracking-wider text-red-200">
      <span>Agotado</span>
    </span>
  );
};
