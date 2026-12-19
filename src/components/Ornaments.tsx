import React from 'react';

/** Ornamento dourado com ramo de oliveira / louro para títulos e marca */
export const OliveFlourish: React.FC<{ className?: string }> = ({ className = 'w-20 h-6' }) => (
  <svg
    viewBox="0 0 120 28"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M8 14C28 14 40 14 54 14"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
    <path
      d="M66 14C80 14 92 14 112 14"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
    {/* Folhas esquerda */}
    <path d="M28 14C24 8 18 7 15 10C18 14 23 15 28 14Z" fill="currentColor" fillOpacity="0.85" />
    <path d="M38 14C34 20 28 21 25 18C28 14 33 13 38 14Z" fill="currentColor" fillOpacity="0.7" />
    <path d="M46 14C43 9 38 8 36 11C38 14 42 15 46 14Z" fill="currentColor" fillOpacity="0.85" />
    {/* Losango central */}
    <path d="M60 7L65 14L60 21L55 14L60 7Z" fill="currentColor" />
    {/* Folhas direita */}
    <path d="M92 14C96 8 102 7 105 10C102 14 97 15 92 14Z" fill="currentColor" fillOpacity="0.85" />
    <path d="M82 14C86 20 92 21 95 18C92 14 87 13 82 14Z" fill="currentColor" fillOpacity="0.7" />
    <path d="M74 14C77 9 82 8 84 11C82 14 78 15 74 14Z" fill="currentColor" fillOpacity="0.85" />
  </svg>
);

/** Selo circular giratório artesanal */
export const ArtisanStampSeal: React.FC<{ className?: string }> = ({
  className = 'w-24 h-24',
}) => (
  <div className={`relative ${className} select-none pointer-events-none`} aria-hidden="true">
    <svg viewBox="0 0 120 120" className="w-full h-full animate-spin-slow">
      <defs>
        <path
          id="bibiSealCircle"
          d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
        />
      </defs>
      <circle cx="60" cy="60" r="56" fill="#140507" fillOpacity="0.7" stroke="#E8B04B" strokeWidth="1.2" strokeOpacity="0.6" />
      <circle cx="60" cy="60" r="35" fill="none" stroke="#E8B04B" strokeWidth="0.9" strokeOpacity="0.4" strokeDasharray="3 3" />
      <text fill="#F5C76B" fontSize="9.2" fontWeight="600" letterSpacing="2.4">
        <textPath href="#bibiSealCircle">
          • FORNO 480°C • FARINHA 00 • 72H
        </textPath>
      </text>
    </svg>
    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
      <span className="font-script text-xl text-[#E8B04B] leading-none">Bibi</span>
      <span className="text-[8px] uppercase tracking-[0.2em] text-[#FBF7F0]/80 mt-0.5">
        Napoli
      </span>
    </div>
  </div>
);

/** Divisória curva orgânica elegante entre seções */
export const WaveDivider: React.FC<{ topColor: string; bottomColor: string; flip?: boolean }> = ({
  topColor,
  bottomColor,
  flip = false,
}) => (
  <div
    aria-hidden="true"
    style={{ backgroundColor: topColor }}
    className="w-full overflow-hidden leading-none -mb-px"
  >
    <svg
      viewBox="0 0 1440 72"
      preserveAspectRatio="none"
      className={`w-full h-10 sm:h-14 md:h-16 block ${flip ? 'scale-x-[-1]' : ''}`}
    >
      <path
        d="M0,26 C240,70 480,0 720,28 C960,56 1200,4 1440,34 L1440,72 L0,72 Z"
        fill={bottomColor}
      />
      <path
        d="M0,26 C240,70 480,0 720,28 C960,56 1200,4 1440,34"
        fill="none"
        stroke="#E8B04B"
        strokeOpacity="0.4"
        strokeWidth="1.4"
      />
    </svg>
  </div>
);

/** Faixa animada (marquee) com diferenciais artesanais */
export const ArtisanMarquee: React.FC = () => {
  const items = [
    'Farinha 00 Italiana',
    'Longa Fermentação 72h',
    'Forno a Lenha 480°C',
    'Tomate Pelati San Marzano',
    'Rodízio R$ 99,90',
    'Burrata & Pesto Artesanal',
    'Aberto Todos os Dias · 18h às 23h30',
  ];

  const repeated = [...items, ...items];

  return (
    <div
      aria-label="Diferenciais da BIBI – PIZZA"
      className="relative overflow-hidden bg-gradient-to-r from-[#50040F] via-[#6B0F1A] to-[#50040F] border-y border-[#E8B04B]/35 py-3.5"
    >
      <div className="marquee-track flex items-center gap-8 text-[#FBF7F0]">
        {repeated.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
            <span className="font-serif italic text-base sm:text-lg tracking-wide text-[#FFE09A]">
              {label}
            </span>
            <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 text-[#E8B04B] shrink-0" aria-hidden="true">
              <path d="M8 1L10 6L15 8L10 10L8 15L6 10L1 8L6 6L8 1Z" fill="currentColor" />
            </svg>
          </div>
        ))}
      </div>
    </div>
  );
};
