import React from 'react';
import { MapPin, Instagram, ExternalLink, MessageCircle } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../config/restaurantConfig';

export const LocationSection: React.FC = () => {
  return (
    <section
      id="ubicacion"
      className="py-16 sm:py-24 bg-[#EDE2D2]/75 border-t border-[#75452F]/15"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Address & Contact Card */}
          <div className="lg:col-span-5 bg-[#F6EFE4] border border-[#75452F]/20 rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-8 shadow-sm">
            <div className="space-y-6">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7A1E24]">
                  Ubicación y contacto
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1F1815] mt-1">
                  Cómo llegar
                </h2>
              </div>

              <div className="p-4 rounded-2xl bg-[#EDE2D2]/75 border border-[#75452F]/20 flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#7A1E24] shrink-0 mt-0.5" />
                <address className="not-italic text-sm text-[#1F1815] leading-relaxed">
                  <strong className="block font-semibold">{RESTAURANT_CONFIG.fullName}</strong>
                  <span>{RESTAURANT_CONFIG.addressLine1}</span>
                  <span className="block">{RESTAURANT_CONFIG.postalCodeCity}</span>
                </address>
              </div>

              {/* Contact Status (No invented phone, email, hours, or delivery) */}
              <div className="p-4 rounded-2xl bg-[#EDE2D2]/50 border border-[#75452F]/15 space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#7A1E24]">
                  <MessageCircle className="w-4 h-4" />
                  <span>Contacto y pedidos</span>
                </div>
                <p className="text-sm font-semibold text-[#1F1815]">
                  {RESTAURANT_CONFIG.whatsappDisabledNotice}
                </p>
                <p className="text-xs text-[#5A463B] leading-relaxed">
                  Para conocer novedades del local o consultar publicaciones recientes, puedes seguir su canal oficial en Instagram.
                </p>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <a
                href={RESTAURANT_CONFIG.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-[#7A1E24] hover:bg-[#5E151A] text-[#F6EFE4] text-sm font-semibold transition-colors"
              >
                <MapPin className="w-4 h-4" />
                <span>Abrir en Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80" />
              </a>

              <a
                href={RESTAURANT_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#EDE2D2] hover:bg-[#E2D2BC] border border-[#75452F]/25 text-[#1F1815] text-sm font-semibold transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#7A1E24]" />
                <span>Instagram oficial ({RESTAURANT_CONFIG.instagramHandle})</span>
              </a>
            </div>
          </div>

          {/* OpenStreetMap Embedded Location */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-[#75452F]/20 bg-[#EDE2D2] min-h-[340px] flex flex-col shadow-sm">
            <iframe
              title="Mapa de ubicación de Chechi's Cocina Canadiense en Calle Llerena 2, Sevilla"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-5.9860%2C37.3990%2C-5.9740%2C37.4068&layer=mapnik&marker=37.40269%2C-5.98024"
              className="w-full flex-1 min-h-[320px] border-0"
              loading="lazy"
            />
            <div className="px-5 py-3 bg-[#F6EFE4] border-t border-[#75452F]/15 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5A463B]">
              <span>{RESTAURANT_CONFIG.fullAddress}</span>
              <a
                href={RESTAURANT_CONFIG.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#7A1E24] hover:underline"
              >
                Ver ruta en Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1F1815] text-[#F6EFE4] py-12 px-4 sm:px-6 lg:px-8 border-t border-[#75452F]/30">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        <div className="md:col-span-5 space-y-2.5">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#7A1E24] text-[#F6EFE4] flex items-center justify-center font-display text-xl font-bold">
              C
            </div>
            <div>
              <span className="font-display text-2xl font-bold block leading-none">
                {RESTAURANT_CONFIG.brandName}
              </span>
              <span className="text-[11px] uppercase tracking-[0.16em] text-[#F6EFE4]/65">
                {RESTAURANT_CONFIG.subtitle}
              </span>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-[#F6EFE4]/75 pt-1">
            {RESTAURANT_CONFIG.fullAddress}
          </p>
        </div>

        <div className="md:col-span-3 space-y-2 text-sm">
          <h3 className="text-xs uppercase tracking-widest text-[#F6EFE4]/55 font-semibold">
            Navegación
          </h3>
          <ul className="space-y-1.5 text-[#F6EFE4]/85">
            <li>
              <a href="#carta" className="hover:text-[#D8BF9F] transition-colors">
                Carta digital
              </a>
            </li>
            <li>
              <a href="#restaurante" className="hover:text-[#D8BF9F] transition-colors">
                El restaurante
              </a>
            </li>
            <li>
              <a href="#ubicacion" className="hover:text-[#D8BF9F] transition-colors">
                Cómo llegar
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4 space-y-2.5 text-sm">
          <h3 className="text-xs uppercase tracking-widest text-[#F6EFE4]/55 font-semibold">
            Canales y pedidos
          </h3>
          <a
            href={RESTAURANT_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[#F6EFE4]/90 hover:text-[#D8BF9F] transition-colors"
          >
            <Instagram className="w-4 h-4 text-[#C89B6E]" />
            <span>Instagram: {RESTAURANT_CONFIG.instagramHandle}</span>
          </a>
          <p className="text-xs text-[#F6EFE4]/70 pt-1">
            {RESTAURANT_CONFIG.whatsappDisabledNotice} (disponible cuando el establecimiento habilite su teléfono oficial).
          </p>
        </div>
      </div>
    </footer>
  );
};
