import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Droplets, Flame, Leaf, ShoppingBag, Timer, Wheat, MessageCircle } from 'lucide-react';
import { EXPLODED_LAYERS, SITE_CONFIG } from '../data/siteConfig';
import { OliveFlourish } from './Ornaments';

const LAYER_ICONS = {
  timer: Timer,
  droplets: Droplets,
  flame: Flame,
  wheat: Wheat,
  leaf: Leaf,
};

// Folhas frescas de manjericão no topo (SVG autoral vibrante)
const BasilTopVisual: React.FC = () => (
  <svg viewBox="0 0 320 320" className="w-[82%] h-[82%] drop-shadow-[0_18px_22px_rgba(0,0,0,0.7)]">
    <defs>
      <linearGradient id="basilAuto1" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#77C04E" />
        <stop offset="55%" stopColor="#3B7826" />
        <stop offset="100%" stopColor="#1F4513" />
      </linearGradient>
      <linearGradient id="basilAuto2" x1="100%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#8FD464" />
        <stop offset="60%" stopColor="#498A31" />
        <stop offset="100%" stopColor="#265018" />
      </linearGradient>
    </defs>
    <g transform="translate(88 84) rotate(-32)">
      <path d="M0 -34C18 -20 24 4 12 24C6 32 -6 32 -12 24C-24 4 -18 -20 0 -34Z" fill="url(#basilAuto1)" />
      <path d="M0 -28V26M0 -10L10 -16M0 2L-11 -4" stroke="#B6EE8E" strokeWidth="1.2" strokeOpacity="0.6" fill="none" />
    </g>
    <g transform="translate(226 94) rotate(40)">
      <path d="M0 -30C16 -18 20 4 10 21C5 28 -5 28 -10 21C-20 4 -16 -18 0 -30Z" fill="url(#basilAuto2)" />
      <path d="M0 -24V22M0 -8L9 -13M0 4L-9 -2" stroke="#B6EE8E" strokeWidth="1.2" strokeOpacity="0.6" fill="none" />
    </g>
    <g transform="translate(158 156) rotate(8)">
      <path d="M0 -38C21 -22 27 5 14 27C7 36 -7 36 -14 27C-27 5 -21 -22 0 -38Z" fill="url(#basilAuto2)" />
      <path d="M0 -30V29M0 -12L12 -18M0 2L-12 -5M0 14L10 8" stroke="#C6F4A0" strokeWidth="1.4" strokeOpacity="0.65" fill="none" />
    </g>
    <g transform="translate(105 218) rotate(-52)">
      <path d="M0 -28C15 -16 19 4 9 19C4 25 -4 25 -9 19C-19 4 -15 -16 0 -28Z" fill="url(#basilAuto1)" />
      <path d="M0 -22V20M0 -6L8 -11M0 4L-8 -1" stroke="#B6EE8E" strokeWidth="1.1" strokeOpacity="0.55" fill="none" />
    </g>
    <g transform="translate(218 214) rotate(28)">
      <path d="M0 -32C17 -19 22 4 11 22C5 29 -5 29 -11 22C-22 4 -17 -19 0 -32Z" fill="url(#basilAuto1)" />
      <path d="M0 -26V24M0 -8L10 -14M0 4L-10 -2" stroke="#B6EE8E" strokeWidth="1.2" strokeOpacity="0.55" fill="none" />
    </g>
  </svg>
);

const FIRE_SPARKS = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${8 + ((i * 17) % 84)}%`,
  size: 2.5 + (i % 3) * 1.4,
  delay: (i * 0.35) % 3.8,
  duration: 3.4 + (i % 4) * 0.75,
  drift: i % 2 === 0 ? 22 : -22,
}));

export const AutonomousPizza3D: React.FC = () => {
  const [assembled, setAssembled] = useState(false);
  const [activeLayerIdx, setActiveLayerIdx] = useState(2);
  const prefersReducedMotion = useReducedMotion();

  // Ciclo 3D autônomo contínuo (estilo do vídeo de referência: flutua separado -> junta no calor do fogo -> flutua de novo)
  useEffect(() => {
    if (prefersReducedMotion) return;

    const cycle = window.setInterval(() => {
      setAssembled((prev) => !prev);
    }, 3400);

    const highlight = window.setInterval(() => {
      setActiveLayerIdx((prev) => (prev + 1) % EXPLODED_LAYERS.length);
    }, 2200);

    return () => {
      window.clearInterval(cycle);
      window.clearInterval(highlight);
    };
  }, [prefersReducedMotion]);

  const layerSpreadDesktop = [108, 54, 0, -56, -108];
  const layerSpreadMobile = [76, 38, 0, -38, -76];

  return (
    <section
      id="vitrine-3d"
      className="relative bg-[#140507] text-[#FBF7F0] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Fundo cinematográfico de forno a lenha com chamas vivas */}
      <div className="absolute inset-0 z-0">
        <img
          src={SITE_CONFIG.ovenBackdropImage}
          alt="Forno a lenha italiano com chamas douradas"
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-50 scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#140507] via-[#140507]/58 to-[#140507]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_54%,rgba(255,115,29,0.22),rgba(80,4,15,0.45)_44%,rgba(20,5,7,0.92)_85%)]" />
      </div>

      {/* Faíscas e fumaça quente subindo sozinhas */}
      {!prefersReducedMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2] overflow-hidden">
          {FIRE_SPARKS.map((s) => (
            <motion.span
              key={s.id}
              className="absolute bottom-[-8px] rounded-full bg-gradient-to-t from-[#FF5B0D] via-[#F5C76B] to-[#FFF6C9] shadow-[0_0_12px_rgba(255,130,30,0.9)]"
              style={{ left: s.left, width: s.size, height: s.size }}
              animate={{
                y: [0, -560],
                x: [0, s.drift, -s.drift * 0.4],
                opacity: [0, 1, 0.7, 0],
                scale: [0.5, 1.3, 0.4],
              }}
              transition={{
                duration: s.duration,
                repeat: Infinity,
                delay: s.delay,
                ease: 'easeOut',
              }}
            />
          ))}
        </div>
      )}

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Cabeçalho ilustrado */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="flex justify-center mb-1">
            <OliveFlourish className="w-20 h-6 text-[#E8B04B]" />
          </div>
          <p className="font-script text-3xl sm:text-4xl text-[#FFE09A] leading-none mb-1">
            Arte in movimento
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-[#FBF7F0] leading-tight">
            Forno vivo, camadas que ganham vida
          </h2>
          <p className="text-sm sm:text-base text-[#FBF7F0]/80 mt-3 max-w-xl mx-auto">
            Sem precisar rolar: observe nossa massa de 72 horas, molho pelati, mozzarella derretida, toppings selecionados e manjericão se encontrando sobre o calor do forno.
          </p>
        </div>

        {/* Palco principal 3D Autônomo + Destaques laterais */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Lista interativa esquerda */}
          <div className="order-2 lg:order-1 lg:col-span-3 space-y-3">
            {EXPLODED_LAYERS.slice(0, 3).map((layer, idx) => {
              const Icon = LAYER_ICONS[layer.iconName];
              const isHighlighted = activeLayerIdx === idx;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => {
                    setActiveLayerIdx(idx);
                    setAssembled(false);
                  }}
                  className={`w-full text-left rounded-2xl p-4 border transition-all cursor-pointer flex items-start gap-3 ${
                    isHighlighted
                      ? 'bg-[#6B0F1A]/85 border-[#E8B04B] shadow-[0_0_24px_rgba(232,176,75,0.28)] scale-[1.02]'
                      : 'bg-[#140507]/65 border-[#FBF7F0]/12 hover:border-[#E8B04B]/45'
                  }`}
                >
                  <div className="w-10 h-10 rounded-full bg-[#140507] border border-[#E8B04B]/50 flex items-center justify-center shrink-0 text-[#E8B04B]">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-serif text-lg font-bold text-[#FFE09A] leading-tight">
                      {layer.metricPrefix}
                      {layer.metricValue}
                      {layer.metricSuffix} · {layer.badgeText}
                    </p>
                    <p className="text-xs text-[#FBF7F0]/75 mt-1 leading-snug">
                      {layer.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* PALCO 3D AUTÔNOMO (MOVIMENTO CONTÍNUO SOZINHO) */}
          <div className="order-1 lg:order-2 lg:col-span-6 relative h-[320px] sm:h-[420px] lg:h-[480px] flex items-center justify-center">
            {/* Aura pulsante de fogo atrás da pizza */}
            <motion.div
              aria-hidden="true"
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      scale: assembled ? [1, 1.18, 1] : [0.95, 1.08, 0.95],
                      opacity: assembled ? [0.55, 0.9, 0.55] : [0.35, 0.55, 0.35],
                    }
              }
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[radial-gradient(circle,rgba(255,140,36,0.55)_0%,rgba(232,176,75,0.22)_40%,transparent_72%)] blur-2xl"
            />

            {/* Vapor quente quando as camadas se selam */}
            {!prefersReducedMotion && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 w-56 h-32 z-30"
              >
                {[0, 1, 2].map((w) => (
                  <motion.div
                    key={w}
                    className="absolute bottom-0 rounded-full bg-gradient-to-t from-[#FFF4D2]/22 via-[#FBF7F0]/10 to-transparent blur-xl"
                    style={{ left: `${22 + w * 24}%`, width: 42 + w * 8, height: 110 }}
                    animate={{
                      y: [16, -68],
                      opacity: assembled ? [0, 0.55, 0] : [0, 0.25, 0],
                      scaleX: [0.9, 1.4, 1.7],
                    }}
                    transition={{
                      duration: 2.8 + w * 0.6,
                      repeat: Infinity,
                      delay: w * 0.6,
                      ease: 'easeOut',
                    }}
                  />
                ))}
              </div>
            )}

            {/* Container 3D respirando e girando levemente sozinho */}
            <motion.div
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      y: [-8, 8, -8],
                      rotateY: [-9, 9, -9],
                    }
              }
              transition={{
                duration: 6.4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{ perspective: '1200px', transformStyle: 'preserve-3d' }}
              className="relative w-[240px] h-[240px] sm:w-[330px] sm:h-[330px] lg:w-[370px] lg:h-[370px]"
            >
              {EXPLODED_LAYERS.map((layer, idx) => {
                const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;
                const spreadY = isMobile ? layerSpreadMobile[idx] : layerSpreadDesktop[idx];
                const yTarget = assembled ? 0 : spreadY;
                const rotateXTarget = assembled ? 14 : 58;
                const rotateZTarget = assembled
                  ? idx % 2 === 0
                    ? 2
                    : -2
                  : idx % 2 === 0
                    ? 12
                    : -12;
                const scaleTarget = assembled ? 1.04 : 1 - idx * 0.025;
                const zTarget = assembled ? idx * 4 : idx * 24;

                return (
                  <motion.div
                    key={layer.id}
                    animate={{
                      y: yTarget,
                      z: zTarget,
                      rotateX: rotateXTarget,
                      rotateZ: rotateZTarget,
                      scale: scaleTarget,
                    }}
                    transition={{
                      duration: 1.05,
                      delay: assembled ? (4 - idx) * 0.05 : idx * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{ zIndex: idx + 1, transformStyle: 'preserve-3d' }}
                    className="absolute inset-0 flex items-center justify-center will-change-transform"
                  >
                    {layer.isBasilSvg ? (
                      <div className="w-full h-full flex items-center justify-center">
                        <BasilTopVisual />
                      </div>
                    ) : (
                      <img
                        src={layer.imageSrc}
                        alt={layer.title}
                        referrerPolicy="no-referrer"
                        className={`w-full h-full object-contain rounded-full mix-blend-lighten select-none pointer-events-none drop-shadow-[0_24px_26px_rgba(0,0,0,0.85)] ${
                          layer.id === 'ingredientes' ? 'pizza-ring-mask' : 'pizza-layer-mask'
                        }`}
                      />
                    )}
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

          {/* Lista interativa direita + botão controle rápido */}
          <div className="order-3 lg:col-span-3 space-y-3">
            {EXPLODED_LAYERS.slice(3, 5).map((layer, offset) => {
              const idx = offset + 3;
              const Icon = LAYER_ICONS[layer.iconName];
              const isHighlighted = activeLayerIdx === idx;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => {
                    setActiveLayerIdx(idx);
                    setAssembled(false);
                  }}
                  className={`w-full text-left rounded-2xl p-4 border transition-all cursor-pointer flex items-start gap-3 ${
                    isHighlighted
                      ? 'bg-[#6B0F1A]/85 border-[#E8B04B] shadow-[0_0_24px_rgba(232,176,75,0.28)] scale-[1.02]'
                      : 'bg-[#140507]/65 border-[#FBF7F0]/12 hover:border-[#E8B04B]/45'
                  }`}
                >
                  <div className="w-10 h-10 rounded-full bg-[#140507] border border-[#E8B04B]/50 flex items-center justify-center shrink-0 text-[#E8B04B]">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-serif text-lg font-bold text-[#FFE09A] leading-tight">
                      {layer.metricPrefix}
                      {layer.metricValue}
                      {layer.metricSuffix} · {layer.badgeText}
                    </p>
                    <p className="text-xs text-[#FBF7F0]/75 mt-1 leading-snug">
                      {layer.description}
                    </p>
                  </div>
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setAssembled((prev) => !prev)}
              className="w-full min-h-[46px] px-4 py-2.5 rounded-2xl bg-[#50040F]/85 border border-[#E8B04B]/55 text-[#FFE09A] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#6B0F1A] transition-colors cursor-pointer"
            >
              {assembled ? 'Separar camadas em 3D' : 'Juntar pizza agora'}
            </button>
          </div>
        </div>

        {/* CTAs de impacto abaixo da vitrine 3D */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <motion.a
            href="#cardapio"
            whileHover={prefersReducedMotion ? undefined : { scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.96 }}
            className="btn-shimmer min-h-[52px] px-8 py-3.5 rounded-full bg-gradient-to-r from-[#E8B04B] via-[#F7CE78] to-[#D99B30] text-[#140507] font-bold text-sm sm:text-base flex items-center gap-2.5 shadow-[0_10px_30px_rgba(232,176,75,0.4)]"
          >
            <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
            <span>Montar Meu Pedido</span>
          </motion.a>

          <motion.a
            href={SITE_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={prefersReducedMotion ? undefined : { scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.96 }}
            className="min-h-[52px] px-7 py-3.5 rounded-full bg-[#25D366] text-[#0B2915] font-bold text-sm sm:text-base flex items-center gap-2.5 shadow-[0_10px_28px_rgba(37,211,102,0.3)] hover:bg-[#34E074] transition-colors"
          >
            <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
            <span>Falar no WhatsApp</span>
          </motion.a>
        </div>
      </div>
    </section>
  );
};
