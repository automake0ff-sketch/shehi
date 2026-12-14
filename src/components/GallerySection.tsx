import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Eye, Instagram, X, ZoomIn, ZoomOut } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { GalleryItem } from '../types/chechis';

export const GallerySection: React.FC = () => {
  const { config } = useStore();
  const [selected, setSelected] = useState<GalleryItem | null>(null);
  const [zoomLevel, setZoomLevel] = useState<1 | 1.8>(1);

  const openLightbox = (item: GalleryItem) => {
    setSelected(item);
    setZoomLevel(1);
  };

  return (
    <section id="galeria" className="py-20 sm:py-28 bg-[#141110] border-t border-[#F5EBDD]/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs uppercase tracking-[0.22em] text-[#B52B26] font-semibold block">
              Experiencia Visual de Producto
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-[#F5EBDD]">
              TEXTURAS, QUESO &amp; FUEGO
            </h2>
            <p className="text-sm sm:text-base text-[#F5EBDD]/70 leading-relaxed">
              Primeros planos de fundido, miga tostada y elaboraciones de cocina canadiense. Galería provisional de demostración lista para sustituirse por fotografía oficial de {config.business.instagramHandle}.
            </p>
          </div>

          <a
            href={config.business.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-[#1D1815] hover:bg-[#26201C] border border-[#F5EBDD]/15 text-sm font-semibold text-[#F5EBDD] transition-all self-start lg:self-auto"
          >
            <Instagram className="w-4 h-4 text-[#B52B26]" />
            <span>Ver fotos reales en {config.business.instagramHandle}</span>
          </a>
        </div>

        {/* Editorial Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {config.galleryItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              onClick={() => openLightbox(item)}
              className={`group relative rounded-3xl overflow-hidden border border-[#F5EBDD]/12 bg-[#111111] cursor-pointer ${
                item.aspect === 'wide' ? 'sm:col-span-2 lg:col-span-1' : ''
              } aspect-[4/3] sm:aspect-[5/4]`}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/25 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

              <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-full bg-[#111111]/80 backdrop-blur-md border border-[#F5EBDD]/15 text-[10px] uppercase tracking-wider text-[#F5EBDD]/85">
                  {item.tag}
                </span>
                <span className="w-8 h-8 rounded-full bg-[#111111]/80 border border-[#F5EBDD]/20 text-[#F5EBDD] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Eye className="w-4 h-4" />
                </span>
              </div>

              <div className="absolute bottom-4 left-5 right-5 transform translate-y-1 group-hover:translate-y-0 transition-transform">
                <h3 className="font-display text-2xl font-bold uppercase text-[#F5EBDD]">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#F5EBDD]/75 mt-1 leading-snug">
                  {item.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox with Interactive Zoom */}
      <AnimatePresence>
        {selected && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="fixed inset-0 bg-black/90 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              className="relative z-10 max-w-4xl w-full bg-[#151210] border border-[#F5EBDD]/15 rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#F5EBDD]/10">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-[#B52B26] font-semibold">
                    {selected.tag}
                  </span>
                  <h4 className="font-display text-xl uppercase text-[#F5EBDD]">{selected.title}</h4>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setZoomLevel((z) => (z === 1 ? 1.8 : 1))}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#221C18] border border-[#F5EBDD]/15 text-xs text-[#F5EBDD] cursor-pointer"
                  >
                    {zoomLevel === 1 ? <ZoomIn className="w-3.5 h-3.5" /> : <ZoomOut className="w-3.5 h-3.5" />}
                    <span>{zoomLevel === 1 ? 'Zoom 1.8x' : 'Vista normal'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    aria-label="Cerrar imagen"
                    className="w-9 h-9 rounded-full bg-[#221C18] text-[#F5EBDD] flex items-center justify-center hover:bg-[#B52B26] transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="relative aspect-[16/10] bg-black overflow-auto flex items-center justify-center">
                <img
                  src={selected.image}
                  alt={selected.title}
                  onClick={() => setZoomLevel((z) => (z === 1 ? 1.8 : 1))}
                  style={{ transform: `scale(${zoomLevel})` }}
                  className="max-h-[70vh] w-auto object-contain transition-transform duration-300 cursor-zoom-in"
                />
              </div>

              <div className="px-5 py-3.5 bg-[#111111] flex flex-wrap items-center justify-between gap-2 text-xs text-[#F5EBDD]/75">
                <span>{selected.caption}</span>
                {selected.isProvisionalImage && (
                  <span className="text-[#F5EBDD]/50">
                    Imagen provisional · No representa fotografía oficial del establecimiento
                  </span>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
