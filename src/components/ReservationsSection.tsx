import React, { useMemo, useState } from 'react';
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock,
  MessageCircle,
  Users,
  AlertCircle,
  Copy,
  Check,
  SlidersHorizontal,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { buildReservationWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';

const WEEKDAYS_ES = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
const MONTHS_ES = [
  'Enero',
  'Febrero',
  'Marzo',
  'Abril',
  'Mayo',
  'Junio',
  'Julio',
  'Agosto',
  'Septiembre',
  'Octubre',
  'Noviembre',
  'Diciembre',
];

function formatDateYMD(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export const ReservationsSection: React.FC = () => {
  const { config, setAdminOpen, showToast } = useStore();
  const { business } = config;

  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const [viewMonth, setViewMonth] = useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1)
  );
  const [selectedDate, setSelectedDate] = useState<string>(() => formatDateYMD(today));
  const [selectedTime, setSelectedTime] = useState<string>(
    () => business.reservationSlots[0] || '21:15'
  );
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [observations, setObservations] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedNotice, setSubmittedNotice] = useState(false);
  const [copied, setCopied] = useState(false);

  const calendarDays = useMemo(() => {
    const year = viewMonth.getFullYear();
    const month = viewMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    // Monday = 0 ... Sunday = 6
    const startOffset = (firstDay.getDay() + 6) % 7;

    const cells: Array<{ date: Date | null; ymd: string }> = [];
    for (let i = 0; i < startOffset; i++) {
      cells.push({ date: null, ymd: `empty-${i}` });
    }
    for (let day = 1; day <= lastDay.getDate(); day++) {
      const d = new Date(year, month, day);
      cells.push({ date: d, ymd: formatDateYMD(d) });
    }
    return cells;
  }, [viewMonth]);

  const message = useMemo(
    () =>
      buildReservationWhatsAppMessage({
        name: name || '[Nombre]',
        phone: phone || '[Teléfono]',
        guests,
        date: selectedDate,
        time: selectedTime,
        observations,
      }),
    [name, phone, guests, selectedDate, selectedTime, observations]
  );

  const whatsappUrl = buildWhatsAppUrl(business.whatsappNumber, message);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!name.trim()) nextErrors.name = 'Introduce tu nombre.';
    if (!phone.trim() || phone.replace(/\D/g, '').length < 7) {
      nextErrors.phone = 'Introduce un teléfono válido.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmittedNotice(true);
    if (whatsappUrl) {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    } else {
      showToast('Solicitud generada en modo demo. Configura el WhatsApp en el panel o copia el texto.');
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      showToast('Solicitud de reserva copiada');
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      showToast('Copia manualmente el texto de la vista previa');
    }
  };

  return (
    <section id="reservas" className="py-20 sm:py-28 bg-[#111111] border-t border-[#F5EBDD]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#B52B26] font-semibold">
              <CalendarDays className="w-3.5 h-3.5" />
              <span>Reservas de Mesa</span>
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-[#F5EBDD]">
              SOLICITA TU MESA EN SEVILLA
            </h2>
            <p className="text-sm sm:text-base text-[#F5EBDD]/70 leading-relaxed">
              Elige fecha, franja horaria orientativa y número de comensales. Enviaremos tu solicitud estructurada por WhatsApp para que Chechi&apos;s confirme la disponibilidad real.
            </p>
          </div>

          <div className="flex items-start gap-2.5 px-4 py-3 rounded-2xl bg-[#1A1614] border border-[#F5EBDD]/15 max-w-md text-xs text-[#F5EBDD]/75">
            <AlertCircle className="w-4 h-4 text-[#F2A922] shrink-0 mt-0.5" />
            <span>
              {business.reservationNote} Los horarios mostrados son orientativos hasta confirmación del local.
            </span>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          {/* Left: Visual Calendar & Time Slots */}
          <div className="lg:col-span-6 bg-[#171412] border border-[#F5EBDD]/15 rounded-3xl p-5 sm:p-7 space-y-6">
            {/* Calendar Header */}
            <div className="flex items-center justify-between">
              <h3 className="font-display text-2xl uppercase text-[#F5EBDD]">
                {MONTHS_ES[viewMonth.getMonth()]} {viewMonth.getFullYear()}
              </h3>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setViewMonth((d) => new Date(d.getFullYear(), d.getMonth() - 1, 1))
                  }
                  className="w-9 h-9 rounded-xl bg-[#111111] border border-[#F5EBDD]/15 flex items-center justify-center text-[#F5EBDD] hover:border-[#B52B26] cursor-pointer"
                  aria-label="Mes anterior"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setViewMonth((d) => new Date(d.getFullYear(), d.getMonth() + 1, 1))
                  }
                  className="w-9 h-9 rounded-xl bg-[#111111] border border-[#F5EBDD]/15 flex items-center justify-center text-[#F5EBDD] hover:border-[#B52B26] cursor-pointer"
                  aria-label="Mes siguiente"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Weekday Headers */}
            <div className="grid grid-cols-7 gap-1.5 text-center text-[11px] font-semibold uppercase tracking-wider text-[#F5EBDD]/50">
              {WEEKDAYS_ES.map((w) => (
                <div key={w} className="py-1">
                  {w}
                </div>
              ))}
            </div>

            {/* Days Grid */}
            <div className="grid grid-cols-7 gap-1.5">
              {calendarDays.map((cell) => {
                if (!cell.date) {
                  return <div key={cell.ymd} className="h-10" />;
                }
                const isPast = cell.date < today;
                const isSelected = cell.ymd === selectedDate;
                const isSuggestedOpen = business.openWeekdays.includes(cell.date.getDay());

                return (
                  <button
                    key={cell.ymd}
                    type="button"
                    disabled={isPast}
                    onClick={() => setSelectedDate(cell.ymd)}
                    className={`h-10 sm:h-11 rounded-xl text-sm font-medium relative transition-all flex flex-col items-center justify-center ${
                      isPast
                        ? 'text-[#F5EBDD]/20 cursor-not-allowed'
                        : isSelected
                        ? 'bg-[#B52B26] text-white font-bold shadow-md shadow-[#B52B26]/30 cursor-pointer'
                        : 'bg-[#111111] text-[#F5EBDD]/85 border border-[#F5EBDD]/10 hover:border-[#F5EBDD]/40 cursor-pointer'
                    }`}
                  >
                    <span>{cell.date.getDate()}</span>
                    {!isPast && isSuggestedOpen && !isSelected && (
                      <span className="w-1 h-1 rounded-full bg-[#B52B26] absolute bottom-1.5" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between text-[11px] text-[#F5EBDD]/55 pt-1">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#B52B26]" />
                Días orientativos en demo (editables en panel)
              </span>
              <span>Fecha elegida: {selectedDate}</span>
            </div>

            {/* Time Slots */}
            <div className="pt-4 border-t border-[#F5EBDD]/10 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-wider text-[#F5EBDD]/70 font-semibold inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#B52B26]" />
                  <span>Hora orientativa</span>
                </span>
                <span className="text-[11px] text-[#F5EBDD]/50">Sujeta a confirmación</span>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {business.reservationSlots.map((slot) => {
                  const active = selectedTime === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedTime(slot)}
                      className={`py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer tabular-nums ${
                        active
                          ? 'bg-[#F5EBDD] text-[#111111] border-[#F5EBDD]'
                          : 'bg-[#111111] text-[#F5EBDD]/80 border-[#F5EBDD]/12 hover:border-[#F5EBDD]/35'
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Guest Details & WhatsApp Preview */}
          <div className="lg:col-span-6 bg-[#171412] border border-[#F5EBDD]/15 rounded-3xl p-5 sm:p-7 space-y-5">
            {/* Guests Stepper */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#F5EBDD]/70 mb-2 font-semibold">
                Número de comensales
              </label>
              <div className="flex items-center justify-between p-3 rounded-2xl bg-[#111111] border border-[#F5EBDD]/12">
                <div className="flex items-center gap-2.5 text-sm text-[#F5EBDD]">
                  <Users className="w-4 h-4 text-[#B52B26]" />
                  <span>{guests} {guests === 1 ? 'persona' : 'personas'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setGuests((g) => Math.max(1, g - 1))}
                    className="w-9 h-9 rounded-xl bg-[#1E1916] hover:bg-[#2A231F] text-[#F5EBDD] font-bold cursor-pointer"
                  >
                    -
                  </button>
                  <button
                    type="button"
                    onClick={() => setGuests((g) => Math.min(16, g + 1))}
                    className="w-9 h-9 rounded-xl bg-[#1E1916] hover:bg-[#2A231F] text-[#F5EBDD] font-bold cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#F5EBDD]/70 mb-1.5 font-semibold">
                  Nombre *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Tu nombre"
                  className="w-full px-4 py-3 rounded-xl bg-[#111111] border border-[#F5EBDD]/15 text-sm text-[#F5EBDD] focus:outline-none focus:border-[#B52B26]"
                />
                {errors.name && <p className="text-xs text-[#B52B26] mt-1">{errors.name}</p>}
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#F5EBDD]/70 mb-1.5 font-semibold">
                  Teléfono *
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="600 000 000"
                  className="w-full px-4 py-3 rounded-xl bg-[#111111] border border-[#F5EBDD]/15 text-sm text-[#F5EBDD] focus:outline-none focus:border-[#B52B26]"
                />
                {errors.phone && <p className="text-xs text-[#B52B26] mt-1">{errors.phone}</p>}
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#F5EBDD]/70 mb-1.5 font-semibold">
                Observaciones (alergias, carrito bebé, terraza...)
              </label>
              <textarea
                rows={2}
                value={observations}
                onChange={(e) => setObservations(e.target.value)}
                placeholder="Indica cualquier preferencia para tu mesa..."
                className="w-full px-4 py-2.5 rounded-xl bg-[#111111] border border-[#F5EBDD]/15 text-sm text-[#F5EBDD] focus:outline-none focus:border-[#B52B26]"
              />
            </div>

            {/* Live WhatsApp Message Preview */}
            <div className="bg-[#111111] border border-[#F5EBDD]/10 rounded-2xl p-4 space-y-2">
              <div className="flex items-center justify-between text-xs text-[#F5EBDD]/60">
                <span className="uppercase tracking-wider font-semibold">Mensaje a enviar</span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 text-[#F5EBDD]/80 hover:text-white cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copiado' : 'Copiar'}</span>
                </button>
              </div>
              <pre className="text-xs text-[#F5EBDD]/85 whitespace-pre-wrap font-sans leading-relaxed">
                {message}
              </pre>
            </div>

            {submittedNotice && (
              <div className="p-3.5 rounded-2xl bg-amber-950/35 border border-amber-500/40 text-xs text-amber-200 space-y-2">
                <p>
                  <strong>Solicitud pendiente de confirmación:</strong>{' '}
                  {whatsappUrl
                    ? `Se ha generado tu solicitud para el ${selectedDate} a las ${selectedTime}. Tu mesa solo estará reservada cuando ${business.name} te responda.`
                    : `El teléfono de WhatsApp del local aún está en modo demostración. Puedes copiar el mensaje o configurarlo en el panel demo.`}
                </p>
                {!whatsappUrl && (
                  <button
                    type="button"
                    onClick={() => setAdminOpen(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F5EBDD] text-[#111111] font-semibold cursor-pointer"
                  >
                    <SlidersHorizontal className="w-3 h-3" />
                    <span>Configurar número en Demo</span>
                  </button>
                )}
              </div>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2.5 py-4 px-6 rounded-2xl bg-[#B52B26] hover:bg-[#9E231F] text-white font-display tracking-wider text-lg uppercase shadow-lg shadow-[#B52B26]/25 transition-all active:scale-95 cursor-pointer"
            >
              <MessageCircle className="w-5 h-5" />
              <span>SOLICITAR RESERVA POR WHATSAPP</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};
