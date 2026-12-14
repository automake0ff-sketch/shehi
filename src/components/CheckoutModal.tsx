import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  X,
  MessageCircle,
  CheckCircle2,
  Copy,
  Check,
  AlertCircle,
  ArrowLeft,
  SlidersHorizontal,
  Clock,
  Store,
  Truck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatEuro } from '../utils/format';
import {
  buildOrderWhatsAppMessage,
  buildWhatsAppUrl,
  OrderCheckoutData,
} from '../utils/whatsapp';

export const CheckoutModal: React.FC = () => {
  const {
    config,
    cart,
    cartSubtotalBase,
    cartExtrasTotal,
    cartGrandTotal,
    cartHasPendingPrice,
    isCheckoutOpen,
    setCheckoutOpen,
    setAdminOpen,
    showToast,
  } = useStore();

  const { business } = config;
  const [step, setStep] = useState<'form' | 'summary' | 'sent'>('form');
  const [copied, setCopied] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const defaultModality: 'pickup' | 'delivery' = business.pickupEnabled
    ? 'pickup'
    : business.deliveryEnabled
    ? 'delivery'
    : 'pickup';

  const [form, setForm] = useState<OrderCheckoutData>({
    customerName: '',
    customerPhone: '',
    modality: defaultModality,
    desiredTime: business.reservationSlots[0] || '20:30',
    address: '',
    observations: '',
    paymentMethod: business.paymentMethods[0] || 'Pendiente de confirmar',
  });

  const modalityLabel = useMemo(() => {
    if (form.modality === 'delivery') {
      return business.deliveryConfirmed
        ? 'Entrega a domicilio'
        : 'Entrega a domicilio (Pendiente de confirmar disponibilidad)';
    }
    return business.pickupConfirmed
      ? 'Recoger en establecimiento (C. Llerena, 2, local 6, Sevilla)'
      : 'Recoger en establecimiento (Pendiente de confirmar con el local)';
  }, [form.modality, business.deliveryConfirmed, business.pickupConfirmed]);

  const generatedMessage = useMemo(
    () =>
      buildOrderWhatsAppMessage(
        cart,
        form,
        cartSubtotalBase,
        cartExtrasTotal,
        cartGrandTotal,
        cartHasPendingPrice,
        modalityLabel,
        business.paymentConfirmed
      ),
    [
      cart,
      form,
      cartSubtotalBase,
      cartExtrasTotal,
      cartGrandTotal,
      cartHasPendingPrice,
      modalityLabel,
      business.paymentConfirmed,
    ]
  );

  const whatsappUrl = buildWhatsAppUrl(business.whatsappNumber, generatedMessage);

  if (!isCheckoutOpen) return null;

  const validateAndProceed = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!form.customerName.trim()) {
      nextErrors.customerName = 'Introduce tu nombre.';
    }
    if (!form.customerPhone.trim() || form.customerPhone.replace(/\D/g, '').length < 7) {
      nextErrors.customerPhone = 'Introduce un teléfono de contacto válido.';
    }
    if (form.modality === 'delivery' && !form.address.trim()) {
      nextErrors.address = 'Indica la dirección de entrega.';
    }
    if (!form.desiredTime.trim()) {
      nextErrors.desiredTime = 'Selecciona o indica una hora deseada.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setStep('summary');
    }
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(generatedMessage);
      setCopied(true);
      showToast('Mensaje de pedido copiado al portapapeles');
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      showToast('No se pudo copiar automáticamente; selecciona el texto manualmente');
    }
  };

  const handleSendWhatsApp = () => {
    if (whatsappUrl) {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      setStep('sent');
    } else {
      showToast('Configura primero un número de WhatsApp en el panel demo o copia el mensaje.');
    }
  };

  const closeModal = () => {
    setCheckoutOpen(false);
    window.setTimeout(() => setStep('form'), 250);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeModal}
          className="fixed inset-0 bg-black/85 backdrop-blur-sm"
        />

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.97 }}
          className="relative z-10 w-full max-w-2xl max-h-[92vh] overflow-y-auto bg-[#161311] border border-[#F5EBDD]/15 rounded-t-3xl sm:rounded-3xl shadow-2xl p-6 sm:p-8"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#F5EBDD]/12">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-[#B52B26] font-semibold">
                Pedido por WhatsApp · {business.name}
              </span>
              <h2 className="font-display text-3xl font-bold uppercase text-[#F5EBDD] mt-1">
                {step === 'form'
                  ? 'Datos del Pedido'
                  : step === 'summary'
                  ? 'Resumen antes de enviar'
                  : 'Pendiente de confirmación'}
              </h2>
            </div>

            <button
              type="button"
              onClick={closeModal}
              aria-label="Cerrar checkout"
              className="w-10 h-10 rounded-full bg-[#221C18] text-[#F5EBDD] flex items-center justify-center hover:bg-[#B52B26] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* STEP 1: FORM */}
          {step === 'form' && (
            <form onSubmit={validateAndProceed} className="pt-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#F5EBDD]/70 mb-1.5 font-semibold">
                    Nombre completo *
                  </label>
                  <input
                    type="text"
                    value={form.customerName}
                    onChange={(e) => setForm((p) => ({ ...p, customerName: e.target.value }))}
                    placeholder="Tu nombre"
                    className="w-full px-4 py-3 rounded-xl bg-[#111111] border border-[#F5EBDD]/15 text-sm text-[#F5EBDD] focus:outline-none focus:border-[#B52B26]"
                  />
                  {errors.customerName && (
                    <p className="text-xs text-[#B52B26] mt-1">{errors.customerName}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#F5EBDD]/70 mb-1.5 font-semibold">
                    Teléfono de contacto *
                  </label>
                  <input
                    type="tel"
                    value={form.customerPhone}
                    onChange={(e) => setForm((p) => ({ ...p, customerPhone: e.target.value }))}
                    placeholder="Ej. 600 000 000"
                    className="w-full px-4 py-3 rounded-xl bg-[#111111] border border-[#F5EBDD]/15 text-sm text-[#F5EBDD] focus:outline-none focus:border-[#B52B26]"
                  />
                  {errors.customerPhone && (
                    <p className="text-xs text-[#B52B26] mt-1">{errors.customerPhone}</p>
                  )}
                </div>
              </div>

              {/* Modality */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#F5EBDD]/70 mb-2 font-semibold">
                  Modalidad de pedido
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {business.pickupEnabled && (
                    <button
                      type="button"
                      onClick={() => setForm((p) => ({ ...p, modality: 'pickup' }))}
                      className={`p-3.5 rounded-2xl border text-left flex items-start gap-3 transition-all cursor-pointer ${
                        form.modality === 'pickup'
                          ? 'bg-[#B52B26]/18 border-[#B52B26] text-[#F5EBDD]'
                          : 'bg-[#111111] border-[#F5EBDD]/12 text-[#F5EBDD]/70'
                      }`}
                    >
                      <Store className="w-5 h-5 text-[#B52B26] shrink-0 mt-0.5" />
                      <div>
                        <div className="font-semibold text-sm">Recoger en local</div>
                        <div className="text-[11px] text-[#F5EBDD]/60 mt-0.5">
                          {business.address} ({business.pickupConfirmed ? 'Confirmado' : 'Demo'})
                        </div>
                      </div>
                    </button>
                  )}

                  {business.deliveryEnabled ? (
                    <button
                      type="button"
                      onClick={() => setForm((p) => ({ ...p, modality: 'delivery' }))}
                      className={`p-3.5 rounded-2xl border text-left flex items-start gap-3 transition-all cursor-pointer ${
                        form.modality === 'delivery'
                          ? 'bg-[#B52B26]/18 border-[#B52B26] text-[#F5EBDD]'
                          : 'bg-[#111111] border-[#F5EBDD]/12 text-[#F5EBDD]/70'
                      }`}
                    >
                      <Truck className="w-5 h-5 text-[#B52B26] shrink-0 mt-0.5" />
                      <div>
                        <div className="font-semibold text-sm">Entrega a domicilio</div>
                        <div className="text-[11px] text-[#F5EBDD]/60 mt-0.5">
                          {business.deliveryConfirmed ? 'Disponible' : 'Pendiente de confirmar'}
                        </div>
                      </div>
                    </button>
                  ) : (
                    <div className="p-3.5 rounded-2xl border border-dashed border-[#F5EBDD]/15 bg-[#111111]/50 text-xs text-[#F5EBDD]/55 flex items-start gap-2.5">
                      <Truck className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>
                        Entrega a domicilio desactivada hasta confirmación oficial del local (editable en Configurar Demo).
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {form.modality === 'delivery' && business.deliveryEnabled && (
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#F5EBDD]/70 mb-1.5 font-semibold">
                    Dirección de entrega en Sevilla *
                  </label>
                  <input
                    type="text"
                    value={form.address}
                    onChange={(e) => setForm((p) => ({ ...p, address: e.target.value }))}
                    placeholder="Calle, número, piso / puerta..."
                    className="w-full px-4 py-3 rounded-xl bg-[#111111] border border-[#F5EBDD]/15 text-sm text-[#F5EBDD] focus:outline-none focus:border-[#B52B26]"
                  />
                  {errors.address && (
                    <p className="text-xs text-[#B52B26] mt-1">{errors.address}</p>
                  )}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#F5EBDD]/70 mb-1.5 font-semibold">
                    Hora deseada *
                  </label>
                  <div className="relative">
                    <Clock className="w-4 h-4 text-[#F5EBDD]/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={form.desiredTime}
                      onChange={(e) => setForm((p) => ({ ...p, desiredTime: e.target.value }))}
                      placeholder="Ej. 21:15 o Lo antes posible"
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#111111] border border-[#F5EBDD]/15 text-sm text-[#F5EBDD] focus:outline-none focus:border-[#B52B26]"
                    />
                  </div>
                  {errors.desiredTime && (
                    <p className="text-xs text-[#B52B26] mt-1">{errors.desiredTime}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#F5EBDD]/70 mb-1.5 font-semibold">
                    Método de pago
                  </label>
                  {business.paymentConfirmed ? (
                    <select
                      value={form.paymentMethod}
                      onChange={(e) => setForm((p) => ({ ...p, paymentMethod: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl bg-[#111111] border border-[#F5EBDD]/15 text-sm text-[#F5EBDD] focus:outline-none focus:border-[#B52B26]"
                    >
                      {business.paymentMethods.map((pm) => (
                        <option key={pm} value={pm}>
                          {pm}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <div className="px-4 py-3 rounded-xl bg-[#111111]/70 border border-[#F5EBDD]/10 text-xs text-[#F5EBDD]/65">
                      Pendiente de confirmar con el establecimiento
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#F5EBDD]/70 mb-1.5 font-semibold">
                  Observaciones generales
                </label>
                <textarea
                  rows={2}
                  value={form.observations}
                  onChange={(e) => setForm((p) => ({ ...p, observations: e.target.value }))}
                  placeholder="Alergias, cubiertos, indicaciones adicionales..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#111111] border border-[#F5EBDD]/15 text-sm text-[#F5EBDD] focus:outline-none focus:border-[#B52B26]"
                />
              </div>

              <div className="pt-3 flex items-center justify-between gap-4 border-t border-[#F5EBDD]/10">
                <div>
                  <span className="text-xs text-[#F5EBDD]/60 block">Total estimado</span>
                  <span className="font-display text-2xl font-bold text-[#F5EBDD] tabular-nums">
                    {formatEuro(cartGrandTotal)}
                  </span>
                </div>
                <button
                  type="submit"
                  className="px-7 py-3.5 rounded-2xl bg-[#B52B26] hover:bg-[#9E231F] text-white font-display tracking-wider text-base uppercase shadow-lg shadow-[#B52B26]/25 cursor-pointer"
                >
                  Revisar resumen
                </button>
              </div>
            </form>
          )}

          {/* STEP 2: SUMMARY & WHATSAPP LAUNCH */}
          {step === 'summary' && (
            <div className="pt-6 space-y-5">
              {/* WhatsApp Configuration Status Alert */}
              {!whatsappUrl ? (
                <div className="p-4 rounded-2xl bg-amber-950/35 border border-amber-500/40 space-y-2.5">
                  <div className="flex items-start gap-2.5 text-sm text-amber-200 font-semibold">
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                    <span>Estado de Demostración: Teléfono de WhatsApp sin configurar</span>
                  </div>
                  <p className="text-xs text-[#F5EBDD]/80 leading-relaxed">
                    No inventamos un teléfono oficial de Chechi&apos;s. Puedes copiar el mensaje estructurado ahora mismo o introducir el número real de WhatsApp en el panel de configuración demo para probar el enlace directo <code className="text-[#F5EBDD]">wa.me</code>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setCheckoutOpen(false);
                      setAdminOpen(true);
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F5EBDD] text-[#111111] text-xs font-bold cursor-pointer"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    <span>Configurar WhatsApp en Demo</span>
                  </button>
                </div>
              ) : (
                <div className="p-3.5 rounded-2xl bg-emerald-950/30 border border-emerald-500/35 text-xs text-emerald-200 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>
                    Enlace listo hacia +{business.whatsappNumber}. El pedido solo quedará confirmado cuando el restaurante responda.
                  </span>
                </div>
              )}

              {/* Generated Message Preview */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs uppercase tracking-wider text-[#F5EBDD]/65 font-semibold">
                    Vista previa del mensaje de WhatsApp
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center gap-1.5 text-xs text-[#F5EBDD]/80 hover:text-white cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copiado' : 'Copiar texto'}</span>
                  </button>
                </div>
                <pre className="p-4 rounded-2xl bg-[#111111] border border-[#F5EBDD]/12 text-xs text-[#F5EBDD]/90 whitespace-pre-wrap font-sans leading-relaxed max-h-64 overflow-y-auto">
                  {generatedMessage}
                </pre>
              </div>

              <div className="p-3.5 rounded-xl bg-[#1D1815] border border-[#F5EBDD]/10 text-xs text-[#F5EBDD]/75">
                Importante: abrir WhatsApp envía tu solicitud al establecimiento, pero <strong>no confirma el pedido automáticamente</strong> hasta recibir respuesta de Chechi&apos;s.
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setStep('form')}
                  className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl border border-[#F5EBDD]/15 text-sm text-[#F5EBDD] hover:bg-[#F5EBDD]/5 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Editar datos</span>
                </button>

                <div className="flex flex-wrap gap-2.5 flex-1 sm:flex-initial justify-end">
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="px-4 py-3.5 rounded-2xl bg-[#221C18] border border-[#F5EBDD]/15 text-xs sm:text-sm font-semibold text-[#F5EBDD] cursor-pointer"
                  >
                    Copiar mensaje
                  </button>
                  <button
                    type="button"
                    onClick={handleSendWhatsApp}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#25D366] hover:bg-[#20BD5A] text-[#111111] font-display tracking-wider text-base uppercase font-bold shadow-lg shadow-[#25D366]/20 cursor-pointer"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>ENVIAR PEDIDO POR WHATSAPP</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: PENDING CONFIRMATION */}
          {step === 'sent' && (
            <div className="pt-8 pb-4 text-center space-y-5">
              <div className="w-16 h-16 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-300 flex items-center justify-center mx-auto">
                <Clock className="w-8 h-8" />
              </div>
              <div className="space-y-2 max-w-md mx-auto">
                <h3 className="font-display text-2xl uppercase text-[#F5EBDD]">
                  Solicitud enviada · Pendiente de confirmación
                </h3>
                <p className="text-sm text-[#F5EBDD]/75 leading-relaxed">
                  Se ha abierto WhatsApp con tu pedido preparado. Tu pedido solo quedará confirmado cuando el equipo de {business.name} responda aceptando disponibilidad y hora.
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="px-5 py-2.5 rounded-xl bg-[#221C18] border border-[#F5EBDD]/15 text-sm text-[#F5EBDD] cursor-pointer"
                >
                  Copiar mensaje de respaldo
                </button>
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-6 py-2.5 rounded-xl bg-[#B52B26] text-white text-sm font-semibold cursor-pointer"
                >
                  Volver a la web
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
