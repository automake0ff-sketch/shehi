import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  X,
  Save,
  RotateCcw,
  Plus,
  Trash2,
  Upload,
  CheckCircle2,
  Download,
  SlidersHorizontal,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { AvailabilityStatus, BuilderOption, MenuCategory, MenuItem } from '../types/chechis';

type AdminTab = 'business' | 'menu' | 'builder' | 'backup';

export const AdminModal: React.FC = () => {
  const {
    config,
    isAdminOpen,
    setAdminOpen,
    updateBusiness,
    upsertMenuItem,
    deleteMenuItem,
    upsertBuilderOption,
    deleteBuilderOption,
    replaceFullConfig,
    resetDemoConfig,
    showToast,
  } = useStore();

  const [tab, setTab] = useState<AdminTab>('business');
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [editingBuilder, setEditingBuilder] = useState<BuilderOption | null>(null);
  const [importJson, setImportJson] = useState('');

  if (!isAdminOpen) return null;

  const { business } = config;

  const handleCreateNewItem = () => {
    const newItem: MenuItem = {
      id: `item-${Date.now()}`,
      name: 'Nuevo Producto Demo',
      category: 'Hamburguesas',
      description: 'Descripción editable pendiente de confirmar.',
      ingredients: ['Pan artesanal', 'Ingrediente principal'],
      removableIngredients: ['Ingrediente principal'],
      allowIngredientRemoval: true,
      price: null,
      priceConfirmed: false,
      availability: 'pending',
      image: '/images/hero-burger.jpg',
      isProvisionalImage: true,
      customizable: true,
      extras: [],
    };
    setEditingItem(newItem);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editingItem) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setEditingItem({
          ...editingItem,
          image: reader.result,
          isProvisionalImage: false,
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveMenuItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;
    upsertMenuItem(editingItem);
    setEditingItem(null);
    showToast(`Producto "${editingItem.name}" guardado en la demo`);
  };

  const handleSaveBuilderOption = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBuilder) return;
    upsertBuilderOption(editingBuilder);
    setEditingBuilder(null);
    showToast(`Opción "${editingBuilder.name}" actualizada`);
  };

  const handleExportJson = async () => {
    const json = JSON.stringify(config, null, 2);
    try {
      await navigator.clipboard.writeText(json);
      showToast('Configuración JSON copiada al portapapeles');
    } catch {
      setImportJson(json);
      showToast('JSON cargado en el cuadro inferior para copiar');
    }
  };

  const handleImportJson = () => {
    try {
      const parsed = JSON.parse(importJson);
      if (!parsed.business || !Array.isArray(parsed.menuItems)) {
        throw new Error('Formato inválido');
      }
      replaceFullConfig(parsed);
      setImportJson('');
      showToast('Configuración importada correctamente');
    } catch {
      showToast('JSON inválido. Verifica la estructura.');
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setAdminOpen(false)}
          className="fixed inset-0 bg-black/85 backdrop-blur-sm"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          className="relative z-10 w-full max-w-5xl max-h-[92vh] bg-[#141110] border border-[#F5EBDD]/15 rounded-3xl shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Top Bar */}
          <div className="px-5 sm:px-7 py-4 border-b border-[#F5EBDD]/12 flex items-center justify-between gap-4 bg-[#191512]">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#B52B26]/20 border border-[#B52B26]/40 text-[#B52B26] flex items-center justify-center">
                <SlidersHorizontal className="w-4 h-4" />
              </div>
              <div>
                <h2 className="font-display text-2xl uppercase text-[#F5EBDD]">
                  Panel de Configuración Demo
                </h2>
                <p className="text-xs text-[#F5EBDD]/60">
                  Cambios guardados localmente en este navegador (localStorage) · Sin credenciales públicas
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setAdminOpen(false)}
              className="w-9 h-9 rounded-full bg-[#241E1B] text-[#F5EBDD] flex items-center justify-center hover:bg-[#B52B26] transition-colors cursor-pointer"
              aria-label="Cerrar panel"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Navigation Tabs */}
          <div className="px-5 sm:px-7 py-3 border-b border-[#F5EBDD]/10 flex items-center gap-2 overflow-x-auto bg-[#161311]">
            {(
              [
                { id: 'business', label: 'Negocio, WhatsApp y Horarios' },
                { id: 'menu', label: `Carta y Productos (${config.menuItems.length})` },
                { id: 'builder', label: `Build Your Burger (${config.builderOptions.length})` },
                { id: 'backup', label: 'Exportar / Restaurar' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setTab(t.id);
                  setEditingItem(null);
                  setEditingBuilder(null);
                }}
                className={`shrink-0 px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  tab === t.id
                    ? 'bg-[#B52B26] text-white'
                    : 'bg-[#1F1A17] text-[#F5EBDD]/70 hover:text-[#F5EBDD]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Content Scroll Area */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6">
            {/* TAB 1: BUSINESS & WHATSAPP */}
            {tab === 'business' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#F5EBDD]/65 mb-1">
                      Nombre del restaurante
                    </label>
                    <input
                      type="text"
                      value={business.name}
                      onChange={(e) => updateBusiness({ name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#111111] border border-[#F5EBDD]/15 text-sm text-[#F5EBDD]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#F5EBDD]/65 mb-1">
                      Teléfono WhatsApp (prefijo + número, ej: 34600112233)
                    </label>
                    <input
                      type="text"
                      value={business.whatsappNumber}
                      onChange={(e) =>
                        updateBusiness({
                          whatsappNumber: e.target.value,
                          whatsappConfirmed: e.target.value.replace(/\D/g, '').length >= 7,
                        })
                      }
                      placeholder="Vacío = Modo Demo sin teléfono oficial"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#111111] border border-[#F5EBDD]/15 text-sm text-[#F5EBDD]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#F5EBDD]/65 mb-1">
                      Dirección
                    </label>
                    <input
                      type="text"
                      value={business.address}
                      onChange={(e) => updateBusiness({ address: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#111111] border border-[#F5EBDD]/15 text-sm text-[#F5EBDD]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#F5EBDD]/65 mb-1">
                      Instagram URL
                    </label>
                    <input
                      type="url"
                      value={business.instagramUrl}
                      onChange={(e) => updateBusiness({ instagramUrl: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#111111] border border-[#F5EBDD]/15 text-sm text-[#F5EBDD]"
                    />
                  </div>
                </div>

                {/* Delivery, Pickup & Payments */}
                <div className="p-4 rounded-2xl bg-[#1A1614] border border-[#F5EBDD]/12 space-y-4">
                  <h3 className="font-semibold text-sm text-[#F5EBDD]">
                    Modalidades de pedido y métodos de pago
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <label className="flex items-center gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={business.pickupEnabled}
                        onChange={(e) => updateBusiness({ pickupEnabled: e.target.checked })}
                      />
                      <span>Activar recogida en local</span>
                    </label>
                    <label className="flex items-center gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={business.pickupConfirmed}
                        onChange={(e) => updateBusiness({ pickupConfirmed: e.target.checked })}
                      />
                      <span>Recogida confirmada oficialmente</span>
                    </label>
                    <label className="flex items-center gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={business.deliveryEnabled}
                        onChange={(e) => updateBusiness({ deliveryEnabled: e.target.checked })}
                      />
                      <span>Activar entrega a domicilio</span>
                    </label>
                    <label className="flex items-center gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={business.deliveryConfirmed}
                        onChange={(e) => updateBusiness({ deliveryConfirmed: e.target.checked })}
                      />
                      <span>Entrega a domicilio confirmada</span>
                    </label>
                    <label className="flex items-center gap-2.5 cursor-pointer sm:col-span-2">
                      <input
                        type="checkbox"
                        checked={business.paymentConfirmed}
                        onChange={(e) => updateBusiness({ paymentConfirmed: e.target.checked })}
                      />
                      <span>Mostrar selector de método de pago confirmado en Checkout</span>
                    </label>
                  </div>

                  {business.paymentConfirmed && (
                    <div>
                      <label className="block text-xs text-[#F5EBDD]/65 mb-1">
                        Métodos de pago (separados por coma)
                      </label>
                      <input
                        type="text"
                        value={business.paymentMethods.join(', ')}
                        onChange={(e) =>
                          updateBusiness({
                            paymentMethods: e.target.value
                              .split(',')
                              .map((s) => s.trim())
                              .filter(Boolean),
                          })
                        }
                        placeholder="Efectivo en local, Tarjeta, Bizum"
                        className="w-full px-3.5 py-2 rounded-xl bg-[#111111] border border-[#F5EBDD]/15 text-xs text-[#F5EBDD]"
                      />
                    </div>
                  )}
                </div>

                {/* Editable Hours */}
                <div className="p-4 rounded-2xl bg-[#1A1614] border border-[#F5EBDD]/12 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-sm text-[#F5EBDD]">Horarios editables</h3>
                    <button
                      type="button"
                      onClick={() =>
                        updateBusiness({
                          hours: [
                            ...business.hours,
                            {
                              id: `h-${Date.now()}`,
                              label: 'Nueva franja',
                              hours: '20:00 - 23:30',
                              confirmed: false,
                            },
                          ],
                        })
                      }
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#B52B26] text-white text-xs font-semibold cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Añadir horario</span>
                    </button>
                  </div>
                  <div className="space-y-2.5">
                    {business.hours.map((h) => (
                      <div key={h.id} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                        <input
                          type="text"
                          value={h.label}
                          onChange={(e) =>
                            updateBusiness({
                              hours: business.hours.map((x) =>
                                x.id === h.id ? { ...x, label: e.target.value } : x
                              ),
                            })
                          }
                          className="sm:col-span-4 px-3 py-2 rounded-lg bg-[#111111] border border-[#F5EBDD]/15 text-xs text-[#F5EBDD]"
                        />
                        <input
                          type="text"
                          value={h.hours}
                          onChange={(e) =>
                            updateBusiness({
                              hours: business.hours.map((x) =>
                                x.id === h.id ? { ...x, hours: e.target.value } : x
                              ),
                            })
                          }
                          className="sm:col-span-5 px-3 py-2 rounded-lg bg-[#111111] border border-[#F5EBDD]/15 text-xs text-[#F5EBDD]"
                        />
                        <label className="sm:col-span-2 flex items-center gap-1.5 text-xs cursor-pointer">
                          <input
                            type="checkbox"
                            checked={h.confirmed}
                            onChange={(e) =>
                              updateBusiness({
                                hours: business.hours.map((x) =>
                                  x.id === h.id ? { ...x, confirmed: e.target.checked } : x
                                ),
                              })
                            }
                          />
                          <span>Confirmado</span>
                        </label>
                        <button
                          type="button"
                          onClick={() =>
                            updateBusiness({
                              hours: business.hours.filter((x) => x.id !== h.id),
                            })
                          }
                          className="sm:col-span-1 text-[#F5EBDD]/45 hover:text-[#B52B26] flex justify-end cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Reservation Slots */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#F5EBDD]/65 mb-1">
                    Franjas de reserva (separadas por coma)
                  </label>
                  <input
                    type="text"
                    value={business.reservationSlots.join(', ')}
                    onChange={(e) =>
                      updateBusiness({
                        reservationSlots: e.target.value
                          .split(',')
                          .map((s) => s.trim())
                          .filter(Boolean),
                      })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#111111] border border-[#F5EBDD]/15 text-sm text-[#F5EBDD]"
                  />
                </div>
              </div>
            )}

            {/* TAB 2: MENU ITEMS */}
            {tab === 'menu' && (
              <div className="space-y-4">
                {editingItem ? (
                  <form
                    onSubmit={handleSaveMenuItem}
                    className="p-5 rounded-2xl bg-[#1A1614] border border-[#F5EBDD]/15 space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-xl uppercase text-[#F5EBDD]">
                        Editando: {editingItem.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => setEditingItem(null)}
                        className="text-xs text-[#F5EBDD]/65 hover:text-white cursor-pointer"
                      >
                        Cancelar
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs text-[#F5EBDD]/65 mb-1">Nombre</label>
                        <input
                          type="text"
                          required
                          value={editingItem.name}
                          onChange={(e) =>
                            setEditingItem({ ...editingItem, name: e.target.value })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[#111111] border border-[#F5EBDD]/15 text-sm text-[#F5EBDD]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs text-[#F5EBDD]/65 mb-1">Categoría</label>
                        <select
                          value={editingItem.category}
                          onChange={(e) =>
                            setEditingItem({
                              ...editingItem,
                              category: e.target.value as MenuCategory,
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[#111111] border border-[#F5EBDD]/15 text-sm text-[#F5EBDD]"
                        >
                          {config.categories.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs text-[#F5EBDD]/65 mb-1">
                          Precio (€) — deja vacío para "Por confirmar"
                        </label>
                        <input
                          type="number"
                          step="0.1"
                          min="0"
                          value={editingItem.price ?? ''}
                          onChange={(e) =>
                            setEditingItem({
                              ...editingItem,
                              price: e.target.value === '' ? null : Number(e.target.value),
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[#111111] border border-[#F5EBDD]/15 text-sm text-[#F5EBDD]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs text-[#F5EBDD]/65 mb-1">
                          Disponibilidad
                        </label>
                        <select
                          value={editingItem.availability}
                          onChange={(e) =>
                            setEditingItem({
                              ...editingItem,
                              availability: e.target.value as AvailabilityStatus,
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[#111111] border border-[#F5EBDD]/15 text-sm text-[#F5EBDD]"
                        >
                          <option value="available">Disponible</option>
                          <option value="pending">Pendiente de confirmar</option>
                          <option value="sold_out">Agotado</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs text-[#F5EBDD]/65 mb-1">Descripción</label>
                      <textarea
                        rows={2}
                        value={editingItem.description}
                        onChange={(e) =>
                          setEditingItem({ ...editingItem, description: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-[#111111] border border-[#F5EBDD]/15 text-sm text-[#F5EBDD]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs text-[#F5EBDD]/65 mb-1">
                        Ingredientes (separados por coma)
                      </label>
                      <input
                        type="text"
                        value={editingItem.ingredients.join(', ')}
                        onChange={(e) => {
                          const list = e.target.value
                            .split(',')
                            .map((s) => s.trim())
                            .filter(Boolean);
                          setEditingItem({
                            ...editingItem,
                            ingredients: list,
                            removableIngredients: list,
                          });
                        }}
                        className="w-full px-3 py-2 rounded-xl bg-[#111111] border border-[#F5EBDD]/15 text-sm text-[#F5EBDD]"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                      <div>
                        <label className="block text-xs text-[#F5EBDD]/65 mb-1">
                          URL de fotografía oficial o local
                        </label>
                        <input
                          type="text"
                          value={editingItem.image}
                          onChange={(e) =>
                            setEditingItem({ ...editingItem, image: e.target.value })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[#111111] border border-[#F5EBDD]/15 text-xs text-[#F5EBDD]"
                        />
                      </div>
                      <label className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#111111] border border-[#F5EBDD]/20 text-xs font-medium text-[#F5EBDD] hover:border-[#B52B26] cursor-pointer">
                        <Upload className="w-4 h-4 text-[#B52B26]" />
                        <span>Subir foto real desde tu equipo</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                      </label>
                    </div>

                    <div className="flex flex-wrap gap-5 text-xs pt-1">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={editingItem.priceConfirmed}
                          onChange={(e) =>
                            setEditingItem({ ...editingItem, priceConfirmed: e.target.checked })
                          }
                        />
                        <span>Precio y ficha confirmados</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={!editingItem.isProvisionalImage}
                          onChange={(e) =>
                            setEditingItem({
                              ...editingItem,
                              isProvisionalImage: !e.target.checked,
                            })
                          }
                        />
                        <span>Fotografía real oficial del local</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={editingItem.allowIngredientRemoval}
                          onChange={(e) =>
                            setEditingItem({
                              ...editingItem,
                              allowIngredientRemoval: e.target.checked,
                            })
                          }
                        />
                        <span>Permitir quitar ingredientes</span>
                      </label>
                    </div>

                    <div className="flex justify-end gap-2 pt-2">
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#B52B26] text-white text-sm font-semibold cursor-pointer"
                      >
                        <Save className="w-4 h-4" />
                        <span>Guardar producto</span>
                      </button>
                    </div>
                  </form>
                ) : (
                  <>
                    <div className="flex justify-between items-center">
                      <p className="text-xs text-[#F5EBDD]/65">
                        Pulsa en cualquier producto para editar su fotografía real, precio, ingredientes o disponibilidad.
                      </p>
                      <button
                        type="button"
                        onClick={handleCreateNewItem}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#B52B26] text-white text-xs font-semibold cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Nuevo producto</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {config.menuItems.map((item) => (
                        <div
                          key={item.id}
                          className="p-3.5 rounded-2xl bg-[#1A1614] border border-[#F5EBDD]/12 flex items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-12 h-12 rounded-xl object-cover shrink-0"
                            />
                            <div className="min-w-0">
                              <div className="font-semibold text-sm text-[#F5EBDD] truncate">
                                {item.name}
                              </div>
                              <div className="text-xs text-[#F5EBDD]/55">
                                {item.category} ·{' '}
                                {item.price !== null ? `${item.price.toFixed(2)} €` : 'Por confirmar'}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => setEditingItem(item)}
                              className="px-3 py-1.5 rounded-lg bg-[#111111] border border-[#F5EBDD]/15 text-xs text-[#F5EBDD] hover:border-[#B52B26] cursor-pointer"
                            >
                              Editar
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteMenuItem(item.id)}
                              className="p-1.5 text-[#F5EBDD]/45 hover:text-[#B52B26] cursor-pointer"
                              aria-label="Eliminar producto"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}

            {/* TAB 3: BUILDER OPTIONS */}
            {tab === 'builder' && (
              <div className="space-y-4">
                {editingBuilder ? (
                  <form
                    onSubmit={handleSaveBuilderOption}
                    className="p-5 rounded-2xl bg-[#1A1614] border border-[#F5EBDD]/15 space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-xl uppercase text-[#F5EBDD]">
                        Editando ingrediente: {editingBuilder.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => setEditingBuilder(null)}
                        className="text-xs text-[#F5EBDD]/65 cursor-pointer"
                      >
                        Cancelar
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs text-[#F5EBDD]/65 mb-1">Nombre</label>
                        <input
                          type="text"
                          required
                          value={editingBuilder.name}
                          onChange={(e) =>
                            setEditingBuilder({ ...editingBuilder, name: e.target.value })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[#111111] border border-[#F5EBDD]/15 text-sm text-[#F5EBDD]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-[#F5EBDD]/65 mb-1">
                          Suplemento / Precio (€)
                        </label>
                        <input
                          type="number"
                          step="0.1"
                          min="0"
                          value={editingBuilder.priceDelta}
                          onChange={(e) =>
                            setEditingBuilder({
                              ...editingBuilder,
                              priceDelta: Number(e.target.value) || 0,
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[#111111] border border-[#F5EBDD]/15 text-sm text-[#F5EBDD]"
                        />
                      </div>
                      <div className="flex items-center gap-4 pt-5 text-xs">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={editingBuilder.available}
                            onChange={(e) =>
                              setEditingBuilder({ ...editingBuilder, available: e.target.checked })
                            }
                          />
                          <span>Disponible</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={!editingBuilder.pendingConfirmation}
                            onChange={(e) =>
                              setEditingBuilder({
                                ...editingBuilder,
                                pendingConfirmation: !e.target.checked,
                              })
                            }
                          />
                          <span>Confirmado</span>
                        </label>
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs text-[#F5EBDD]/65 mb-1">Subtítulo</label>
                      <input
                        type="text"
                        value={editingBuilder.subtitle}
                        onChange={(e) =>
                          setEditingBuilder({ ...editingBuilder, subtitle: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-[#111111] border border-[#F5EBDD]/15 text-sm text-[#F5EBDD]"
                      />
                    </div>
                    <div className="flex justify-end">
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#B52B26] text-white text-sm font-semibold cursor-pointer"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Guardar cambio</span>
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {config.builderOptions.map((opt) => (
                      <div
                        key={opt.id}
                        className="p-3.5 rounded-2xl bg-[#1A1614] border border-[#F5EBDD]/12 flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className="w-4 h-4 rounded-full shrink-0 border border-white/25"
                            style={{ backgroundColor: opt.colorHex }}
                          />
                          <div className="min-w-0">
                            <div className="text-sm font-semibold text-[#F5EBDD] truncate">
                              {opt.name}
                            </div>
                            <div className="text-xs text-[#F5EBDD]/55">
                              Paso: {opt.step} · +{opt.priceDelta.toFixed(2)} € ·{' '}
                              {opt.available ? 'Activo' : 'Desactivado'}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setEditingBuilder(opt)}
                            className="px-3 py-1.5 rounded-lg bg-[#111111] border border-[#F5EBDD]/15 text-xs text-[#F5EBDD] cursor-pointer"
                          >
                            Editar
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteBuilderOption(opt.id)}
                            className="p-1.5 text-[#F5EBDD]/45 hover:text-[#B52B26] cursor-pointer"
                            aria-label="Eliminar opción"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB 4: BACKUP / RESET */}
            {tab === 'backup' && (
              <div className="space-y-5">
                <div className="p-4 rounded-2xl bg-[#1A1614] border border-[#F5EBDD]/12 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h3 className="font-semibold text-sm text-[#F5EBDD]">
                      Exportar o restaurar configuración demo
                    </h3>
                    <p className="text-xs text-[#F5EBDD]/60 mt-0.5">
                      Guarda una copia JSON de tus cambios o vuelve al estado inicial de la demostración.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={handleExportJson}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F5EBDD] text-[#111111] text-xs font-bold cursor-pointer"
                    >
                      <Download className="w-4 h-4" />
                      <span>Copiar JSON actual</span>
                    </button>
                    <button
                      type="button"
                      onClick={resetDemoConfig}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#251816] border border-[#B52B26]/50 text-xs font-semibold text-[#F5EBDD] cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4 text-[#B52B26]" />
                      <span>Restaurar valores iniciales</span>
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs uppercase tracking-wider text-[#F5EBDD]/65">
                    Importar configuración JSON
                  </label>
                  <textarea
                    rows={6}
                    value={importJson}
                    onChange={(e) => setImportJson(e.target.value)}
                    placeholder="Pega aquí un JSON exportado previamente..."
                    className="w-full p-3.5 rounded-2xl bg-[#111111] border border-[#F5EBDD]/15 text-xs text-[#F5EBDD] font-mono"
                  />
                  <button
                    type="button"
                    onClick={handleImportJson}
                    disabled={!importJson.trim()}
                    className="px-5 py-2.5 rounded-xl bg-[#B52B26] disabled:opacity-40 text-white text-xs font-semibold cursor-pointer"
                  >
                    Aplicar JSON
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
