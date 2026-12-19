import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Flame,
  Home,
  UtensilsCrossed,
  CalendarDays,
  ShoppingBag,
  MapPin,
  Instagram,
  MessageCircle,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

interface NavbarProps {
  activeSection: string;
  cartCount: number;
  onOpenCart: () => void;
  bagButtonRef: React.RefObject<HTMLButtonElement | null>;
  bagBounceKey: number;
}

const NAV_ITEMS = [
  { id: 'inicio', label: 'Início', href: '#inicio' },
  { id: 'cardapio', label: 'Cardápio', href: '#cardapio' },
  { id: 'rodizio', label: 'Rodízio', href: '#rodizio' },
  { id: 'reservas', label: 'Reservas', href: '#reservas' },
  { id: 'delivery', label: 'Delivery', href: '#delivery' },
  { id: 'contato', label: 'Contato', href: '#contato' },
];

const MOBILE_NAV_ITEMS = [
  { id: 'inicio', label: 'Início', href: '#inicio', icon: Home },
  { id: 'cardapio', label: 'Cardápio', href: '#cardapio', icon: UtensilsCrossed },
  { id: 'rodizio', label: 'Rodízio', href: '#rodizio', icon: Flame },
  { id: 'reservas', label: 'Reservas', href: '#reservas', icon: CalendarDays },
  { id: 'contato', label: 'Contato', href: '#contato', icon: MapPin },
];

export const BibiEmblem: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M6 27C6 15.954 11.373 8 18 8C24.627 8 30 15.954 30 27"
      stroke="#E8B04B"
      strokeWidth="1.9"
      strokeLinecap="round"
    />
    <path
      d="M10 27C10 18.716 13.582 12.5 18 12.5C22.418 12.5 26 18.716 26 27"
      stroke="#E8B04B"
      strokeOpacity="0.5"
      strokeWidth="1.3"
    />
    <path d="M4 27H32" stroke="#E8B04B" strokeWidth="1.9" strokeLinecap="round" />
    <path
      d="M18 16C18 16 21.5 19.2 21.5 22C21.5 23.933 19.933 25.5 18 25.5C16.067 25.5 14.5 23.933 14.5 22C14.5 19.2 18 16 18 16Z"
      fill="#F5C76B"
    />
  </svg>
);

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  cartCount,
  onOpenCart,
  bagButtonRef,
  bagBounceKey,
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 bg-[#140507]/88 backdrop-blur-md border-b border-[#E8B04B]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-[68px] flex items-center justify-between gap-4 md:gap-8">
          {/* Brand Title */}
          <a
            href="#inicio"
            className="flex items-center gap-2.5 text-[#FBF7F0] whitespace-nowrap shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8B04B] rounded-md px-1"
          >
            <BibiEmblem className="w-7 h-7 transition-transform duration-300 group-hover:scale-110" />
            <span className="font-serif text-lg md:text-2xl font-bold tracking-[0.08em] uppercase gold-text-gradient">
              {SITE_CONFIG.brandName}
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Navegação principal">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`relative py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[#FFE09A]'
                      : 'text-[#FBF7F0]/80 hover:text-[#FFE09A]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="navUnderline"
                      className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#E8B04B] rounded-full"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Social & Cart */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram @bibipizzafloripa"
              className="w-10 h-10 flex items-center justify-center rounded-full text-[#FBF7F0]/85 hover:text-[#E8B04B] hover:bg-[#FBF7F0]/8 transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WhatsApp ${SITE_CONFIG.whatsappNumber}`}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-[#25D366]/18 text-[#4CF085] border border-[#25D366]/40 hover:bg-[#25D366] hover:text-[#082412] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
            <motion.button
              ref={bagButtonRef}
              key={bagBounceKey}
              type="button"
              onClick={onOpenCart}
              aria-label={`Abrir sacola de pedidos (${cartCount} itens)`}
              initial={
                bagBounceKey > 0 && !prefersReducedMotion
                  ? { scale: 1.28, rotate: -6 }
                  : false
              }
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 420, damping: 14 }}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.05 }}
              whileTap={{ scale: 0.94 }}
              className={`min-h-[42px] px-4 py-2 rounded-full bg-gradient-to-r from-[#E8B04B] to-[#F5C76B] text-[#140507] text-xs sm:text-sm font-bold flex items-center gap-2 transition-shadow whitespace-nowrap shrink-0 cursor-pointer ${
                bagBounceKey > 0
                  ? 'shadow-[0_0_26px_rgba(245,199,107,0.85)]'
                  : 'shadow-[0_6px_18px_rgba(232,176,75,0.3)]'
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Sacola</span>
              <span className="tabular-nums font-extrabold">({cartCount})</span>
            </motion.button>
          </div>
        </div>
      </header>

      {/* Mobile Bottom App Navigation Bar */}
      <nav
        aria-label="Menu rápido mobile"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#140507]/96 backdrop-blur-md border-t border-[#E8B04B]/22"
      >
        <div className="grid grid-cols-5 items-center h-[60px] px-1">
          {MOBILE_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 transition-colors ${
                  isActive ? 'text-[#FFE09A]' : 'text-[#FBF7F0]/70 hover:text-[#FBF7F0]'
                }`}
              >
                <Icon className="w-5 h-5" strokeWidth={isActive ? 2.3 : 1.7} />
                <span className="text-[10px] font-medium tracking-tight whitespace-nowrap">
                  {item.label}
                </span>
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
};
