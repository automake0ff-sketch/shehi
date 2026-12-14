import React from 'react';
import { ShoppingBag, MapPin, UtensilsCrossed, Home, Instagram } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../config/restaurantConfig';
import { useCart } from '../context/CartContext';

export const Navbar: React.FC = () => {
  const { totalItems, setCartOpen } = useCart();

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#F6EFE4]/90 backdrop-blur-md border-b border-[#1F1815]/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          {/* Logo & Brand */}
          <a
            href="#inicio"
            className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A1E24] rounded-xl pr-2"
          >
            <div className="w-10 h-10 rounded-xl bg-[#7A1E24] text-[#F6EFE4] flex items-center justify-center font-display text-2xl font-bold shadow-sm group-hover:bg-[#5E151A] transition-colors">
              C
            </div>
            <div className="leading-tight">
              <span className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#1F1815] block">
                {RESTAURANT_CONFIG.brandName}
              </span>
              <span className="text-[11px] uppercase tracking-[0.16em] text-[#5A463B] block">
                {RESTAURANT_CONFIG.subtitle}
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Navegación principal">
            <a
              href="#inicio"
              className="text-sm font-medium text-[#5A463B] hover:text-[#7A1E24] transition-colors"
            >
              Inicio
            </a>
            <a
              href="#restaurante"
              className="text-sm font-medium text-[#5A463B] hover:text-[#7A1E24] transition-colors"
            >
              El restaurante
            </a>
            <a
              href="#carta"
              className="text-sm font-medium text-[#5A463B] hover:text-[#7A1E24] transition-colors"
            >
              Carta
            </a>
            <a
              href="#ubicacion"
              className="text-sm font-medium text-[#5A463B] hover:text-[#7A1E24] transition-colors"
            >
              Ubicación
            </a>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2.5">
            <a
              href={RESTAURANT_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram de ${RESTAURANT_CONFIG.fullName}`}
              className="hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#1F1815]/15 bg-[#EDE2D2]/60 text-[#1F1815] hover:border-[#7A1E24] hover:text-[#7A1E24] transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Abrir carrito (${totalItems} productos)`}
              className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#7A1E24] hover:bg-[#5E151A] text-[#F6EFE4] text-sm font-semibold shadow-sm transition-all active:scale-95 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Pedido</span>
              <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#F6EFE4] text-[#7A1E24] text-xs font-bold tabular-nums">
                {totalItems}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Navegación móvil"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#F6EFE4]/95 backdrop-blur-md border-t border-[#1F1815]/15 px-3 py-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))]"
      >
        <div className="grid grid-cols-4 gap-1 max-w-md mx-auto">
          <a
            href="#inicio"
            className="flex flex-col items-center justify-center gap-1 py-1.5 rounded-lg text-[11px] font-medium text-[#5A463B] hover:text-[#7A1E24]"
          >
            <Home className="w-4 h-4" />
            <span>Inicio</span>
          </a>
          <a
            href="#carta"
            className="flex flex-col items-center justify-center gap-1 py-1.5 rounded-lg text-[11px] font-medium text-[#5A463B] hover:text-[#7A1E24]"
          >
            <UtensilsCrossed className="w-4 h-4" />
            <span>Carta</span>
          </a>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl bg-[#7A1E24] text-[#F6EFE4] text-[11px] font-semibold cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Pedido ({totalItems})</span>
          </button>
          <a
            href="#ubicacion"
            className="flex flex-col items-center justify-center gap-1 py-1.5 rounded-lg text-[11px] font-medium text-[#5A463B] hover:text-[#7A1E24]"
          >
            <MapPin className="w-4 h-4" />
            <span>Llegar</span>
          </a>
        </div>
      </nav>
    </>
  );
};
