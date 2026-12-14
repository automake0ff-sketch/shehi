import React from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Instagram,
  ExternalLink,
  Clock,
  MessageCircle,
  Sparkles,
  SlidersHorizontal,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { MapleLeafIcon } from './Navbar';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export const AboutAndLocationSection: React.FC = () => {
  const { config, setAdminOpen, showToast } = useStore();
  const { business } = config;

  const quickContactMsg = `Hola ${business.name}, tengo una consulta sobre vuestra carta y horarios.`;
  const quickWaUrl = buildWhatsAppUrl(business.whatsappNumber, quickContactMsg);

  const handleDirectContact = () => {
    if (quickWaUrl) {
      window.open(quickWaUrl, '_blank', 'noopener,noreferrer');
    } else {
      showToast('Teléfono de WhatsApp pendiente de configurar en Demo. Abriendo configuración...');
      setAdminOpen(true);
    }
  };

  return (
    <>
      {/* SECTION 10: ABOUT CHECHI'S */}
      <section
        id="nosotros"
        className="py-20 sm:py-28 bg-[#F5EBDD] text-[#111111] relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111111] text-[#F5EBDD] text-xs uppercase tracking-[0.2em] font-semibold">
                <MapleLeafIcon className="w-3.5 h-3.5 text-[#B52B26]" />
                <span>Identidad Gastronómica · Sevilla</span>
              </div>

              <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold uppercase tracking-tight leading-[0.95] text-[#111111]">
                MORE THAN FOOD.
                <span className="block text-[#B52B26]">IT&apos;S CHECHI&apos;S.</span>
              </h2>

              <p className="font-editorial italic text-2xl sm:text-3xl text-[#75452F]">
                Cocina canadiense independiente, cercana y hecha sin prisas.
              </p>

              <div className="space-y-4 text-base text-[#111111]/80 leading-relaxed max-w-2xl">
                <p>
                  En <strong>{business.name}</strong> apostamos por el carácter propio frente a las cadenas impersonales: hamburguesas artesanales pensadas para que las personalices a tu gusto y guiños directos a la cocina reconfortante canadiense.
                </p>
                <p>
                  Cada elaboración parte de recetas propias y preparaciones caseras cuidadas en cocina, combinando texturas crujientes, quesos fundentes y salsas de autor en un ambiente cercano en Sevilla.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={business.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-4 rounded-2xl bg-[#111111] hover:bg-[#B52B26] text-[#F5EBDD] font-display tracking-wider text-base uppercase transition-colors shadow-xl"
                >
                  <Instagram className="w-5 h-5" />
                  <span>Descubre sus publicaciones en {business.instagramHandle}</span>
                  <ExternalLink className="w-4 h-4 opacity-70" />
                </a>
              </div>
            </motion.div>

            {/* Right Visual Editorial Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5 relative"
            >
              <div className="rounded-3xl overflow-hidden border-2 border-[#111111]/15 shadow-2xl bg-[#111111] relative aspect-[4/5]">
                <img
                  src="/images/burger-maple.jpg"
                  alt="Elaboración artesanal Chechi's (imagen provisional)"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-[#F5EBDD] space-y-1">
                  <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-[#F5EBDD]/70">
                    <Sparkles className="w-3.5 h-3.5 text-[#B52B26]" />
                    Visual provisional de demostración
                  </span>
                  <p className="font-display text-2xl uppercase">
                    Recetas propias &amp; toque canadiense
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 11: LOCATION & CONTACT */}
      <section id="ubicacion" className="py-20 sm:py-28 bg-[#141110] border-t border-[#F5EBDD]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Info Card */}
            <div className="lg:col-span-5 bg-[#1A1614] border border-[#F5EBDD]/15 rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-8">
              <div className="space-y-6">
                <div>
                  <span className="text-xs uppercase tracking-[0.22em] text-[#B52B26] font-semibold">
                    Ubicación &amp; Contacto
                  </span>
                  <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase text-[#F5EBDD] mt-1">
                    VEN A VISITARNOS
                  </h2>
                </div>

                {/* Confirmed Address */}
                <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#111111] border border-[#F5EBDD]/10">
                  <MapPin className="w-5 h-5 text-[#B52B26] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-[#F5EBDD]">{business.name}</h3>
                    <p className="text-sm text-[#F5EBDD]/80 mt-0.5">
                      {business.address}, {business.city}
                    </p>
                  </div>
                </div>

                {/* Editable Hours (Pending confirmation unless marked) */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase tracking-widest text-[#F5EBDD]/65 font-semibold inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#B52B26]" />
                      <span>Horarios</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setAdminOpen(true)}
                      className="text-[11px] text-[#F5EBDD]/60 hover:text-[#F5EBDD] underline cursor-pointer"
                    >
                      Editar horarios
                    </button>
                  </div>
                  <div className="space-y-2">
                    {business.hours.map((entry) => (
                      <div
                        key={entry.id}
                        className="p-3 rounded-xl bg-[#111111] border border-[#F5EBDD]/10 flex items-center justify-between gap-3 text-xs sm:text-sm"
                      >
                        <div>
                          <div className="font-medium text-[#F5EBDD]">{entry.label}</div>
                          <div className="text-[#F5EBDD]/65 mt-0.5">{entry.hours}</div>
                        </div>
                        <span
                          className={`shrink-0 px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-wider font-semibold ${
                            entry.confirmed
                              ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/35'
                              : 'bg-amber-950/70 text-amber-200 border border-amber-500/35'
                          }`}
                        >
                          {entry.confirmed ? 'Confirmado' : 'Pendiente'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <a
                  href={business.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl bg-[#F5EBDD] hover:bg-white text-[#111111] font-display tracking-wider text-sm uppercase font-bold transition-colors"
                >
                  <MapPin className="w-4 h-4 text-[#B52B26]" />
                  <span>Abrir Google Maps</span>
                </a>

                <button
                  type="button"
                  onClick={handleDirectContact}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl bg-[#B52B26] hover:bg-[#9E231F] text-white font-display tracking-wider text-sm uppercase font-bold transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{quickWaUrl ? 'Contactar WhatsApp' : 'WhatsApp (Demo)'}</span>
                </button>

                <a
                  href={business.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sm:col-span-2 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-[#111111] hover:bg-[#1E1916] border border-[#F5EBDD]/15 text-sm font-medium text-[#F5EBDD] transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#B52B26]" />
                  <span>Instagram oficial: {business.instagramHandle}</span>
                </a>
              </div>
            </div>

            {/* Interactive Map Embed */}
            <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-[#F5EBDD]/15 bg-[#111111] min-h-[380px] relative flex flex-col">
              <iframe
                title="Mapa ubicación Chechi's Cocina Canadiense Sevilla"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-5.9860%2C37.3995%2C-5.9735%2C37.4075&layer=mapnik&marker=37.4036%2C-5.9794"
                className="w-full flex-1 min-h-[360px] grayscale-[45%] contrast-[1.05] invert-[90%] hue-rotate-180 border-0"
                loading="lazy"
              />
              <div className="p-4 bg-[#171412] border-t border-[#F5EBDD]/12 flex flex-wrap items-center justify-between gap-3 text-xs text-[#F5EBDD]/75">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#B52B26]" />
                  <span>Calle Llerena, 2, local 6 · Sevilla</span>
                </span>
                <button
                  type="button"
                  onClick={() => setAdminOpen(true)}
                  className="inline-flex items-center gap-1.5 text-[#F5EBDD] hover:text-[#B52B26] font-medium cursor-pointer"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>Gestionar datos en Panel Demo</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
