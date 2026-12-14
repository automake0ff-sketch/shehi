import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Flame,
  Layers,
  RotateCcw,
  ShoppingBag,
  Sparkles,
  AlertCircle,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BuilderOption, BuilderState } from '../types/chechis';
import { formatEuro } from '../utils/format';

const STEPS = [
  { id: 1, key: 'base', label: 'Base', title: '1. Selección de base' },
  { id: 2, key: 'ingredients', label: 'Ingredientes', title: '2. Ingredientes frescos' },
  { id: 3, key: 'cheese', label: 'Queso', title: '3. Selección de queso' },
  { id: 4, key: 'sauces', label: 'Salsas', title: '4. Salsas caseras' },
  { id: 5, key: 'extras', label: 'Extras', title: '5. Extras & Crujientes' },
  { id: 6, key: 'confirm', label: 'Confirmación', title: '6. Confirma tu Burger' },
] as const;

interface LayerRenderItem {
  id: string;
  label: string;
  shape: BuilderOption['layerShape'] | 'top-bun' | 'bottom-bun';
  colorHex: string;
  accentHex?: string;
  direction: 'left' | 'right' | 'top';
}

export const BurgerBuilder: React.FC = () => {
  const { config, addToCart, setCartOpen } = useStore();
  const options = config.builderOptions;

  const bunOptions = useMemo(
    () => options.filter((o) => o.step === 'base' && o.layerShape.startsWith('bun-') && o.available),
    [options]
  );
  const pattyOptions = useMemo(
    () => options.filter((o) => o.step === 'base' && o.layerShape.startsWith('patty-') && o.available),
    [options]
  );
  const ingredientOptions = useMemo(
    () => options.filter((o) => o.step === 'ingredients' && o.available),
    [options]
  );
  const cheeseOptions = useMemo(
    () => options.filter((o) => o.step === 'cheese' && o.available),
    [options]
  );
  const sauceOptions = useMemo(
    () => options.filter((o) => o.step === 'sauces' && o.available),
    [options]
  );
  const extraOptions = useMemo(
    () => options.filter((o) => o.step === 'extras' && o.available),
    [options]
  );

  const [stepIndex, setStepIndex] = useState(0);
  const [explodedView, setExplodedView] = useState(false);

  const [state, setState] = useState<BuilderState>(() => ({
    selectedBunId: bunOptions[0]?.id || 'bun-brioche',
    selectedPattyId: pattyOptions[0]?.id || 'patty-beef',
    selectedIngredientIds: ingredientOptions.slice(0, 2).map((i) => i.id),
    selectedCheeseId: cheeseOptions[0]?.id || null,
    selectedSauceIds: sauceOptions[0] ? [sauceOptions[0].id] : [],
    selectedExtraIds: [],
    customName: '',
    observations: '',
  }));

  const selectedBun = bunOptions.find((b) => b.id === state.selectedBunId) || bunOptions[0];
  const selectedPatty = pattyOptions.find((p) => p.id === state.selectedPattyId) || pattyOptions[0];
  const selectedIngredients = ingredientOptions.filter((i) =>
    state.selectedIngredientIds.includes(i.id)
  );
  const selectedCheese = cheeseOptions.find((c) => c.id === state.selectedCheeseId) || null;
  const selectedSauces = sauceOptions.filter((s) => state.selectedSauceIds.includes(s.id));
  const selectedExtras = extraOptions.filter((e) => state.selectedExtraIds.includes(e.id));

  const basePrice = (selectedBun?.priceDelta ?? 0) + (selectedPatty?.priceDelta ?? 0);
  const ingredientsDelta = selectedIngredients.reduce((acc, i) => acc + i.priceDelta, 0);
  const cheeseDelta = selectedCheese?.priceDelta ?? 0;
  const saucesDelta = selectedSauces.reduce((acc, s) => acc + s.priceDelta, 0);
  const extrasDelta = selectedExtras.reduce((acc, e) => acc + e.priceDelta, 0);
  const totalPrice = basePrice + ingredientsDelta + cheeseDelta + saucesDelta + extrasDelta;

  const toggleMulti = (
    key: 'selectedIngredientIds' | 'selectedSauceIds' | 'selectedExtraIds',
    id: string
  ) => {
    setState((prev) => {
      const list = prev[key];
      return {
        ...prev,
        [key]: list.includes(id) ? list.filter((item) => item !== id) : [...list, id],
      };
    });
  };

  const resetBuilder = () => {
    setState({
      selectedBunId: bunOptions[0]?.id || '',
      selectedPattyId: pattyOptions[0]?.id || '',
      selectedIngredientIds: [],
      selectedCheeseId: null,
      selectedSauceIds: [],
      selectedExtraIds: [],
      customName: '',
      observations: '',
    });
    setStepIndex(0);
  };

  // Build ordered layers top-to-bottom for visual stack
  const visualLayers = useMemo<LayerRenderItem[]>(() => {
    const layers: LayerRenderItem[] = [];
    const bunColor = selectedBun?.colorHex || '#C68642';
    const bunAccent = selectedBun?.accentHex || '#8D5524';

    // Top Bun
    layers.push({
      id: `top-${selectedBun?.id || 'bun'}`,
      label: selectedBun?.name || 'Pan Superior',
      shape: 'top-bun',
      colorHex: bunColor,
      accentHex: bunAccent,
      direction: 'top',
    });

    // Upper Sauces
    selectedSauces.forEach((sauce, idx) => {
      layers.push({
        id: sauce.id,
        label: sauce.name,
        shape: sauce.layerShape,
        colorHex: sauce.colorHex,
        accentHex: sauce.accentHex,
        direction: idx % 2 === 0 ? 'left' : 'right',
      });
    });

    // Fresh Ingredients
    selectedIngredients.forEach((ing, idx) => {
      layers.push({
        id: ing.id,
        label: ing.name,
        shape: ing.layerShape,
        colorHex: ing.colorHex,
        accentHex: ing.accentHex,
        direction: idx % 2 === 0 ? 'right' : 'left',
      });
    });

    // Extras (Bacon, Caramelized Onion, Double Patty)
    const baconOrOnion = selectedExtras.filter((e) => e.layerShape !== 'extra-double-patty');
    const doublePatty = selectedExtras.find((e) => e.layerShape === 'extra-double-patty');

    baconOrOnion.forEach((ext, idx) => {
      layers.push({
        id: ext.id,
        label: ext.name,
        shape: ext.layerShape,
        colorHex: ext.colorHex,
        accentHex: ext.accentHex,
        direction: idx % 2 === 0 ? 'left' : 'right',
      });
    });

    // Melted Cheese (renders dramatic dripping layer over patty)
    if (selectedCheese) {
      layers.push({
        id: selectedCheese.id,
        label: selectedCheese.name,
        shape: selectedCheese.layerShape,
        colorHex: selectedCheese.colorHex,
        accentHex: selectedCheese.accentHex,
        direction: 'top',
      });
    }

    // Main Patty
    if (selectedPatty) {
      layers.push({
        id: selectedPatty.id,
        label: selectedPatty.name,
        shape: selectedPatty.layerShape,
        colorHex: selectedPatty.colorHex,
        accentHex: selectedPatty.accentHex,
        direction: 'left',
      });
    }

    // Optional Double Patty Extra
    if (doublePatty) {
      layers.push({
        id: doublePatty.id,
        label: doublePatty.name,
        shape: doublePatty.layerShape,
        colorHex: doublePatty.colorHex,
        accentHex: doublePatty.accentHex,
        direction: 'right',
      });
    }

    // Bottom Bun
    layers.push({
      id: `bottom-${selectedBun?.id || 'bun'}`,
      label: 'Base de Pan Tostado',
      shape: 'bottom-bun',
      colorHex: bunColor,
      accentHex: bunAccent,
      direction: 'top',
    });

    return layers;
  }, [selectedBun, selectedPatty, selectedIngredients, selectedCheese, selectedSauces, selectedExtras]);

  const handleAddCustomBurger = () => {
    const nameLabel = state.customName.trim()
      ? `Burger Personalizada "${state.customName.trim()}"`
      : 'Burger Personalizada Chechi\'s (Demo)';

    const ingredientNames = [
      selectedBun?.name,
      selectedPatty?.name,
      ...selectedIngredients.map((i) => i.name),
      selectedCheese ? selectedCheese.name : 'Sin queso',
      ...selectedSauces.map((s) => s.name),
    ].filter(Boolean) as string[];

    const extrasMapped = selectedExtras.map((e) => ({
      id: e.id,
      name: e.name,
      price: e.priceDelta,
    }));

    const basePlusConfig = basePrice + ingredientsDelta + cheeseDelta + saucesDelta;

    addToCart({
      sourceType: 'custom_burger',
      name: nameLabel,
      image: '/images/hero-burger.jpg',
      isProvisionalImage: true,
      unitBasePrice: basePlusConfig,
      extrasPrice: extrasDelta,
      quantity: 1,
      selectedIngredients: ingredientNames,
      removedIngredients: [],
      selectedExtras: extrasMapped,
      observations: state.observations.trim(),
      hasPendingPrice: true, // Demo proposal pricing pending official validation
    });

    setCartOpen(true);
  };

  const currentStep = STEPS[stepIndex];

  return (
    <section id="builder" className="relative py-20 sm:py-28 bg-[#141110] border-t border-[#F5EBDD]/10 overflow-hidden">
      <div
        className="pointer-events-none absolute top-1/4 -right-40 w-[500px] h-[500px] rounded-full opacity-20 blur-[130px]"
        style={{ background: 'radial-gradient(circle, #B52B26 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B52B26]/15 border border-[#B52B26]/40 text-xs uppercase tracking-[0.18em] text-[#F5EBDD]">
              <Flame className="w-3.5 h-3.5 text-[#B52B26]" />
              <span>Configurador Interactivo 3D · Build Your Burger</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-[#F5EBDD]">
              DISEÑA TU PROPIA BURGER
            </h2>
            <p className="text-sm sm:text-base text-[#F5EBDD]/75 leading-relaxed">
              Construye paso a paso tu hamburguesa artesanal. Elige pan, base, ingredientes frescos, queso fundido, salsas y extras en tiempo real.
            </p>
          </div>

          <div className="flex items-start gap-2.5 px-4 py-3 rounded-2xl bg-[#1B1714] border border-[#F5EBDD]/15 max-w-md text-xs text-[#F5EBDD]/80">
            <AlertCircle className="w-4 h-4 text-[#B52B26] shrink-0 mt-0.5" />
            <span>
              <strong className="text-[#F5EBDD]">Propuesta editable de demostración:</strong> las opciones, suplementos y disponibilidad mostrados están pendientes de validación oficial por Chechi&apos;s y pueden modificarse desde el panel demo.
            </span>
          </div>
        </div>

        {/* Stepper Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 no-scrollbar">
          {STEPS.map((step, idx) => {
            const active = idx === stepIndex;
            const completed = idx < stepIndex;
            return (
              <button
                key={step.key}
                type="button"
                onClick={() => setStepIndex(idx)}
                className={`shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium border transition-all cursor-pointer ${
                  active
                    ? 'bg-[#B52B26] border-[#B52B26] text-white shadow-lg shadow-[#B52B26]/25'
                    : completed
                    ? 'bg-[#221C18] border-[#75452F] text-[#F5EBDD]'
                    : 'bg-[#181512] border-[#F5EBDD]/10 text-[#F5EBDD]/60 hover:text-[#F5EBDD]'
                }`}
              >
                <span
                  className={`w-5 h-5 rounded-full text-[11px] font-bold flex items-center justify-center ${
                    active
                      ? 'bg-[#111111] text-white'
                      : completed
                      ? 'bg-[#75452F] text-white'
                      : 'bg-[#F5EBDD]/10 text-[#F5EBDD]/70'
                  }`}
                >
                  {completed ? <Check className="w-3 h-3" /> : step.id}
                </span>
                <span>{step.label}</span>
              </button>
            );
          })}
        </div>

        {/* Main Split Layout: Visual 3D Stack + Step Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: 2.5D/3D Animated Layer Stack Stage */}
          <div className="lg:col-span-5 bg-gradient-to-b from-[#1C1714] to-[#120F0E] border border-[#F5EBDD]/15 rounded-3xl p-5 sm:p-7 relative overflow-hidden">
            <div className="flex items-center justify-between gap-3 mb-4 relative z-10">
              <div>
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#F5EBDD]/55 block">
                  Vista Frontal · Perspectiva 3D
                </span>
                <span className="text-sm font-semibold text-[#F5EBDD]">
                  {visualLayers.length} capas activas
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setExplodedView((v) => !v)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                    explodedView
                      ? 'bg-[#B52B26]/20 border-[#B52B26] text-[#F5EBDD]'
                      : 'bg-[#111111]/70 border-[#F5EBDD]/15 text-[#F5EBDD]/75 hover:text-white'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>{explodedView ? 'Ensamblar' : 'Explosión 3D'}</span>
                </button>
                <button
                  type="button"
                  onClick={resetBuilder}
                  title="Reiniciar burger"
                  className="p-2 rounded-xl bg-[#111111]/70 border border-[#F5EBDD]/15 text-[#F5EBDD]/70 hover:text-white transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Interactive 3D Perspective Stage */}
            <div
              className="relative min-h-[360px] sm:min-h-[420px] flex flex-col items-center justify-center py-6"
              style={{ perspective: '1000px' }}
            >
              {/* Warm studio spotlight */}
              <div
                className="pointer-events-none absolute inset-x-10 top-12 bottom-12 rounded-full blur-3xl opacity-45"
                style={{
                  background: selectedCheese
                    ? 'radial-gradient(circle, rgba(242,169,34,0.22), rgba(181,43,38,0.18), transparent 72%)'
                    : 'radial-gradient(circle, rgba(181,43,38,0.22), rgba(117,69,47,0.15), transparent 72%)',
                }}
              />

              {/* Sizzle particles when bacon or caramelized onion added */}
              {(state.selectedExtraIds.includes('ext-bacon') ||
                state.selectedExtraIds.includes('ext-caramel-onion')) && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: [0.3, 0.85, 0.3], scale: [0.95, 1.1, 0.95] }}
                    transition={{ duration: 2.4, repeat: Infinity }}
                    className="absolute top-12 right-10 flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#B52B26]/25 border border-[#B52B26]/40 text-[11px] text-[#F5EBDD]"
                  >
                    <Sparkles className="w-3 h-3 text-[#F2A922]" />
                    <span>Extras recién salteados</span>
                  </motion.div>
                </div>
              )}

              <motion.div
                animate={{
                  rotateX: explodedView ? 12 : 7,
                }}
                transition={{ type: 'spring', stiffness: 120, damping: 16 }}
                className="w-full max-w-[270px] sm:max-w-[300px] flex flex-col items-center relative z-10"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <AnimatePresence initial={false}>
                  {visualLayers.map((layer, index) => {
                    const xOffset =
                      layer.direction === 'left' ? -70 : layer.direction === 'right' ? 70 : 0;
                    const yOffset = layer.direction === 'top' ? -40 : 0;
                    const marginOverlap = explodedView
                      ? 'my-1.5'
                      : layer.shape === 'top-bun'
                      ? 'mb-[-8px]'
                      : layer.shape === 'bottom-bun'
                      ? 'mt-[-6px]'
                      : 'my-[-5px]';

                    return (
                      <motion.div
                        key={layer.id}
                        layout
                        initial={{ opacity: 0, x: xOffset, y: yOffset, scale: 0.86 }}
                        animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                        exit={{ opacity: 0, x: -xOffset, scale: 0.75 }}
                        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                        style={{ zIndex: visualLayers.length - index }}
                        className={`w-full flex flex-col items-center relative group ${marginOverlap}`}
                      >
                        <BurgerLayerVisual layer={layer} />
                        {explodedView && (
                          <span className="mt-1 text-[10px] tracking-wide uppercase px-2 py-0.5 rounded-full bg-[#111111]/85 border border-[#F5EBDD]/15 text-[#F5EBDD]/80">
                            {layer.label}
                          </span>
                        )}
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </motion.div>

              {/* Base Plate Shadow */}
              <div className="w-60 h-5 rounded-full bg-black/70 blur-md mt-3" />
            </div>

            {/* Live Summary Footer inside Visual Stage */}
            <div className="mt-2 pt-4 border-t border-[#F5EBDD]/10 flex items-center justify-between gap-4">
              <div>
                <span className="text-[11px] uppercase tracking-wider text-[#F5EBDD]/60 block">
                  Total estimado (Demo)
                </span>
                <span className="font-display text-3xl font-bold text-[#F5EBDD] tabular-nums">
                  {formatEuro(totalPrice)}
                </span>
              </div>
              <div className="text-right text-xs text-[#F5EBDD]/70">
                <p>{selectedBun?.name}</p>
                <p className="text-[#F5EBDD]/50">{selectedPatty?.name}</p>
              </div>
            </div>
          </div>

          {/* RIGHT: Interactive Step Selector & Dynamic Breakdown */}
          <div className="lg:col-span-7 bg-[#1A1614] border border-[#F5EBDD]/15 rounded-3xl p-5 sm:p-8 flex flex-col justify-between min-h-[500px]">
            <div>
              <div className="flex items-center justify-between gap-4 mb-6">
                <div>
                  <span className="text-xs uppercase tracking-[0.2em] text-[#B52B26] font-semibold">
                    Paso {stepIndex + 1} de {STEPS.length}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#F5EBDD] mt-0.5">
                    {currentStep.title}
                  </h3>
                </div>
              </div>

              {/* STEP 1: BASE (BUN + PATTY) */}
              {currentStep.key === 'base' && (
                <div className="space-y-7">
                  <div>
                    <h4 className="text-xs uppercase tracking-widest text-[#F5EBDD]/65 mb-3 font-semibold">
                      Elige el pan artesanal
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {bunOptions.map((bun) => {
                        const selected = state.selectedBunId === bun.id;
                        return (
                          <OptionCard
                            key={bun.id}
                            option={bun}
                            selected={selected}
                            priceText={formatEuro(bun.priceDelta)}
                            onClick={() => setState((p) => ({ ...p, selectedBunId: bun.id }))}
                          />
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs uppercase tracking-widest text-[#F5EBDD]/65 mb-3 font-semibold">
                      Elige la proteína o base
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {pattyOptions.map((patty) => {
                        const selected = state.selectedPattyId === patty.id;
                        return (
                          <OptionCard
                            key={patty.id}
                            option={patty}
                            selected={selected}
                            priceText={patty.priceDelta > 0 ? `+${formatEuro(patty.priceDelta)}` : 'Incluida'}
                            onClick={() => setState((p) => ({ ...p, selectedPattyId: patty.id }))}
                          />
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: INGREDIENTS */}
              {currentStep.key === 'ingredients' && (
                <div className="space-y-4">
                  <p className="text-sm text-[#F5EBDD]/70">
                    Añade o retira ingredientes frescos. Verás entrar cada capa en tiempo real en tu burger.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {ingredientOptions.map((ing) => {
                      const selected = state.selectedIngredientIds.includes(ing.id);
                      return (
                        <OptionCard
                          key={ing.id}
                          option={ing}
                          selected={selected}
                          priceText={ing.priceDelta > 0 ? `+${formatEuro(ing.priceDelta)}` : 'Sin coste'}
                          onClick={() => toggleMulti('selectedIngredientIds', ing.id)}
                        />
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 3: CHEESE */}
              {currentStep.key === 'cheese' && (
                <div className="space-y-4">
                  <p className="text-sm text-[#F5EBDD]/70">
                    Al seleccionar queso activamos el efecto de fundido en caliente sobre el disco sellado.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {cheeseOptions.map((ch) => {
                      const selected = state.selectedCheeseId === ch.id;
                      return (
                        <OptionCard
                          key={ch.id}
                          option={ch}
                          selected={selected}
                          priceText={`+${formatEuro(ch.priceDelta)}`}
                          onClick={() =>
                            setState((p) => ({
                              ...p,
                              selectedCheeseId: p.selectedCheeseId === ch.id ? null : ch.id,
                            }))
                          }
                        />
                      );
                    })}

                    <button
                      type="button"
                      onClick={() => setState((p) => ({ ...p, selectedCheeseId: null }))}
                      className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                        state.selectedCheeseId === null
                          ? 'bg-[#B52B26]/15 border-[#B52B26] text-[#F5EBDD]'
                          : 'bg-[#120F0E] border-[#F5EBDD]/10 text-[#F5EBDD]/70 hover:border-[#F5EBDD]/30'
                      }`}
                    >
                      <div className="font-semibold text-sm">Sin queso</div>
                      <div className="text-xs text-[#F5EBDD]/60 mt-1">
                        Para disfrutar de la carne y las salsas al natural.
                      </div>
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 4: SAUCES */}
              {currentStep.key === 'sauces' && (
                <div className="space-y-4">
                  <p className="text-sm text-[#F5EBDD]/70">
                    Combina una o varias salsas caseras de inspiración canadiense.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {sauceOptions.map((sauce) => {
                      const selected = state.selectedSauceIds.includes(sauce.id);
                      return (
                        <OptionCard
                          key={sauce.id}
                          option={sauce}
                          selected={selected}
                          priceText={sauce.priceDelta > 0 ? `+${formatEuro(sauce.priceDelta)}` : 'Incluida'}
                          onClick={() => toggleMulti('selectedSauceIds', sauce.id)}
                        />
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 5: EXTRAS */}
              {currentStep.key === 'extras' && (
                <div className="space-y-4">
                  <p className="text-sm text-[#F5EBDD]/70">
                    Suplementos opcionales para llevar tu burger al máximo nivel.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {extraOptions.map((extra) => {
                      const selected = state.selectedExtraIds.includes(extra.id);
                      return (
                        <OptionCard
                          key={extra.id}
                          option={extra}
                          selected={selected}
                          priceText={`+${formatEuro(extra.priceDelta)}`}
                          onClick={() => toggleMulti('selectedExtraIds', extra.id)}
                        />
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 6: CONFIRMATION & SUMMARY */}
              {currentStep.key === 'confirm' && (
                <div className="space-y-5">
                  <div className="bg-[#120F0E] border border-[#F5EBDD]/12 rounded-2xl p-4 space-y-3 text-sm">
                    <div className="flex items-center justify-between border-b border-[#F5EBDD]/10 pb-2.5">
                      <span className="font-semibold text-[#F5EBDD]">Resumen dinámico</span>
                      <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#B52B26]/20 text-[#F5EBDD] border border-[#B52B26]/40">
                        Propuesta Demo
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm">
                      <div>
                        <span className="text-[#F5EBDD]/55">Pan:</span>{' '}
                        <span className="text-[#F5EBDD] font-medium">{selectedBun?.name}</span>
                      </div>
                      <div>
                        <span className="text-[#F5EBDD]/55">Base:</span>{' '}
                        <span className="text-[#F5EBDD] font-medium">{selectedPatty?.name}</span>
                      </div>
                      <div>
                        <span className="text-[#F5EBDD]/55">Queso:</span>{' '}
                        <span className="text-[#F5EBDD] font-medium">
                          {selectedCheese ? selectedCheese.name : 'Sin queso'}
                        </span>
                      </div>
                      <div>
                        <span className="text-[#F5EBDD]/55">Ingredientes:</span>{' '}
                        <span className="text-[#F5EBDD] font-medium">
                          {selectedIngredients.length > 0
                            ? selectedIngredients.map((i) => i.name).join(', ')
                            : 'Ninguno'}
                        </span>
                      </div>
                      <div>
                        <span className="text-[#F5EBDD]/55">Salsas:</span>{' '}
                        <span className="text-[#F5EBDD] font-medium">
                          {selectedSauces.length > 0
                            ? selectedSauces.map((s) => s.name).join(', ')
                            : 'Sin salsa'}
                        </span>
                      </div>
                      <div>
                        <span className="text-[#F5EBDD]/55">Extras:</span>{' '}
                        <span className="text-[#F5EBDD] font-medium">
                          {selectedExtras.length > 0
                            ? selectedExtras.map((e) => e.name).join(', ')
                            : 'Ninguno'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#F5EBDD]/65 mb-1.5">
                        Bautiza tu burger (opcional)
                      </label>
                      <input
                        type="text"
                        value={state.customName}
                        onChange={(e) => setState((p) => ({ ...p, customName: e.target.value }))}
                        placeholder="Ej. La Norteña de Sevilla"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#111111] border border-[#F5EBDD]/15 text-sm text-[#F5EBDD] placeholder:text-[#F5EBDD]/35 focus:outline-none focus:border-[#B52B26]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#F5EBDD]/65 mb-1.5">
                        Punto / Observaciones
                      </label>
                      <input
                        type="text"
                        value={state.observations}
                        onChange={(e) => setState((p) => ({ ...p, observations: e.target.value }))}
                        placeholder="Ej. Muy hecha, salsa aparte..."
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#111111] border border-[#F5EBDD]/15 text-sm text-[#F5EBDD] placeholder:text-[#F5EBDD]/35 focus:outline-none focus:border-[#B52B26]"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Step Navigation + Primary Add CTA */}
            <div className="mt-8 pt-6 border-t border-[#F5EBDD]/10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={stepIndex === 0}
                  onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
                  className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl border border-[#F5EBDD]/15 text-sm font-medium text-[#F5EBDD] disabled:opacity-35 hover:bg-[#F5EBDD]/5 transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Anterior</span>
                </button>
                {stepIndex < STEPS.length - 1 && (
                  <button
                    type="button"
                    onClick={() => setStepIndex((i) => Math.min(STEPS.length - 1, i + 1))}
                    className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl bg-[#F5EBDD] text-[#111111] hover:bg-white text-sm font-bold transition-colors cursor-pointer"
                  >
                    <span>Siguiente</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={handleAddCustomBurger}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#B52B26] hover:bg-[#9E231F] text-white font-display tracking-wider text-base uppercase shadow-lg shadow-[#B52B26]/30 transition-all active:scale-95 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>AÑADIR AL PEDIDO · {formatEuro(totalPrice)}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const OptionCard: React.FC<{
  option: BuilderOption;
  selected: boolean;
  priceText: string;
  onClick: () => void;
}> = ({ option, selected, priceText, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className={`p-4 rounded-2xl border text-left transition-all relative cursor-pointer ${
      selected
        ? 'bg-[#B52B26]/15 border-[#B52B26] shadow-md shadow-[#B52B26]/15'
        : 'bg-[#120F0E] border-[#F5EBDD]/10 hover:border-[#F5EBDD]/30'
    }`}
  >
    <div className="flex items-start justify-between gap-2">
      <div className="flex items-center gap-2">
        <span
          className="w-3.5 h-3.5 rounded-full shrink-0 border border-white/25"
          style={{ backgroundColor: option.colorHex }}
        />
        <span className="font-semibold text-sm text-[#F5EBDD] leading-snug">{option.name}</span>
      </div>
      <div
        className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 border ${
          selected ? 'bg-[#B52B26] border-[#B52B26] text-white' : 'border-[#F5EBDD]/25'
        }`}
      >
        {selected && <Check className="w-3 h-3" />}
      </div>
    </div>

    <p className="text-xs text-[#F5EBDD]/60 mt-1.5 leading-relaxed">{option.subtitle}</p>

    <div className="mt-3 flex items-center justify-between gap-2 text-xs">
      <span className="font-semibold text-[#F5EBDD] tabular-nums">{priceText}</span>
      {option.pendingConfirmation && (
        <span className="text-[10px] uppercase tracking-wider text-[#F5EBDD]/45">Demo editable</span>
      )}
    </div>
  </button>
);

const BurgerLayerVisual: React.FC<{ layer: LayerRenderItem }> = ({ layer }) => {
  switch (layer.shape) {
    case 'top-bun':
      return (
        <div
          className="w-[88%] h-16 rounded-t-[999px] rounded-b-xl relative overflow-hidden shadow-lg border-b-4"
          style={{
            background: `linear-gradient(160deg, ${layer.colorHex} 10%, ${layer.accentHex || '#8D5524'} 95%)`,
            borderColor: layer.accentHex || '#75452F',
          }}
        >
          {/* Glossy highlight */}
          <div className="absolute top-2.5 left-6 right-12 h-3 rounded-full bg-white/20 blur-[1px]" />
          {/* Toasted sesame seeds */}
          <div className="absolute top-4 left-12 w-2 h-1 rounded-full bg-[#F5EBDD]/85 rotate-12" />
          <div className="absolute top-3 left-24 w-2 h-1 rounded-full bg-[#F5EBDD]/85 -rotate-12" />
          <div className="absolute top-5 right-16 w-2 h-1 rounded-full bg-[#F5EBDD]/85 rotate-6" />
          <div className="absolute top-7 left-16 w-2 h-1 rounded-full bg-[#F5EBDD]/80 -rotate-6" />
          <div className="absolute top-6 right-24 w-2 h-1 rounded-full bg-[#F5EBDD]/80 rotate-12" />
        </div>
      );

    case 'bottom-bun':
      return (
        <div
          className="w-[86%] h-9 rounded-t-md rounded-b-[22px] relative shadow-xl border-t-2"
          style={{
            background: `linear-gradient(180deg, ${layer.colorHex} 0%, ${layer.accentHex || '#75452F'} 100%)`,
            borderColor: '#E5B87A',
          }}
        />
      );

    case 'patty-beef':
    case 'patty-chicken':
    case 'patty-veggie':
    case 'extra-double-patty':
      return (
        <div
          className="w-[92%] h-9 rounded-2xl relative shadow-lg border-b-[3px] flex items-center justify-around px-4"
          style={{
            background: `linear-gradient(180deg, ${layer.colorHex}, ${layer.accentHex || '#2A120A'})`,
            borderColor: '#1E0D08',
          }}
        >
          <span className="w-8 h-1 rounded-full bg-black/30 -rotate-3" />
          <span className="w-10 h-1 rounded-full bg-black/30 rotate-2" />
          <span className="w-6 h-1 rounded-full bg-black/30 -rotate-2" />
        </div>
      );

    case 'cheese-cheddar':
    case 'cheese-aged':
    case 'cheese-curds':
      return (
        <div className="w-[95%] relative flex flex-col items-center">
          <motion.div
            initial={{ scaleY: 0.4, opacity: 0 }}
            animate={{ scaleY: 1, opacity: 1 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="w-full h-3.5 rounded-full shadow-md relative"
            style={{
              background: `linear-gradient(90deg, ${layer.colorHex}, ${layer.accentHex || layer.colorHex})`,
            }}
          >
            {/* Animated melted drips */}
            <motion.span
              initial={{ height: 0 }}
              animate={{ height: 14 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="absolute left-6 top-2 w-4 rounded-b-full"
              style={{ backgroundColor: layer.colorHex }}
            />
            <motion.span
              initial={{ height: 0 }}
              animate={{ height: 18 }}
              transition={{ duration: 0.55, delay: 0.15 }}
              className="absolute left-1/2 -translate-x-1/2 top-2 w-5 rounded-b-full"
              style={{ backgroundColor: layer.accentHex || layer.colorHex }}
            />
            <motion.span
              initial={{ height: 0 }}
              animate={{ height: 12 }}
              transition={{ duration: 0.45, delay: 0.2 }}
              className="absolute right-8 top-2 w-3.5 rounded-b-full"
              style={{ backgroundColor: layer.colorHex }}
            />
          </motion.div>
        </div>
      );

    case 'lettuce':
      return (
        <div className="w-[94%] h-4 flex items-center justify-center">
          <svg viewBox="0 0 240 24" className="w-full h-full drop-shadow">
            <path
              d="M4 14 Q20 2 38 14 T74 12 T112 14 T150 11 T188 14 T236 12 L232 20 Q190 22 150 18 T70 20 Q30 22 4 18 Z"
              fill={layer.colorHex}
            />
          </svg>
        </div>
      );

    case 'tomato':
      return (
        <div className="w-[84%] flex items-center justify-center gap-1.5">
          <div
            className="w-1/2 h-3.5 rounded-full border-b-2"
            style={{ backgroundColor: layer.colorHex, borderColor: '#8B1E14' }}
          />
          <div
            className="w-1/2 h-3.5 rounded-full border-b-2"
            style={{ backgroundColor: layer.colorHex, borderColor: '#8B1E14' }}
          />
        </div>
      );

    case 'onion':
      return (
        <div className="w-[82%] flex items-center justify-around">
          <div className="w-14 h-3 rounded-full border-[3px]" style={{ borderColor: layer.accentHex || layer.colorHex }} />
          <div className="w-16 h-3 rounded-full border-[3px]" style={{ borderColor: layer.colorHex }} />
          <div className="w-12 h-3 rounded-full border-[3px]" style={{ borderColor: layer.accentHex || layer.colorHex }} />
        </div>
      );

    case 'pickles':
      return (
        <div className="w-[82%] flex items-center justify-around">
          {[0, 1, 2, 3].map((idx) => (
            <div
              key={idx}
              className="w-9 h-2.5 rounded-full border-b-2"
              style={{ backgroundColor: layer.colorHex, borderColor: layer.accentHex || '#3B571C' }}
            />
          ))}
        </div>
      );

    case 'extra-bacon':
      return (
        <div className="w-[90%] flex flex-col gap-0.5 items-center">
          <div
            className="w-full h-3 rounded-full shadow relative overflow-hidden"
            style={{
              background: `repeating-linear-gradient(90deg, ${layer.colorHex} 0 18px, ${layer.accentHex || '#F5EBDD'} 18px 25px)`,
            }}
          />
        </div>
      );

    case 'extra-caramel-onion':
      return (
        <div
          className="w-[84%] h-3 rounded-full shadow-inner"
          style={{
            background: `linear-gradient(90deg, ${layer.colorHex}, ${layer.accentHex || '#A05B3B'}, ${layer.colorHex})`,
          }}
        />
      );

    default:
      // Sauces
      return (
        <div
          className="w-[80%] h-2.5 rounded-full shadow"
          style={{
            background: `linear-gradient(90deg, ${layer.colorHex}, ${layer.accentHex || layer.colorHex})`,
          }}
        />
      );
  }
};
