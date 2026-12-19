import React from 'react';
import { Clock, ExternalLink, Instagram, MapPin, MessageCircle, Navigation } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

export const Contato: React.FC = () => {
  return (
    <section
      id="contato"
      className="bg-[#FBF7F0] text-[#140507] py-16 sm:py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-10">
          <p className="text-xs uppercase tracking-[0.22em] text-[#6B0F1A] font-semibold mb-1.5">
            Localização & Contato
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#140507]">
            Venha nos visitar em Santa Mônica
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Mapa estilizado do endereço (visual elegante sem dependências externas frágeis) */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-[#140507]/10 bg-[#140507] relative min-h-[300px] sm:min-h-[360px] flex flex-col justify-between p-6 sm:p-8 text-[#FBF7F0]">
            {/* Malha urbana estilizada de Santa Mônica */}
            <svg
              viewBox="0 0 600 360"
              className="absolute inset-0 w-full h-full object-cover opacity-35 pointer-events-none"
              aria-hidden="true"
            >
              <defs>
                <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
                  <path
                    d="M 48 0 L 0 0 0 48"
                    fill="none"
                    stroke="#E8B04B"
                    strokeOpacity="0.22"
                    strokeWidth="0.8"
                  />
                </pattern>
              </defs>
              <rect width="600" height="360" fill="url(#grid)" />
              {/* Avenida Madre Benvenuta */}
              <path
                d="M -20 215 Q 240 165 620 195"
                stroke="#E8B04B"
                strokeWidth="5"
                strokeOpacity="0.65"
                fill="none"
              />
              {/* Vias transversais */}
              <path d="M 160 -10 L 190 370" stroke="#FBF7F0" strokeOpacity="0.22" strokeWidth="2" />
              <path d="M 330 -10 L 315 370" stroke="#FBF7F0" strokeOpacity="0.3" strokeWidth="2.5" />
              <path d="M 470 -10 L 455 370" stroke="#FBF7F0" strokeOpacity="0.2" strokeWidth="2" />
            </svg>

            {/* Pin da Pizzaria */}
            <div className="relative z-10 flex items-center justify-between gap-4">
              <span className="text-xs uppercase tracking-[0.2em] text-[#E8B04B] font-medium">
                Santa Mônica · Florianópolis
              </span>
              <span className="text-xs text-[#FBF7F0]/65">CEP {SITE_CONFIG.address.zip}</span>
            </div>

            <div className="relative z-10 my-auto flex flex-col items-center text-center py-6">
              <div className="w-14 h-14 rounded-full bg-[#50040F] border-2 border-[#E8B04B] flex items-center justify-center shadow-[0_0_28px_rgba(232,176,75,0.4)] mb-3">
                <MapPin className="w-6 h-6 text-[#E8B04B]" />
              </div>
              <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#FBF7F0]">
                {SITE_CONFIG.brandName}
              </p>
              <p className="text-sm text-[#FBF7F0]/80 mt-1">
                {SITE_CONFIG.address.street} · {SITE_CONFIG.address.neighborhood}
              </p>
            </div>

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#FBF7F0]/12">
              <span className="text-xs text-[#FBF7F0]/75">{SITE_CONFIG.address.cityState}</span>
              {/* TODO: Validar link exato do Google Maps */}
              <a
                href={SITE_CONFIG.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[42px] px-5 py-2 rounded-full bg-[#E8B04B] text-[#140507] text-xs sm:text-sm font-semibold flex items-center gap-2 hover:bg-[#F0C26E] transition-colors"
              >
                <Navigation className="w-4 h-4" />
                <span>Como chegar</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Card de Contato e Canais */}
          <div className="lg:col-span-5 rounded-3xl bg-white border border-[#140507]/10 p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-[0_10px_30px_rgba(20,5,7,0.04)]">
            <div className="space-y-5">
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#140507]">
                  Atendimento e Redes
                </h3>
                <p className="text-sm text-[#140507]/70 mt-1">
                  Dúvidas sobre reservas, eventos fechados ou pedidos? Fale direto com nossa equipe.
                </p>
              </div>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#50040F]/10 text-[#50040F] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#6B0F1A]">
                      Endereço
                    </p>
                    <p className="text-sm text-[#140507]/85 mt-0.5">{SITE_CONFIG.address.full}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#50040F]/10 text-[#50040F] flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#6B0F1A]">
                      Funcionamento
                    </p>
                    <p className="text-sm text-[#140507]/85 mt-0.5">{SITE_CONFIG.hours}</p>
                    <p className="text-xs text-[#140507]/60 mt-0.5">Rodízio e à la carte</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-[#140507]/10">
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[50px] px-5 py-3 rounded-2xl bg-[#25D366] text-[#082412] text-sm font-bold flex items-center justify-center gap-2 shadow-[0_8px_22px_rgba(37,211,102,0.3)] hover:bg-[#34E074] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp {SITE_CONFIG.whatsappNumber}</span>
              </a>

              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[46px] px-5 py-3 rounded-2xl border border-[#140507]/15 text-[#140507] text-sm font-medium flex items-center justify-center gap-2 hover:border-[#50040F] hover:text-[#50040F] transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#6B0F1A]" />
                <span>Seguir {SITE_CONFIG.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
