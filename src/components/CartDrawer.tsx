import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatBRL } from '../data/menuData';

export interface CartEntry {
  key: string;
  name: string;
  sizeLabel?: string;
  unitPrice: number;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartEntry[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onClear: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onClear,
}) => {
  const [simulatedSent, setSimulatedSent] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const subtotal = items.reduce((acc, entry) => acc + entry.unitPrice * entry.quantity, 0);

  const handleSimulateOrder = () => {
    setSimulatedSent(true);
    window.setTimeout(() => {
      setSimulatedSent(false);
    }, 3500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Sacola de pedidos">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#140507]/70 backdrop-blur-sm"
          />

          {/* Painel lateral / Drawer */}
          <motion.aside
            initial={prefersReducedMotion ? false : { x: '100%' }}
            animate={{ x: 0 }}
            exit={prefersReducedMotion ? undefined : { x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md bg-[#FBF7F0] text-[#140507] h-full flex flex-col shadow-2xl"
          >
            {/* Topo do Drawer */}
            <div className="px-6 py-5 border-b border-[#140507]/10 flex items-center justify-between gap-4 bg-white">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-[#50040F] text-[#E8B04B] flex items-center justify-center">
                  <ShoppingBag className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-[#140507] leading-none">
                    Sua Sacola
                  </h2>
                  <span className="text-xs text-[#140507]/60">Prévia visual de pedido</span>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar sacola"
                className="w-10 h-10 rounded-full hover:bg-[#140507]/5 flex items-center justify-center text-[#140507] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Itens */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-14 h-14 rounded-full bg-[#50040F]/10 text-[#50040F] flex items-center justify-center mb-3">
                    <ShoppingBag className="w-6 h-6" />
                  </div>
                  <p className="font-serif text-2xl font-semibold text-[#140507]">
                    Sacola vazia
                  </p>
                  <p className="text-sm text-[#140507]/65 mt-1 max-w-xs">
                    Explore nossas pizzas artesanais, entradas, drinks e vinhos no cardápio para montar uma simulação.
                  </p>
                </div>
              ) : (
                items.map((entry) => (
                  <div
                    key={entry.key}
                    className="rounded-2xl bg-white border border-[#140507]/8 p-4 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-serif text-lg font-semibold text-[#140507] truncate">
                        {entry.name}
                      </p>
                      {entry.sizeLabel && (
                        <p className="text-xs text-[#6B0F1A] font-medium">{entry.sizeLabel}</p>
                      )}
                      <p className="text-sm font-semibold text-[#50040F] tabular-nums mt-1">
                        {formatBRL(entry.unitPrice * entry.quantity)}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(entry.key, -1)}
                        aria-label={`Diminuir quantidade de ${entry.name}`}
                        className="w-9 h-9 rounded-xl bg-[#F4ECE0] text-[#140507] flex items-center justify-center hover:bg-[#E8DAC6] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-7 text-center text-sm font-semibold tabular-nums">
                        {entry.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(entry.key, 1)}
                        aria-label={`Aumentar quantidade de ${entry.name}`}
                        className="w-9 h-9 rounded-xl bg-[#50040F] text-[#FBF7F0] flex items-center justify-center hover:bg-[#6B0F1A] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Rodapé do Drawer */}
            {items.length > 0 && (
              <div className="p-6 bg-white border-t border-[#140507]/10 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#140507]/70">Subtotal estimado</span>
                  <span className="font-serif text-3xl font-bold text-[#50040F] tabular-nums">
                    {formatBRL(subtotal)}
                  </span>
                </div>

                {simulatedSent && (
                  <div className="rounded-2xl bg-[#2E5E2E]/10 text-[#2E5E2E] px-4 py-3 text-xs font-medium flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Prévia concluída! Este carrinho é apenas uma demonstração visual.</span>
                  </div>
                )}

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onClear}
                    aria-label="Esvaziar sacola"
                    className="min-h-[48px] px-4 rounded-2xl border border-[#140507]/15 text-[#140507]/75 hover:text-[#6B0F1A] hover:border-[#6B0F1A] flex items-center justify-center cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleSimulateOrder}
                    className="btn-shimmer flex-1 min-h-[48px] px-5 py-3 rounded-2xl bg-gradient-to-r from-[#E8B04B] to-[#F5C76B] text-[#140507] font-bold text-sm hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer shadow-md"
                  >
                    Enviar prévia do pedido
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
