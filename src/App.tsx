import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { CartProvider, useCart } from './context/CartContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { RestaurantIntroSection } from './components/RestaurantIntroSection';
import { MenuSection } from './components/MenuSection';
import { LocationSection, Footer } from './components/LocationAndFooter';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';

const AppShell: React.FC = () => {
  const { totalItems, setCartOpen, toast } = useCart();

  return (
    <div className="min-h-screen bg-[#F6EFE4] text-[#1F1815] pb-20 md:pb-0">
      <Navbar />

      <main>
        <HeroSection />
        <RestaurantIntroSection />
        <MenuSection />
        <LocationSection />
      </main>

      <Footer />

      {/* Desktop Floating Cart Trigger when items > 0 */}
      {totalItems > 0 && (
        <div className="hidden md:block fixed bottom-6 right-6 z-30">
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="h-12 px-5 rounded-2xl bg-[#7A1E24] hover:bg-[#5E151A] text-[#F6EFE4] text-sm font-semibold inline-flex items-center gap-2.5 shadow-xl shadow-[#1F1815]/20 transition-all hover:-translate-y-0.5 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>
              Ver pedido ({totalItems} {totalItems === 1 ? 'producto' : 'productos'})
            </span>
          </button>
        </div>
      )}

      <ProductModal />
      <CartDrawer />

      {/* Toast Feedback */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-24 md:bottom-8 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-2xl bg-[#1F1815] text-[#F6EFE4] text-xs sm:text-sm font-semibold shadow-xl max-w-[90vw] text-center"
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
    <CartProvider>
      <AppShell />
    </CartProvider>
  );
}

export default App;
