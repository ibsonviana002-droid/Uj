import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

export const FloatingWhatsApp: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.a
      href={SITE_CONFIG.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Falar no WhatsApp ${SITE_CONFIG.whatsappNumber}`}
      initial={prefersReducedMotion ? false : { scale: 0.85, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.35 }}
      whileHover={prefersReducedMotion ? undefined : { scale: 1.07 }}
      whileTap={{ scale: 0.94 }}
      className="whatsapp-pulse-ring fixed bottom-[76px] right-4 lg:bottom-6 lg:right-6 z-40 h-14 px-4 lg:px-5 rounded-full bg-[#25D366] text-[#082412] font-bold text-sm flex items-center gap-2.5 shadow-[0_12px_32px_rgba(37,211,102,0.48)] hover:bg-[#34E074] transition-colors"
    >
      <MessageCircle className="w-6 h-6 shrink-0 fill-[#082412]/10" strokeWidth={2.2} />
      <span className="hidden sm:inline whitespace-nowrap">WhatsApp</span>
    </motion.a>
  );
};
