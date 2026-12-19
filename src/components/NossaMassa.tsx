import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  CalendarDays,
  Clock,
  Droplets,
  MapPin,
  MessageCircle,
  ShoppingBag,
  UtensilsCrossed,
  Wheat,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { OliveFlourish } from './Ornaments';

const MASSA_PILLARS = [
  {
    id: 'fermentacao',
    index: '01.',
    title: 'Longa Fermentação',
    metric: '72 horas de maturação',
    description:
      'Descanso lento em temperatura controlada para desenvolver aroma, leveza e fácil digestão com alvéolos aerados.',
    icon: Clock,
  },
  {
    id: 'farinha',
    index: '02.',
    title: 'Farinha 00 Italiana',
    metric: 'Moagem extrafina Tipo 00',
    description:
      'Trigo nobre importado que garante elasticidade perfeita, crocância delicada e borda alta leopardada no forno.',
    icon: Wheat,
  },
  {
    id: 'pelati',
    index: '03.',
    title: 'Pelati Italiano',
    metric: 'Tomates San Marzano',
    description:
      'Molho preparado apenas com tomates pelati, flor de sal e azeite extravirgem para acidez equilibrada.',
    icon: Droplets,
  },
];

const LINKTREE_SHORTCUTS = [
  {
    label: 'Conheça nosso cardápio',
    href: '#cardapio',
    icon: UtensilsCrossed,
    external: false,
    accent: false,
  },
  {
    label: 'Faça sua reserva',
    href: '#reservas',
    icon: CalendarDays,
    external: false,
    accent: false,
  },
  {
    label: 'Peça pelo delivery',
    href: '#delivery',
    icon: ShoppingBag,
    external: false,
    accent: false,
  },
  {
    label: 'WhatsApp Oficial',
    href: SITE_CONFIG.whatsappUrl,
    icon: MessageCircle,
    external: true,
    accent: true,
  },
  {
    label: 'Localização',
    href: '#contato',
    icon: MapPin,
    external: false,
    accent: false,
  },
];

export const NossaMassa: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="nossa-massa"
      className="bg-[#FBF7F0] text-[#140507] py-16 sm:py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-12">
          <div className="mb-1">
            <OliveFlourish className="w-16 h-5 text-[#CC9432]" />
          </div>
          <p className="font-script text-3xl sm:text-4xl text-[#6B0F1A] leading-none">
            Tradizione & passione
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#140507] leading-tight">
            Nossa massa, nossa essência
          </h2>
          <p className="text-sm sm:text-base text-[#140507]/75 mt-3 leading-relaxed">
            Respeitamos o tempo da fermentação natural e os ingredientes autênticos da Itália para servir uma pizza leve e inesquecível em Santa Mônica.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {MASSA_PILLARS.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <motion.article
                key={pillar.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={prefersReducedMotion ? undefined : { y: -6 }}
                className="group rounded-3xl bg-white border border-[#140507]/8 p-6 sm:p-8 shadow-[0_12px_32px_rgba(20,5,7,0.05)] hover:shadow-[0_20px_46px_rgba(80,4,15,0.12)] transition-shadow"
              >
                <div className="flex items-center justify-between mb-6">
                  <motion.div
                    animate={
                      prefersReducedMotion ? undefined : { rotate: [0, 5, -5, 0] }
                    }
                    transition={{
                      duration: 4.5 + i,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="w-13 h-13 rounded-2xl bg-gradient-to-br from-[#6B0F1A] to-[#50040F] text-[#FFE09A] flex items-center justify-center shadow-md"
                  >
                    <Icon className="w-6 h-6" />
                  </motion.div>
                  <span className="font-serif text-xl font-bold text-[#6B0F1A]/75 tabular-nums">
                    {pillar.index}
                  </span>
                </div>

                <p className="text-xs uppercase tracking-[0.16em] text-[#6B0F1A] font-semibold mb-1">
                  {pillar.metric}
                </p>
                <h3 className="font-serif text-2xl font-bold text-[#140507] mb-2.5">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#140507]/75 leading-relaxed">
                  {pillar.description}
                </p>
              </motion.article>
            );
          })}
        </div>

        {/* Atalhos estilo Linktree da Bibi */}
        <div className="mt-12 pt-10 border-t border-[#140507]/10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#140507]">
              Acesso rápido
            </h3>
            <span className="text-xs sm:text-sm text-[#140507]/65 font-medium">
              {SITE_CONFIG.instagramHandle} · WhatsApp {SITE_CONFIG.whatsappDisplay}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {LINKTREE_SHORTCUTS.map((item) => {
              const Icon = item.icon;
              return (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className={`min-h-[52px] px-4 py-3 rounded-2xl transition-all flex items-center justify-between gap-3 group shadow-md ${
                    item.accent
                      ? 'bg-[#25D366] text-[#082412] font-bold hover:bg-[#34E074]'
                      : 'bg-[#50040F] text-[#FBF7F0] hover:bg-[#6B0F1A] font-semibold'
                  }`}
                >
                  <span className="flex items-center gap-2.5 text-sm truncate">
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        item.accent ? 'text-[#082412]' : 'text-[#FFE09A]'
                      }`}
                    />
                    <span className="truncate">{item.label}</span>
                  </span>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 transition-transform group-hover:translate-x-1 ${
                      item.accent ? 'text-[#082412]' : 'text-[#FFE09A]'
                    }`}
                  />
                </motion.a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
