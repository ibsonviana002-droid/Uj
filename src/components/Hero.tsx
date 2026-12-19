import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  CalendarDays,
  Flame,
  MessageCircle,
  UtensilsCrossed,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { ArtisanStampSeal, OliveFlourish } from './Ornaments';

const ITALIAN_QUOTES = [
  'Dove ogni fetta racconta una storia.',
  'La vera pizza napoletana, fatta con passione.',
];

const EMBERS = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  left: `${6 + ((i * 19) % 88)}%`,
  size: 2.5 + (i % 4),
  delay: (i * 0.45) % 4,
  duration: 4.5 + (i % 4) * 1.1,
  drift: i % 2 === 0 ? 18 : -18,
}));

export const Hero: React.FC = () => {
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [videoFailed, setVideoFailed] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const timer = window.setInterval(() => {
      setQuoteIdx((prev) => (prev + 1) % ITALIAN_QUOTES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="inicio"
      className="relative min-h-[100svh] pt-24 pb-14 md:pt-28 md:pb-20 overflow-hidden bg-[#140507] flex flex-col justify-between"
    >
      {/* VÍDEO EM TELA CHEIA DA FATIA DE QUEIJO ATRÁS DO NOME BIBI – PIZZA */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {!videoFailed ? (
          <video
            src={SITE_CONFIG.heroVideoUrl}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster={SITE_CONFIG.cheesePullImage}
            onError={() => setVideoFailed(true)}
            className="w-full h-full object-cover object-center scale-[1.03]"
          />
        ) : (
          <img
            src={SITE_CONFIG.cheesePullImage}
            alt="Fatia de pizza napolitana puxando queijo derretido"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center scale-[1.05]"
          />
        )}

        {/* Camadas dramáticas de escurecimento vinho/carvão + brilho quente central */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#140507]/85 via-[#2B040A]/52 to-[#140507]/95" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(232,176,75,0.16),rgba(80,4,15,0.42)_48%,rgba(20,5,7,0.88)_92%)]" />
      </div>

      {/* Brasas vivas e partículas douradas subindo sobre o vídeo */}
      {!prefersReducedMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2] overflow-hidden">
          {EMBERS.map((e) => (
            <motion.span
              key={e.id}
              className="absolute bottom-[-12px] rounded-full bg-gradient-to-t from-[#FF6B1A] via-[#E8B04B] to-[#FFF2B2] shadow-[0_0_10px_rgba(232,176,75,0.9)]"
              style={{ left: e.left, width: e.size, height: e.size }}
              animate={{
                y: ['0vh', '-95vh'],
                x: [0, e.drift, -e.drift * 0.5],
                opacity: [0, 0.95, 0.65, 0],
                scale: [0.6, 1.35, 0.5],
              }}
              transition={{
                duration: e.duration,
                repeat: Infinity,
                delay: e.delay,
                ease: 'easeOut',
              }}
            />
          ))}

          {/* Ondas sutis de calor/vapor quente */}
          {[0, 1, 2].map((wisp) => (
            <motion.div
              key={wisp}
              className="absolute bottom-8 rounded-full bg-gradient-to-t from-[#FFE09A]/14 via-[#FBF7F0]/6 to-transparent blur-2xl"
              style={{
                left: `${18 + wisp * 26}%`,
                width: 140 + wisp * 30,
                height: 220,
              }}
              animate={{
                y: [20, -140],
                opacity: [0, 0.35, 0],
                scaleX: [0.9, 1.25, 1.5],
              }}
              transition={{
                duration: 6 + wisp * 1.3,
                repeat: Infinity,
                delay: wisp * 1.5,
                ease: 'easeOut',
              }}
            />
          ))}
        </div>
      )}

      {/* Selo artesanal giratório flutuante no canto superior direito (Desktop) */}
      <div className="hidden md:block absolute top-24 right-8 lg:right-14 z-20">
        <ArtisanStampSeal className="w-28 h-28 drop-shadow-[0_12px_24px_rgba(0,0,0,0.65)]" />
      </div>

      {/* Conteúdo Central com Tipografia Manuscrita + Serifa Clássica Dramática */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 flex flex-col items-center justify-center text-center">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center"
        >
          {/* Kicker elegante com ramo de oliveira */}
          <div className="flex items-center gap-2 text-[#FFE09A] mb-2">
            <OliveFlourish className="w-16 sm:w-24 h-6 text-[#E8B04B]" />
          </div>

          <p className="font-script text-2xl sm:text-4xl text-[#FFE09A] drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] -mb-1 sm:-mb-2">
            La vera pizza napoletana
          </p>

          {/* Nome da Pizzaria Ilustrado e Brilhante */}
          <h1 className="font-serif font-extrabold text-[clamp(3.3rem,11vw,7.4rem)] leading-[0.94] tracking-[0.06em] uppercase gold-text-gradient drop-shadow-[0_12px_32px_rgba(0,0,0,0.85)] py-1">
            BIBI – PIZZA
          </h1>

          <div className="flex items-center gap-3 text-xs sm:text-sm uppercase tracking-[0.26em] text-[#FBF7F0]/90 font-medium mt-1 mb-4 drop-shadow">
            <span>Santa Mônica</span>
            <span className="text-[#E8B04B]" aria-hidden="true">✦</span>
            <span>Florianópolis</span>
          </div>

          {/* Frase em italiano em letra manuscrita luminosa */}
          <div className="min-h-[3.2rem] sm:min-h-[3.8rem] flex items-center justify-center mb-4">
            <AnimatePresence mode="wait">
              <motion.p
                key={quoteIdx}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10, filter: 'blur(4px)' }}
                transition={{ duration: 0.5 }}
                className="font-script text-3xl sm:text-5xl text-[#FFE09A] leading-tight drop-shadow-[0_4px_14px_rgba(0,0,0,0.9)] px-2"
              >
                {ITALIAN_QUOTES[quoteIdx]}
              </motion.p>
            </AnimatePresence>
          </div>

          <p className="max-w-xl text-sm sm:text-base lg:text-lg text-[#FBF7F0]/92 leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] mb-7">
            Massa de <strong className="text-[#FFE09A] font-semibold">longa fermentação (72h)</strong>, farinha 00 italiana e queijo derretendo no forno a 480°C — feita para dar água na boca em cada fatia.
          </p>

          {/* Botões mais animados, presentes e visíveis */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 w-full max-w-2xl">
            <motion.a
              href="#cardapio"
              whileHover={prefersReducedMotion ? undefined : { scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="btn-shimmer min-h-[52px] px-7 sm:px-8 py-3.5 rounded-full bg-gradient-to-r from-[#E8B04B] via-[#F7CE78] to-[#D99B30] text-[#140507] font-bold text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-[0_10px_32px_rgba(232,176,75,0.45)] whitespace-nowrap"
            >
              <UtensilsCrossed className="w-4 h-4 sm:w-5 sm:h-5" />
              <span>Ver Cardápio</span>
            </motion.a>

            <motion.a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={prefersReducedMotion ? undefined : { scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="whatsapp-pulse-ring min-h-[52px] px-7 sm:px-8 py-3.5 rounded-full bg-[#25D366] text-[#0B2915] font-bold text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-[0_10px_28px_rgba(37,211,102,0.38)] hover:bg-[#34E074] transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
              <span>Pedir no WhatsApp</span>
            </motion.a>

            <motion.a
              href="#reservas"
              whileHover={prefersReducedMotion ? undefined : { scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="min-h-[50px] px-6 py-3 rounded-full bg-[#140507]/60 backdrop-blur-md border border-[#E8B04B]/65 text-[#FFE09A] font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#50040F]/80 transition-colors whitespace-nowrap"
            >
              <CalendarDays className="w-4 h-4" />
              <span>Fazer Reserva</span>
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Rodapé do Hero */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 w-full mt-8 flex flex-col items-center gap-3 text-center">
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#FBF7F0]/85 drop-shadow">
          <span className="inline-flex items-center gap-1.5 text-[#FFE09A] font-medium">
            <Flame className="w-3.5 h-3.5" />
            Rodízio R$ 99,90
          </span>
          <span aria-hidden="true">·</span>
          <span>À la carte</span>
          <span aria-hidden="true">·</span>
          <span>{SITE_CONFIG.hours}</span>
        </div>

        <motion.a
          href="#vitrine-3d"
          animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#FFE09A]/85 hover:text-[#FFE09A] transition-colors pt-1"
        >
          <span>Sinta o calor do forno</span>
          <ArrowDown className="w-3.5 h-3.5" />
        </motion.a>
      </div>
    </section>
  );
};
