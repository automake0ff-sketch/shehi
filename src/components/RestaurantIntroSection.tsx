import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, ExternalLink, Info } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../config/restaurantConfig';

export const RestaurantIntroSection: React.FC = () => {
  return (
    <section
      id="restaurante"
      className="py-16 sm:py-24 bg-[#EDE2D2]/75 border-y border-[#75452F]/15"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 order-2 lg:order-1"
          >
            <figure className="rounded-3xl overflow-hidden border border-[#75452F]/20 shadow-lg bg-[#1F1815] relative">
              <img
                src="/images/burger-maple.jpg"
                alt="Imagen ilustrativa temporal de cocina artesanal de inspiración canadiense"
                loading="lazy"
                className="w-full aspect-[4/3] object-cover"
              />
              <figcaption className="px-4 py-2.5 bg-[#1F1815] text-[11px] text-[#F6EFE4]/85">
                Imagen gastronómica ilustrativa temporal · Consultar publicaciones oficiales en {RESTAURANT_CONFIG.instagramHandle}
              </figcaption>
            </figure>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-7 space-y-5 order-1 lg:order-2"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7A1E24] block">
              Sobre el establecimiento
            </span>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1F1815] leading-tight">
              {RESTAURANT_CONFIG.fullName}
            </h2>

            <p className="text-base text-[#5A463B] leading-relaxed">
              Ubicado en la calle Llerena 2, acceso 6 (41008 Sevilla), <strong>{RESTAURANT_CONFIG.brandName}</strong> acerca una propuesta de cocina canadiense y hamburguesas elaboradas al momento, con identidad propia y atención cercana.
            </p>

            <p className="text-base text-[#5A463B] leading-relaxed">
              Su oferta gira en torno a hamburguesas personalizables, especialidades temporales como la hamburguesa del mes, sándwiches calientes y repostería casera. Las novedades del día y propuestas de temporada se comunican directamente a través de su perfil oficial en Instagram.
            </p>

            <div className="p-4 rounded-2xl bg-[#F6EFE4] border border-[#75452F]/20 flex items-start gap-3 text-xs sm:text-sm text-[#5A463B]">
              <Info className="w-4 h-4 text-[#7A1E24] shrink-0 mt-0.5" />
              <span>
                Esta experiencia digital muestra exclusivamente información verificable de las fuentes disponibles. Los datos pendientes (precios exactos, ingredientes detallados de cada página de carta y horarios confirmados) se mantienen señalizados hasta validación del local.
              </span>
            </div>

            <div className="pt-1">
              <a
                href={RESTAURANT_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#1F1815] hover:bg-[#7A1E24] text-[#F6EFE4] text-sm font-semibold transition-colors"
              >
                <Instagram className="w-4 h-4" />
                <span>Seguir a {RESTAURANT_CONFIG.instagramHandle} en Instagram</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-75" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
