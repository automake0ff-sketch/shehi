import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ShoppingBag, MessageCircle, Instagram, MapPin, SlidersHorizontal } from 'lucide-react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Navbar, MapleLeafIcon } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BurgerBuilder } from './components/BurgerBuilder';
import { MenuSection } from './components/MenuSection';
import { GallerySection } from './components/GallerySection';
import { ReservationsSection } from './components/ReservationsSection';
import { AboutAndLocationSection } from './components/AboutAndLocationSection';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { AdminModal } from './components/AdminModal';
import { formatEuro } from './utils/format';
import { buildWhatsAppUrl } from './utils/whatsapp';

const AppShell: React.FC = () => {
  const {
    config,
    cartCount,
    cartGrandTotal,
    setCartOpen,
    setAdminOpen,
    toast,
    showToast,
  } = useStore();

  const quickWaUrl = buildWhatsAppUrl(
    config.business.whatsappNumber,
    `Hola ${config.business.name}, me gustaría hacer una consulta.`
  );

  const handleFloatingWhatsApp = () => {
    if (quickWaUrl) {
      window.open(quickWaUrl, '_blank', 'noopener,noreferrer');
    } else if (cartCount > 0) {
      setCartOpen(true);
    } else {
      showToast('Configura el teléfono de WhatsApp en "Configurar Demo" para activar el enlace directo.');
      setAdminOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#111111] text-[#F5EBDD] pb-20 lg:pb-0">
      <Navbar />

      <main>
        <HeroSection />
        <MenuSection />
        <BurgerBuilder />
        <GallerySection />
        <AboutAndLocationSection />
        <ReservationsSection />
      </main>

      {/* Footer */}
      <footer className="bg-[#0B0A09] border-t border-[#F5EBDD]/10 py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#B52B26] text-white flex items-center justify-center">
                <MapleLeafIcon className="w-5 h-5" />
              </div>
              <div>
                <span className="font-display text-2xl font-bold uppercase tracking-wider text-[#F5EBDD] block leading-none">
                  {config.business.name}
                </span>
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#F5EBDD]/55">
                  {config.business.address} · {config.business.city}
                </span>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-[#F5EBDD]/60 max-w-md leading-relaxed">
              Experiencia digital interactiva de demostración. Los productos, precios e imágenes provisionales son editables hasta validación oficial por el establecimiento.
            </p>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-sm">
            <h3 className="text-xs uppercase tracking-widest text-[#F5EBDD]/50 font-semibold">
              Navegación rápida
            </h3>
            <div className="grid grid-cols-2 gap-2 text-[#F5EBDD]/80">
              <a href="#carta" className="hover:text-[#B52B26] transition-colors">
                Carta Digital
              </a>
              <a href="#builder" className="hover:text-[#B52B26] transition-colors">
                Crea tu Burger
              </a>
              <a href="#galeria" className="hover:text-[#B52B26] transition-colors">
                Galería
              </a>
              <a href="#nosotros" className="hover:text-[#B52B26] transition-colors">
                Sobre Chechi&apos;s
              </a>
              <a href="#reservas" className="hover:text-[#B52B26] transition-colors">
                Reservas
              </a>
              <a href="#ubicacion" className="hover:text-[#B52B26] transition-colors">
                Ubicación
              </a>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs uppercase tracking-widest text-[#F5EBDD]/50 font-semibold">
              Conexión directa
            </h3>
            <div className="flex flex-col gap-2">
              <a
                href={config.business.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-[#F5EBDD]/85 hover:text-white"
              >
                <Instagram className="w-4 h-4 text-[#B52B26]" />
                <span>{config.business.instagramHandle}</span>
              </a>
              <a
                href={config.business.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-[#F5EBDD]/85 hover:text-white"
              >
                <MapPin className="w-4 h-4 text-[#B52B26]" />
                <span>Ver en Google Maps</span>
              </a>
              <button
                type="button"
                onClick={() => setAdminOpen(true)}
                className="inline-flex items-center gap-2 text-sm text-[#F5EBDD]/85 hover:text-[#B52B26] text-left cursor-pointer"
              >
                <SlidersHorizontal className="w-4 h-4 text-[#B52B26]" />
                <span>Panel de Configuración Demo</span>
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Desktop & Tablet Floating Quick Actions (Cart + WhatsApp) */}
      <div className="hidden lg:flex fixed bottom-6 right-6 z-30 items-center gap-3">
        <button
          type="button"
          onClick={handleFloatingWhatsApp}
          aria-label="WhatsApp Chechi's"
          className="h-12 px-4 rounded-2xl bg-[#1A1614]/95 backdrop-blur-md border border-[#F5EBDD]/15 hover:border-[#25D366]/60 text-[#F5EBDD] text-xs font-semibold inline-flex items-center gap-2 shadow-2xl transition-all hover:-translate-y-0.5 cursor-pointer"
        >
          <MessageCircle className="w-4 h-4 text-[#25D366]" />
          <span>{quickWaUrl ? 'WhatsApp Directo' : 'WhatsApp (Demo)'}</span>
        </button>

        {cartCount > 0 && (
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="h-12 px-5 rounded-2xl bg-[#B52B26] hover:bg-[#9E231F] text-white text-sm font-semibold inline-flex items-center gap-2.5 shadow-2xl shadow-[#B52B26]/35 transition-all hover:-translate-y-0.5 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>
              {cartCount} {cartCount === 1 ? 'ítem' : 'ítems'} · {formatEuro(cartGrandTotal)}
            </span>
          </button>
        )}
      </div>

      {/* Mobile Floating WhatsApp Pill above Bottom Bar */}
      <button
        type="button"
        onClick={handleFloatingWhatsApp}
        aria-label="Acceso rápido a WhatsApp"
        className="lg:hidden fixed bottom-20 right-4 z-30 w-12 h-12 rounded-full bg-[#25D366] text-[#111111] shadow-xl flex items-center justify-center active:scale-95 cursor-pointer"
      >
        <MessageCircle className="w-6 h-6" />
      </button>

      {/* Modals & Drawers */}
      <ProductModal />
      <CartDrawer />
      <CheckoutModal />
      <AdminModal />

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-24 lg:bottom-8 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl bg-[#F5EBDD] text-[#111111] text-xs sm:text-sm font-semibold shadow-2xl border border-[#111111]/15 max-w-[90vw] text-center"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export function App() {
  return (
    <StoreProvider>
      <AppShell />
    </StoreProvider>
  );
}

export default App;
