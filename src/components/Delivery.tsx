import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Bike, CheckCircle2, Flame, MessageCircle, ShoppingBag } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

export const Delivery: React.FC = () => {
  const [previewNotice, setPreviewNotice] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleDeliveryClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Como ainda é um placeholder TODO (#delivery), exibe feedback elegante da prévia
    if (SITE_CONFIG.deliveryUrl === '#delivery') {
      e.preventDefault();
      setPreviewNotice(true);
      window.setTimeout(() => setPreviewNotice(false), 3800);
    }
  };

  return (
    <section
      id="delivery"
      className="relative bg-gradient-to-br from-[#6B0F1A] via-[#50040F] to-[#140507] text-[#FBF7F0] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-[#E8B04B]/12 blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-7 space-y-5"
        >
          <p className="text-xs uppercase tracking-[0.22em] text-[#E8B04B] font-semibold">
            BIBI em Casa
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#FBF7F0] leading-tight">
            Peça pelo delivery e receba quentinha em Florianópolis
          </h2>
          <p className="text-sm sm:text-base text-[#FBF7F0]/80 max-w-xl leading-relaxed">
            Assada na hora e acondicionada em caixa térmica ventilada para preservar a crocância do cornicione e a cremosidade da mozzarella até a sua porta.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 max-w-xl">
            <div className="rounded-2xl bg-[#140507]/45 border border-[#FBF7F0]/12 p-4 flex items-start gap-3">
              <Flame className="w-5 h-5 text-[#E8B04B] shrink-0 mt-0.5" />
              <div>
                <h3 className="font-medium text-sm text-[#FBF7F0]">Forno a 480°C</h3>
                <p className="text-xs text-[#FBF7F0]/70 mt-0.5">
                  Preparo artesanal sob demanda todos os dias, 18h às 23h30.
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-[#140507]/45 border border-[#FBF7F0]/12 p-4 flex items-start gap-3">
              <Bike className="w-5 h-5 text-[#E8B04B] shrink-0 mt-0.5" />
              <div>
                <h3 className="font-medium text-sm text-[#FBF7F0]">Entrega ágil</h3>
                <p className="text-xs text-[#FBF7F0]/70 mt-0.5">
                  Saída direta de Santa Mônica para bairros próximos.
                </p>
              </div>
            </div>
          </div>

            {/* Botões principais: Peça pelo delivery & WhatsApp oficial */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {/* TODO: Atualizar href com o link oficial da plataforma de delivery */}
            <motion.a
              href={SITE_CONFIG.deliveryUrl}
              onClick={handleDeliveryClick}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="btn-shimmer min-h-[52px] px-7 py-3.5 rounded-full bg-gradient-to-r from-[#E8B04B] via-[#F7CE78] to-[#D99B30] text-[#140507] font-bold text-sm sm:text-base flex items-center gap-2.5 shadow-[0_10px_28px_rgba(232,176,75,0.4)]"
            >
              <ShoppingBag className="w-5 h-5" />
              <span>Peça pelo delivery</span>
            </motion.a>

            <motion.a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={prefersReducedMotion ? undefined : { scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="whatsapp-pulse-ring min-h-[52px] px-7 py-3.5 rounded-full bg-[#25D366] text-[#082412] font-bold text-sm sm:text-base flex items-center gap-2.5 shadow-[0_10px_28px_rgba(37,211,102,0.35)] hover:bg-[#34E074] transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              <span>WhatsApp {SITE_CONFIG.whatsappDisplay}</span>
            </motion.a>
          </div>

          {previewNotice && (
            <div className="inline-flex items-center gap-2 rounded-2xl bg-[#140507]/85 border border-[#E8B04B]/40 px-4 py-2.5 text-xs text-[#E8B04B]">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>
                Prévia visual: o link oficial de delivery será conectado aqui antes da publicação.
              </span>
            </div>
          )}
        </motion.div>

        {/* Destaque visual da Burrata */}
        <div className="lg:col-span-5">
          <div className="relative rounded-3xl overflow-hidden border border-[#FBF7F0]/15 shadow-2xl aspect-[4/3] bg-[#140507]">
            <img
              src="/src/assets/images/gourmet_burrata_pizza_1797606794192.jpg"
              alt="Pizza Napoletana com Burrata e Pesto de Manjericão BIBI – PIZZA"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#140507]/85 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#E8B04B]">
                  Destaque do Delivery
                </p>
                <p className="font-serif text-2xl font-semibold text-[#FBF7F0]">
                  Pizza Burrata & Pesto
                </p>
              </div>
              <a
                href="#cardapio"
                className="min-h-[40px] px-4 py-2 rounded-full bg-[#FBF7F0] text-[#140507] text-xs font-semibold hover:bg-[#E8B04B] transition-colors whitespace-nowrap shrink-0 flex items-center"
              >
                Ver sabores
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
