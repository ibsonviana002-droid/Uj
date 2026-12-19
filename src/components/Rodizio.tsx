import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CalendarDays, Check, Flame, Sparkles, Utensils } from 'lucide-react';
import { RODIZIO_DATA, formatBRL } from '../data/menuData';

export const Rodizio: React.FC = () => {
  const [activeGroup, setActiveGroup] = useState<'all' | string>('all');
  const prefersReducedMotion = useReducedMotion();

  const visibleSections =
    activeGroup === 'all'
      ? RODIZIO_DATA.sections
      : RODIZIO_DATA.sections.filter((s) => s.id === activeGroup);

  return (
    <section
      id="rodizio"
      className="relative bg-[#50040F] text-[#FBF7F0] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Brilho suave no fundo vinho */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[460px] h-[460px] rounded-full bg-[#E8B04B]/10 blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Card em destaque com preços do Rodízio */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl bg-[#140507]/65 border border-[#E8B04B]/30 p-6 sm:p-10 lg:p-12 shadow-2xl mb-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#FFE09A] font-semibold mb-1">
                <Flame className="w-4 h-4" />
                <span>Experiência Completa à Mesa</span>
              </div>

              <p className="font-script text-3xl text-[#FFE09A] leading-none mb-1">
                Per tutti i gusti
              </p>

              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#FBF7F0] leading-tight">
                Rodízio Napoletano BIBI
              </h2>

              <p className="text-sm sm:text-base text-[#FBF7F0]/80 mt-3 max-w-xl leading-relaxed">
                Sabores salgados clássicos e especiais, entradas crocantes, massas artesanais e nossas pizzas doces servidas quentinhas diretamente do forno.
              </p>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-[#FBF7F0]/75 mt-5">
                <span>{RODIZIO_DATA.schedule}</span>
                <span aria-hidden="true">·</span>
                <span>Massa de longa fermentação</span>
                <span aria-hidden="true">·</span>
                <span>Farinha 00</span>
              </div>
            </div>

            {/* Bloco de valores */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <div className="rounded-2xl bg-[#6B0F1A]/80 border border-[#E8B04B]/40 p-5 flex items-center justify-between gap-4 shadow-lg">
                <div>
                  <span className="block text-xs uppercase tracking-[0.16em] text-[#FFE09A] font-semibold">
                    Adulto
                  </span>
                  <span className="text-xs text-[#FBF7F0]/75">Por pessoa</span>
                </div>
                <span className="font-serif text-3xl sm:text-4xl font-bold text-[#FBF7F0] tabular-nums">
                  {formatBRL(RODIZIO_DATA.priceAdult)}
                </span>
              </div>

              <div className="rounded-2xl bg-[#140507]/70 border border-[#FBF7F0]/14 p-5 flex items-center justify-between gap-4">
                <div>
                  <span className="block text-xs uppercase tracking-[0.16em] text-[#F5C76B] font-semibold">
                    Infantil
                  </span>
                  <span className="text-xs text-[#FBF7F0]/70">
                    De {RODIZIO_DATA.childAgeRange}
                  </span>
                </div>
                <span className="font-serif text-2xl sm:text-3xl font-bold text-[#FFE09A] tabular-nums">
                  {formatBRL(RODIZIO_DATA.priceChild)}
                </span>
              </div>

              <a
                href="#reservas"
                className="btn-shimmer sm:col-span-2 lg:col-span-1 min-h-[50px] px-6 py-3 rounded-full bg-gradient-to-r from-[#E8B04B] via-[#F7CE78] to-[#D99B30] text-[#140507] font-bold text-sm flex items-center justify-center gap-2 hover:brightness-105 active:scale-[0.98] transition-all shadow-[0_10px_28px_rgba(232,176,75,0.38)]"
              >
                <CalendarDays className="w-4 h-4" />
                <span>Reservar mesa para o rodízio</span>
              </a>
            </div>
          </div>
        </motion.div>

        {/* Abas de filtro da lista do rodízio */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#FBF7F0]">
            O que está incluso no rodízio
          </h3>

          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
            <button
              type="button"
              onClick={() => setActiveGroup('all')}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                activeGroup === 'all'
                  ? 'bg-[#E8B04B] text-[#140507] font-semibold'
                  : 'bg-[#140507]/45 text-[#FBF7F0]/75 hover:text-[#FBF7F0]'
              }`}
            >
              Tudo incluso
            </button>
            {RODIZIO_DATA.sections.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => setActiveGroup(sec.id)}
                className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  activeGroup === sec.id
                    ? 'bg-[#E8B04B] text-[#140507] font-semibold'
                    : 'bg-[#140507]/45 text-[#FBF7F0]/75 hover:text-[#FBF7F0]'
                }`}
              >
                {sec.title}
              </button>
            ))}
          </div>
        </div>

        {/* Lista organizada do Rodízio */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleSections.map((section) => (
            <div
              key={section.id}
              className="rounded-3xl bg-[#140507]/45 border border-[#FBF7F0]/12 p-6 sm:p-7"
            >
              <div className="flex items-center justify-between gap-3 pb-4 mb-4 border-b border-[#FBF7F0]/12">
                <div className="flex items-center gap-2.5">
                  {section.id === 'doces' ? (
                    <Sparkles className="w-4 h-4 text-[#E8B04B]" />
                  ) : (
                    <Utensils className="w-4 h-4 text-[#E8B04B]" />
                  )}
                  <h4 className="font-serif text-2xl font-semibold text-[#FBF7F0]">
                    {section.title}
                  </h4>
                </div>
                <span className="text-xs text-[#E8B04B] tabular-nums">
                  {section.items.length} opções
                </span>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5">
                {section.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-[#FBF7F0]/85 leading-snug"
                  >
                    <Check className="w-3.5 h-3.5 text-[#E8B04B] shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
