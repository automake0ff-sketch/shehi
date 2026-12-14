import React from 'react';
import { ShoppingBag, SlidersHorizontal, Flame, CalendarDays, MapPin, UtensilsCrossed } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const MapleLeafIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 1.5L13.9 6.1L17.4 5.1L15.9 9.1L20.5 9.8L18.1 12.6L20.2 14.5L15.5 16L16.3 18.8L12.7 17.6V22.5H11.3V17.6L7.7 18.8L8.5 16L3.8 14.5L5.9 12.6L3.5 9.8L8.1 9.1L6.6 5.1L10.1 6.1L12 1.5Z" />
  </svg>
);

export const Navbar: React.FC = () => {
  const { config, cartCount, setCartOpen, setAdminOpen } = useStore();

  const navLinks = [
    { href: '#carta', label: 'Carta' },
    { href: '#builder', label: 'Crea tu Burger' },
    { href: '#galeria', label: 'Galería' },
    { href: '#nosotros', label: 'Chechi\'s' },
    { href: '#reservas', label: 'Reservas' },
    { href: '#ubicacion', label: 'Ubicación' },
  ];

  return (
    <>
      {/* Top Demo Banner */}
      <div className="bg-[#181412] border-b border-[#F5EBDD]/10 text-[11px] sm:text-xs text-[#F5EBDD]/80 py-1.5 px-4 text-center relative z-50">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
          <span className="inline-flex items-center gap-1.5 text-[#F5EBDD]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B52B26] animate-pulse" />
            <strong className="font-semibold tracking-wide uppercase">Demo Comercial Editable</strong>
          </span>
          <span className="text-[#F5EBDD]/70 hidden sm:inline">·</span>
          <span className="text-[#F5EBDD]/70">
            Precios, ingredientes y horarios mostrados como propuesta editable pendiente de confirmación por {config.business.name}.
          </span>
          <button
            type="button"
            onClick={() => setAdminOpen(true)}
            className="underline decoration-[#B52B26] underline-offset-4 text-[#F5EBDD] hover:text-[#B52B26] font-medium transition-colors cursor-pointer"
          >
            Editar configuración demo
          </button>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#111111]/85 border-b border-[#F5EBDD]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          {/* Brand */}
          <a href="#hero" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#B52B26] text-white flex items-center justify-center shadow-lg shadow-[#B52B26]/25 group-hover:scale-105 transition-transform">
              <MapleLeafIcon className="w-5 h-5" />
            </div>
            <div className="leading-none">
              <span className="font-display text-xl sm:text-2xl font-bold tracking-wider text-[#F5EBDD] uppercase block">
                Chechi&apos;s
              </span>
              <span className="text-[10px] tracking-[0.22em] uppercase text-[#F5EBDD]/60 block mt-0.5">
                Cocina Canadiense · Sevilla
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Navegación principal">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#F5EBDD]/75 hover:text-[#F5EBDD] transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#B52B26] hover:after:w-full after:transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => setAdminOpen(true)}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-[#F5EBDD]/15 bg-[#1B1816] hover:border-[#F5EBDD]/35 text-xs sm:text-sm font-medium text-[#F5EBDD]/85 hover:text-white transition-all cursor-pointer"
              title="Panel de Configuración Demo"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#B52B26]" />
              <span className="hidden sm:inline">Configurar Demo</span>
            </button>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#B52B26] hover:bg-[#9E231F] text-white text-sm font-semibold shadow-lg shadow-[#B52B26]/25 transition-all active:scale-95 cursor-pointer"
              aria-label="Abrir carrito de pedido"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Tu Pedido</span>
              <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#111111] text-[#F5EBDD] text-xs font-bold tabular-nums">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#141210]/95 backdrop-blur-xl border-t border-[#F5EBDD]/15 px-2 py-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))]"
        aria-label="Navegación móvil"
      >
        <div className="grid grid-cols-5 items-center gap-1 max-w-md mx-auto">
          <a
            href="#carta"
            className="flex flex-col items-center justify-center gap-1 py-1.5 rounded-lg text-[#F5EBDD]/75 hover:text-[#F5EBDD] text-[11px] font-medium"
          >
            <UtensilsCrossed className="w-4 h-4" />
            <span>Carta</span>
          </a>
          <a
            href="#builder"
            className="flex flex-col items-center justify-center gap-1 py-1.5 rounded-lg text-[#F5EBDD]/75 hover:text-[#F5EBDD] text-[11px] font-medium"
          >
            <Flame className="w-4 h-4 text-[#B52B26]" />
            <span>Crear</span>
          </a>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="relative flex flex-col items-center justify-center gap-1 py-1.5 px-2 rounded-xl bg-[#B52B26] text-white text-[11px] font-semibold shadow-md shadow-[#B52B26]/30 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Pedido ({cartCount})</span>
          </button>
          <a
            href="#reservas"
            className="flex flex-col items-center justify-center gap-1 py-1.5 rounded-lg text-[#F5EBDD]/75 hover:text-[#F5EBDD] text-[11px] font-medium"
          >
            <CalendarDays className="w-4 h-4" />
            <span>Reservar</span>
          </a>
          <a
            href="#ubicacion"
            className="flex flex-col items-center justify-center gap-1 py-1.5 rounded-lg text-[#F5EBDD]/75 hover:text-[#F5EBDD] text-[11px] font-medium"
          >
            <MapPin className="w-4 h-4" />
            <span>Local</span>
          </a>
        </div>
      </nav>
    </>
  );
};
