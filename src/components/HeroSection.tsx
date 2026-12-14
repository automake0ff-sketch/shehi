import React, { useRef } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDownRight, Flame, Sparkles, MapPin } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { MapleLeafIcon } from './Navbar';

export const HeroSection: React.FC = () => {
  const { config } = useStore();
  const containerRef = useRef<HTMLElement>(null);

  // Cursor parallax values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 });

  const burgerX = useTransform(smoothX, [-0.5, 0.5], [-18, 18]);
  const burgerY = useTransform(smoothY, [-0.5, 0.5], [-14, 14]);
  const layerFastX = useTransform(smoothX, [-0.5, 0.5], [34, -34]);
  const layerFastY = useTransform(smoothY, [-0.5, 0.5], [26, -26]);
  const layerMedX = useTransform(smoothX, [-0.5, 0.5], [-26, 26]);
  const layerMedY = useTransform(smoothY, [-0.5, 0.5], [-20, 20]);

  // Scroll-linked burger transition toward next section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });
  const scrollBurgerY = useTransform(scrollYProgress, [0, 1], [0, 130]);
  const scrollBurgerScale = useTransform(scrollYProgress, [0, 1], [1, 0.82]);
  const scrollBurgerRotate = useTransform(scrollYProgress, [0, 1], [0, -6]);
  const scrollTextOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.15]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-[calc(100svh-5rem)] bg-[#111111] overflow-hidden flex items-center py-12 lg:py-16 bg-grain"
    >
      {/* Cinematic ambient radial lights */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 w-[520px] h-[520px] rounded-full opacity-30 blur-[120px]"
        style={{ background: 'radial-gradient(circle, #B52B26 0%, transparent 70%)' }}
      />
      <div
        className="pointer-events-none absolute bottom-0 right-0 w-[620px] h-[620px] rounded-full opacity-25 blur-[140px]"
        style={{ background: 'radial-gradient(circle, #75452F 0%, transparent 72%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Left Column: Editorial Headline & CTAs */}
          <motion.div
            style={{ opacity: scrollTextOpacity }}
            className="lg:col-span-6 space-y-6 text-center lg:text-left order-2 lg:order-1"
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1C1714] border border-[#F5EBDD]/15 text-xs tracking-[0.16em] uppercase text-[#F5EBDD]/85"
            >
              <MapleLeafIcon className="w-3.5 h-3.5 text-[#B52B26]" />
              <span>{config.business.address} · {config.business.city}</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="space-y-3"
            >
              <h1 className="font-display text-5xl sm:text-7xl xl:text-[5.5rem] font-bold uppercase tracking-tight leading-[0.94] text-[#F5EBDD]">
                NOT JUST
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#F5EBDD] via-[#F5EBDD] to-[#B52B26]">
                  A BURGER
                </span>
              </h1>
              <p className="font-editorial italic text-2xl sm:text-3xl text-[#F5EBDD]/90 pt-1">
                Una experiencia canadiense con sabor propio
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-sm sm:text-base text-[#F5EBDD]/70 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              Hamburguesas artesanales personalizables y elaboraciones caseras de inspiración canadiense en el corazón de Sevilla. Descubre nuestra propuesta interactiva, diseña tu burger capa a capa y prepara tu pedido directo por WhatsApp.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3.5 pt-2"
            >
              <a
                href="#carta"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-[#B52B26] hover:bg-[#9E231F] text-white font-display tracking-wider text-base sm:text-lg uppercase shadow-xl shadow-[#B52B26]/30 transition-all hover:-translate-y-0.5 active:scale-[0.98]"
              >
                <span>DESCUBRE NUESTRA CARTA</span>
                <ArrowDownRight className="w-5 h-5" />
              </a>

              <a
                href="#builder"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-[#F5EBDD]/10 hover:bg-[#F5EBDD]/18 border border-[#F5EBDD]/25 text-[#F5EBDD] font-display tracking-wider text-base sm:text-lg uppercase transition-all hover:-translate-y-0.5 active:scale-[0.98]"
              >
                <Flame className="w-5 h-5 text-[#B52B26]" />
                <span>CREA TU BURGER</span>
              </a>
            </motion.div>

            {/* Quick Authentic Highlights */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs text-[#F5EBDD]/60"
            >
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#B52B26]" />
                Elaboraciones caseras &amp; recetas propias
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#B52B26]" />
                C. Llerena, 2, local 6 · Sevilla
              </span>
            </motion.div>
          </motion.div>

          {/* Right Column: Hero Burger Stage with Smoke, Suspended Ingredients & Parallax */}
          <div className="lg:col-span-6 relative flex items-center justify-center order-1 lg:order-2">
            <motion.div
              style={{
                y: scrollBurgerY,
                scale: scrollBurgerScale,
                rotate: scrollBurgerRotate,
              }}
              className="relative w-full max-w-[460px] sm:max-w-[540px] aspect-square flex items-center justify-center"
            >
              {/* Warm studio rim halo behind burger */}
              <div
                className="absolute inset-8 rounded-full opacity-75 blur-3xl pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle at 50% 45%, rgba(181,43,38,0.34), rgba(117,69,47,0.22) 48%, transparent 72%)',
                }}
              />

              {/* Subtle Atmospheric Smoke Wisps */}
              <div className="pointer-events-none absolute inset-x-10 top-6 h-48 overflow-visible">
                <div className="animate-smoke-1 mx-auto w-40 h-40 rounded-full bg-gradient-to-t from-[#F5EBDD]/10 via-[#F5EBDD]/5 to-transparent blur-2xl" />
                <div className="animate-smoke-2 ml-12 -mt-24 w-48 h-48 rounded-full bg-gradient-to-t from-[#F5EBDD]/10 via-white/5 to-transparent blur-3xl" />
                <div className="animate-smoke-3 mr-10 -mt-32 w-36 h-36 rounded-full bg-gradient-to-t from-[#75452F]/20 to-transparent blur-2xl" />
              </div>

              {/* Centerpiece Burger Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                style={{ x: burgerX, y: burgerY }}
                className="relative z-10 w-[86%] aspect-square rounded-[2.25rem] overflow-hidden border border-[#F5EBDD]/15 shadow-[0_35px_90px_-15px_rgba(0,0,0,0.95)] bg-[#141110]"
              >
                <img
                  src="/images/hero-burger.jpg"
                  alt="Hamburguesa artesanal estilo Chechi's (imagen provisional de demostración)"
                  className="w-full h-full object-cover scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/80 via-transparent to-[#111111]/20 pointer-events-none" />
                <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2 text-[11px] text-[#F5EBDD]/80">
                  <span className="px-2.5 py-1 rounded-full bg-[#111111]/80 backdrop-blur-md border border-[#F5EBDD]/15">
                    Visual provisional · Demo
                  </span>
                  <span className="font-editorial italic text-sm text-[#F5EBDD]">
                    Hecha al momento
                  </span>
                </div>
              </motion.div>

              {/* Suspended Ingredient 1: Melted Cheddar Ribbon (Top Left) */}
              <motion.div
                style={{ x: layerFastX, y: layerFastY }}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:flex absolute -left-3 top-14 z-20 items-center gap-2 px-3.5 py-2 rounded-2xl bg-[#1A1614]/90 backdrop-blur-md border border-[#F2A922]/35 shadow-xl"
              >
                <span className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-[#FFD166] to-[#E08E1B]" />
                <span className="text-xs font-medium text-[#F5EBDD]">Cheddar fundido</span>
              </motion.div>

              {/* Suspended Ingredient 2: Maple Bacon (Top Right) */}
              <motion.div
                style={{ x: layerMedX, y: layerMedY }}
                animate={{ y: [0, 9, 0] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
                className="hidden sm:flex absolute -right-2 top-24 z-20 items-center gap-2 px-3.5 py-2 rounded-2xl bg-[#1A1614]/90 backdrop-blur-md border border-[#B52B26]/45 shadow-xl"
              >
                <MapleLeafIcon className="w-3.5 h-3.5 text-[#B52B26]" />
                <span className="text-xs font-medium text-[#F5EBDD]">Toque Canadiense</span>
              </motion.div>

              {/* Suspended Ingredient 3: Toasted Brioche (Bottom Left) */}
              <motion.div
                style={{ x: layerMedX, y: layerFastY }}
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut', delay: 1.1 }}
                className="hidden sm:flex absolute left-0 bottom-16 z-20 items-center gap-2 px-3.5 py-2 rounded-2xl bg-[#1A1614]/90 backdrop-blur-md border border-[#75452F]/60 shadow-xl"
              >
                <span className="w-3 h-3 rounded-full bg-[#C68642]" />
                <span className="text-xs font-medium text-[#F5EBDD]">Brioche artesanal</span>
              </motion.div>

              {/* Suspended Ingredient 4: Crispy Greens / Onion (Bottom Right) */}
              <motion.div
                style={{ x: layerFastX, y: layerMedY }}
                animate={{ y: [0, 7, 0] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
                className="hidden sm:flex absolute -right-1 bottom-20 z-20 items-center gap-2 px-3.5 py-2 rounded-2xl bg-[#1A1614]/90 backdrop-blur-md border border-[#4B8B3B]/45 shadow-xl"
              >
                <span className="w-3 h-3 rounded-full bg-[#69B34C]" />
                <span className="text-xs font-medium text-[#F5EBDD]">Elaboración propia</span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
