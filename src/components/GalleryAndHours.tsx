import React, { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Clock, Sparkles, Wine } from 'lucide-react';
import { GALLERY_PIZZAS, SITE_CONFIG } from '../data/siteConfig';
import { OliveFlourish } from './Ornaments';

export const GalleryAndHours: React.FC = () => {
  const carouselRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const scrollByCard = (dir: 'left' | 'right') => {
    if (!carouselRef.current) return;
    const distance = dir === 'left' ? -360 : 360;
    carouselRef.current.scrollBy({ left: distance, behavior: 'smooth' });
  };

  return (
    <section
      id="galeria"
      className="bg-[#140507] text-[#FBF7F0] py-16 sm:py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <OliveFlourish className="w-14 h-5 text-[#E8B04B] mb-1" />
            <p className="font-script text-3xl text-[#FFE09A] leading-none">
              Direto do forno
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#FBF7F0]">
              Galeria de dar água na boca
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCard('left')}
              aria-label="Rolar galeria para a esquerda"
              className="w-12 h-12 rounded-full border border-[#E8B04B]/40 text-[#FFE09A] hover:bg-[#E8B04B] hover:text-[#140507] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard('right')}
              aria-label="Rolar galeria para a direita"
              className="w-12 h-12 rounded-full border border-[#E8B04B]/40 text-[#FFE09A] hover:bg-[#E8B04B] hover:text-[#140507] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div
          ref={carouselRef}
          className="flex gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-4 -mx-1 px-1"
        >
          {GALLERY_PIZZAS.map((pizza) => (
            <motion.article
              key={pizza.id}
              whileHover={prefersReducedMotion ? undefined : { y: -6 }}
              transition={{ duration: 0.25 }}
              className="group relative min-w-[280px] sm:min-w-[350px] lg:min-w-[380px] snap-start rounded-3xl overflow-hidden bg-[#22070B] border border-[#E8B04B]/20 shrink-0 shadow-xl"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#140507]">
                <img
                  src={pizza.image}
                  alt={pizza.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-5">
                <h3 className="font-serif text-2xl font-bold text-[#FBF7F0]">
                  {pizza.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#FBF7F0]/75 mt-1 leading-relaxed">
                  {pizza.subtitle}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          <div className="rounded-3xl bg-gradient-to-br from-[#6B0F1A] to-[#50040F] border border-[#E8B04B]/30 p-6 sm:p-8 flex flex-col justify-between gap-4 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-script text-2xl text-[#FFE09A] leading-none mb-1">
                  Em breve
                </p>
                <h3 className="font-serif text-3xl font-bold text-[#FBF7F0]">
                  Happy Hour BIBI
                </h3>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-[#140507]/60 text-[#FFE09A] flex items-center justify-center shrink-0">
                <Wine className="w-5 h-5" />
              </div>
            </div>
            <p className="text-sm text-[#FBF7F0]/85 leading-relaxed">
              Em breve: seleção especial de drinks autorais, taças de vinho e entradinhas italianas para abrir a noite em Florianópolis.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#FFE09A]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Acompanhe novidades em {SITE_CONFIG.instagramHandle}</span>
            </div>
          </div>

          <div className="rounded-3xl bg-[#FBF7F0] text-[#140507] p-6 sm:p-8 flex flex-col justify-between gap-4 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-script text-2xl text-[#6B0F1A] leading-none mb-1">
                  Horário de atendimento
                </p>
                <h3 className="font-serif text-3xl font-bold text-[#140507]">
                  Aberto todos os dias
                </h3>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-[#50040F] text-[#FFE09A] flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
            </div>
            <div>
              <p className="font-serif text-3xl font-bold text-[#50040F] tabular-nums">
                18h às 23h30
              </p>
              <p className="text-sm text-[#140507]/75 mt-1">
                Rodízio completo e cardápio à la carte no salão ou pelo delivery.
              </p>
            </div>
            <p className="text-xs text-[#140507]/60">{SITE_CONFIG.address.full}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
