import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';

export interface FlyingParticle {
  id: number;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  image?: string;
  label: string;
}

interface FlyToCartOverlayProps {
  particles: FlyingParticle[];
  onComplete: (id: number) => void;
}

export const FlyToCartOverlay: React.FC<FlyToCartOverlayProps> = ({
  particles,
  onComplete,
}) => {
  return (
    <div className="pointer-events-none fixed inset-0 z-[80] overflow-hidden" aria-hidden="true">
      <AnimatePresence>
        {particles.map((p) => {
          const midX = (p.startX + p.endX) / 2;
          const midY = Math.min(p.startY, p.endY) - 110;

          return (
            <motion.div
              key={p.id}
              initial={{
                x: p.startX - 24,
                y: p.startY - 24,
                scale: 1,
                opacity: 1,
                rotate: 0,
              }}
              animate={{
                x: [p.startX - 24, midX - 24, p.endX - 18],
                y: [p.startY - 24, midY - 24, p.endY - 18],
                scale: [1.15, 0.9, 0.35],
                opacity: [1, 1, 0.85],
                rotate: [0, 140, 280],
              }}
              exit={{ opacity: 0, scale: 0.1 }}
              transition={{
                duration: 0.72,
                ease: [0.22, 1, 0.36, 1],
                times: [0, 0.45, 1],
              }}
              onAnimationComplete={() => onComplete(p.id)}
              className="fixed top-0 left-0 w-12 h-12 rounded-full border-2 border-[#E8B04B] bg-[#50040F] shadow-[0_0_24px_rgba(232,176,75,0.85)] overflow-hidden flex items-center justify-center"
            >
              {p.image ? (
                <img
                  src={p.image}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <ShoppingBag className="w-5 h-5 text-[#FFE09A]" />
              )}
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};
