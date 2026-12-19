import React from 'react';
import { Instagram, MapPin, MessageCircle, Clock } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { BibiEmblem } from './Navbar';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#50040F] text-[#FBF7F0] pt-14 pb-24 lg:pb-12 px-4 sm:px-6 lg:px-8 border-t border-[#E8B04B]/20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#FBF7F0]/12">
          {/* Coluna 1: Marca */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <BibiEmblem className="w-7 h-7" />
              <span className="font-serif text-2xl font-semibold tracking-[0.14em] uppercase">
                {SITE_CONFIG.brandName}
              </span>
            </div>
            <p className="text-sm text-[#FBF7F0]/75 max-w-sm leading-relaxed">
              Pizza napolitana de longa fermentação com farinha 00 e molho pelati italiano em Florianópolis. Rodízio e à la carte.
            </p>
            <p className="font-script text-3xl text-[#FFE09A] leading-tight">
              Dove ogni fetta racconta una storia.
            </p>
            <p className="text-xs text-[#FBF7F0]/75">
              WhatsApp oficial: <strong className="text-[#FFE09A]">{SITE_CONFIG.whatsappNumber}</strong>
            </p>
          </div>

          {/* Coluna 2: Endereço e Horários */}
          <div className="md:col-span-4 space-y-3 text-sm text-[#FBF7F0]/80">
            <h3 className="font-serif text-xl font-semibold text-[#FBF7F0]">
              Onde estamos
            </h3>
            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#E8B04B] shrink-0 mt-0.5" />
              <span>{SITE_CONFIG.address.full}</span>
            </p>
            <p className="flex items-start gap-2">
              <Clock className="w-4 h-4 text-[#E8B04B] shrink-0 mt-0.5" />
              <span>{SITE_CONFIG.hours}</span>
            </p>
          </div>

          {/* Coluna 3: Navegação e Redes */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-serif text-xl font-semibold text-[#FBF7F0]">
              Navegação & Redes
            </h3>
            <div className="grid grid-cols-2 gap-2 text-sm text-[#FBF7F0]/75">
              <a href="#inicio" className="hover:text-[#E8B04B] transition-colors">Início</a>
              <a href="#cardapio" className="hover:text-[#E8B04B] transition-colors">Cardápio</a>
              <a href="#rodizio" className="hover:text-[#E8B04B] transition-colors">Rodízio</a>
              <a href="#reservas" className="hover:text-[#E8B04B] transition-colors">Reservas</a>
              <a href="#delivery" className="hover:text-[#E8B04B] transition-colors">Delivery</a>
              <a href="#contato" className="hover:text-[#E8B04B] transition-colors">Contato</a>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram @bibipizzafloripa"
                className="w-10 h-10 rounded-full bg-[#140507]/50 border border-[#FBF7F0]/15 flex items-center justify-center text-[#FBF7F0] hover:border-[#E8B04B] hover:text-[#E8B04B] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp BIBI PIZZA"
                className="w-10 h-10 rounded-full bg-[#140507]/50 border border-[#FBF7F0]/15 flex items-center justify-center text-[#FBF7F0] hover:border-[#E8B04B] hover:text-[#E8B04B] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <span className="text-xs text-[#FBF7F0]/65">{SITE_CONFIG.instagramHandle}</span>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#FBF7F0]/55">
          <p>© {new Date().getFullYear()} BIBI – PIZZA · Todos os direitos reservados.</p>
          <p>Santa Mônica · Florianópolis, SC</p>
        </div>
      </div>
    </footer>
  );
};
