import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Instagram } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../config/restaurantConfig';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="inicio"
      className="relative py-12 sm:py-20 lg:py-24 bg-[#F6EFE4] bg-paper-grain overflow-hidden"
    >
      {/* Subtle warm organic tint */}
      <div
        className="pointer-events-none absolute -top-28 right-0 w-[440px] h-[440px] rounded-full opacity-35 blur-3xl"
        style={{ background: 'radial-gradient(circle, #D8BF9F 0%, transparent 72%)' }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EDE2D2] border border-[#75452F]/25 text-xs font-semibold uppercase tracking-[0.16em] text-[#7A1E24]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#7A1E24]" />
              <span>{RESTAURANT_CONFIG.subtitle}</span>
            </div>

            <div className="space-y-3">
              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#1F1815] leading-[0.98]">
                {RESTAURANT_CONFIG.brandName}
                <span className="block font-normal italic text-3xl sm:text-4xl lg:text-[2.65rem] text-[#7A1E24] mt-2">
                  Cocina canadiense en Sevilla
                </span>
              </h1>
            </div>

            <p className="text-base sm:text-lg text-[#5A463B] leading-relaxed max-w-xl">
              Propuesta gastronómica independiente con sabor norteamericano y elaboración artesanal en el corazón del barrio. Explora la carta digital, prepara tu selección en el carrito y consulta cómo visitarnos en Sevilla.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <a
                href="#carta"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-[#7A1E24] hover:bg-[#5E151A] text-[#F6EFE4] font-semibold text-sm sm:text-base shadow-md shadow-[#7A1E24]/20 transition-all hover:-translate-y-0.5 active:scale-[0.98]"
              >
                <span>Descubrir la carta</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#ubicacion"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-[#EDE2D2] hover:bg-[#E2D2BC] border border-[#75452F]/25 text-[#1F1815] font-semibold text-sm sm:text-base transition-all hover:-translate-y-0.5 active:scale-[0.98]"
              >
                <MapPin className="w-4 h-4 text-[#7A1E24]" />
                <span>Ver cómo llegar</span>
              </a>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#5A463B]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#7A1E24]" />
                {RESTAURANT_CONFIG.fullAddress}
              </span>
              <a
                href={RESTAURANT_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#7A1E24] underline decoration-[#7A1E24]/40 underline-offset-4"
              >
                <Instagram className="w-3.5 h-3.5 text-[#7A1E24]" />
                <span>{RESTAURANT_CONFIG.instagramHandle}</span>
              </a>
            </div>
          </motion.div>

          {/* Protagonist Gastronomy Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-6"
          >
            <figure className="relative rounded-[2rem] overflow-hidden border border-[#75452F]/20 shadow-2xl shadow-[#1F1815]/15 bg-[#1F1815]">
              <img
                src="/images/hero-burger.jpg"
                alt="Imagen ilustrativa temporal de hamburguesa artesanal estilo norteamericano"
                className="w-full aspect-[4/4] sm:aspect-[5/4] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1F1815]/75 via-transparent to-transparent pointer-events-none" />
              <figcaption className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#F6EFE4]">
                <span className="px-3 py-1 rounded-full bg-[#1F1815]/80 backdrop-blur-sm border border-[#F6EFE4]/20">
                  Recurso visual temporal · No fotografía oficial del local
                </span>
                <a
                  href={RESTAURANT_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1 rounded-full bg-[#7A1E24]/90 hover:bg-[#7A1E24] text-[#F6EFE4] font-medium transition-colors"
                >
                  Fotos reales en {RESTAURANT_CONFIG.instagramHandle}
                </a>
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
