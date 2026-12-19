import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Check,
  CupSoda,
  FileDown,
  Flame,
  Loader2,
  Plus,
  Search,
  Sparkles,
  Utensils,
  Wine,
  X,
} from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategoryId,
  MenuFilterTag,
  MenuItem,
  formatBRL,
} from '../data/menuData';
import { OliveFlourish } from './Ornaments';
import { downloadBibiPdf } from '../utils/generateBibiPdf';

export type PizzaSize = 'media' | 'grande';

export interface CartAddPayload {
  item: MenuItem;
  sizeLabel?: string;
  unitPrice: number;
  sourceRect?: DOMRect;
}

interface MenuProps {
  onAddToCart: (payload: CartAddPayload) => void;
}

const FILTER_OPTIONS: { id: 'all' | MenuFilterTag; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'salgadas', label: 'Salgadas' },
  { id: 'doces', label: 'Doces' },
  { id: 'com_carne', label: 'Com carne' },
  { id: 'vegetariana', label: 'Vegetarianas' },
];

const CulinaryVisualSlot: React.FC<{ item: MenuItem }> = ({ item }) => {
  if (item.image) {
    return (
      <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-[#140507]">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#140507]/65 via-transparent to-transparent" />
      </div>
    );
  }

  const toneConfig = {
    wine: {
      bg: 'from-[#3A050D] via-[#50040F] to-[#1D0408]',
      icon: Wine,
      caption: item.subGroup || 'Carta de Vinhos',
    },
    drink: {
      bg: 'from-[#2A0912] via-[#6B0F1A] to-[#180508]',
      icon: CupSoda,
      caption: item.subGroup || 'Coquetelaria & Bar',
    },
    calzone: {
      bg: 'from-[#420C14] via-[#5C121C] to-[#21070A]',
      icon: Sparkles,
      caption: 'Forno & Dolci',
    },
    pasta: {
      bg: 'from-[#4A0B14] via-[#6B0F1A] to-[#24060A]',
      icon: Utensils,
      caption: 'Cozinha Artesanal',
    },
    salad: {
      bg: 'from-[#2C3A1E] via-[#3E4F2B] to-[#1C2414]',
      icon: Sparkles,
      caption: 'Frescor & Folhas',
    },
    burrata: {
      bg: 'from-[#50040F] via-[#6B0F1A] to-[#1F0609]',
      icon: Flame,
      caption: 'Especial da Casa',
    },
    pizza: {
      bg: 'from-[#50040F] via-[#6B0F1A] to-[#140507]',
      icon: Flame,
      caption: 'Napoletana 72h',
    },
  };

  const cfg = toneConfig[item.visualTone || 'pizza'];
  const Icon = cfg.icon;

  return (
    <div
      className={`relative h-36 w-full overflow-hidden bg-gradient-to-br ${cfg.bg} flex flex-col items-center justify-center p-4 text-center`}
    >
      <div className="w-11 h-11 rounded-full border border-[#E8B04B]/45 bg-[#140507]/35 flex items-center justify-center text-[#FFE09A] mb-2 transition-transform duration-300 group-hover:scale-110">
        <Icon className="w-5 h-5" />
      </div>
      <span className="font-script text-xl text-[#FFE09A]/95 leading-none">
        {cfg.caption}
      </span>
    </div>
  );
};

const MenuItemCard: React.FC<{
  item: MenuItem;
  onAdd: (payload: CartAddPayload) => void;
}> = ({ item, onAdd }) => {
  const hasSizes = typeof item.priceMedia === 'number' && typeof item.priceGrande === 'number';
  const [size, setSize] = useState<PizzaSize>('grande');
  const [justAdded, setJustAdded] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const currentPrice = hasSizes
    ? size === 'media'
      ? item.priceMedia!
      : item.priceGrande!
    : item.price ?? 0;

  const handleAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    onAdd({
      item,
      sizeLabel: hasSizes ? (size === 'media' ? 'Média (4 fatias)' : 'Grande (8 fatias)') : undefined,
      unitPrice: currentPrice,
      sourceRect: rect,
    });
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 950);
  };

  return (
    <motion.article
      layout={!prefersReducedMotion}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      transition={{ duration: 0.25 }}
      className="group rounded-3xl bg-white border border-[#140507]/8 overflow-hidden shadow-[0_10px_28px_rgba(20,5,7,0.06)] hover:shadow-[0_18px_42px_rgba(80,4,15,0.14)] transition-shadow flex flex-col"
    >
      <CulinaryVisualSlot item={item} />

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.14em] text-[#6B0F1A]/85 font-semibold mb-1">
            <span>{item.subGroup || MENU_CATEGORIES.find((c) => c.id === item.category)?.label}</span>
            <span>
              {item.tags.includes('vegetariana') && !item.tags.includes('com_carne')
                ? item.tags.includes('doces')
                  ? 'Doce'
                  : 'Vegetariana'
                : 'Com carne'}
            </span>
          </div>

          <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#140507] leading-snug">
            {item.name}
          </h3>

          {item.description && (
            <p className="text-xs sm:text-sm text-[#140507]/72 leading-relaxed mt-1.5">
              {item.description}
            </p>
          )}
        </div>

        <div className="pt-3 border-t border-[#140507]/8 space-y-3">
          {hasSizes && (
            <div
              role="group"
              aria-label={`Tamanho para ${item.name}`}
              className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#F4ECE0]"
            >
              <button
                type="button"
                onClick={() => setSize('media')}
                className={`min-h-[38px] px-2 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  size === 'media'
                    ? 'bg-[#50040F] text-[#FFE09A] shadow-sm'
                    : 'text-[#140507]/75 hover:text-[#140507]'
                }`}
              >
                Média · 4 fatias
              </button>
              <button
                type="button"
                onClick={() => setSize('grande')}
                className={`min-h-[38px] px-2 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  size === 'grande'
                    ? 'bg-[#50040F] text-[#FFE09A] shadow-sm'
                    : 'text-[#140507]/75 hover:text-[#140507]'
                }`}
              >
                Grande · 8 fatias
              </button>
            </div>
          )}

          <div className="flex items-center justify-between gap-3">
            <div>
              <span className="block text-[11px] text-[#140507]/55">
                {hasSizes ? (size === 'media' ? 'Média (4 fatias)' : 'Grande (8 fatias)') : 'Valor'}
              </span>
              <span className="font-serif text-2xl font-bold text-[#50040F] tabular-nums">
                {formatBRL(currentPrice)}
              </span>
            </div>

            <motion.button
              type="button"
              onClick={handleAdd}
              whileTap={{ scale: 0.92 }}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
              aria-label={`Adicionar ${item.name} à sacola`}
              className={`min-h-[46px] px-5 rounded-full font-bold text-sm flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shadow-md ${
                justAdded
                  ? 'bg-[#25D366] text-[#082412]'
                  : 'btn-shimmer bg-gradient-to-r from-[#E8B04B] to-[#F5C76B] text-[#140507]'
              }`}
            >
              {justAdded ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              <span>{justAdded ? 'Enviado!' : 'Adicionar'}</span>
            </motion.button>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export const Menu: React.FC<MenuProps> = ({ onAddToCart }) => {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>('tradicionais');
  const [activeFilter, setActiveFilter] = useState<'all' | MenuFilterTag>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [downloadingPdf, setDownloadingPdf] = useState(false);

  const handleMenuPdf = async () => {
    try {
      setDownloadingPdf(true);
      await downloadBibiPdf();
    } finally {
      setDownloadingPdf(false);
    }
  };

  const activeTabInfo = MENU_CATEGORIES.find((c) => c.id === activeCategory);

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return MENU_ITEMS.filter((item) => {
      const matchesCategory = query.length > 0 ? true : item.category === activeCategory;
      const matchesFilter = activeFilter === 'all' ? true : item.tags.includes(activeFilter);
      const matchesQuery =
        query.length === 0
          ? true
          : item.name.toLowerCase().includes(query) ||
            (item.description?.toLowerCase().includes(query) ?? false) ||
            (item.subGroup?.toLowerCase().includes(query) ?? false);

      return matchesCategory && matchesFilter && matchesQuery;
    });
  }, [activeCategory, activeFilter, searchQuery]);

  const groupedItems = useMemo(() => {
    const groups: { title: string | null; items: MenuItem[] }[] = [];
    const map = new Map<string, MenuItem[]>();

    for (const item of filteredItems) {
      const key = item.subGroup || '__default__';
      const existing = map.get(key);
      if (existing) {
        existing.push(item);
      } else {
        const list = [item];
        map.set(key, list);
        groups.push({
          title: key === '__default__' ? null : key,
          items: list,
        });
      }
    }
    return groups;
  }, [filteredItems]);

  return (
    <section
      id="cardapio"
      className="bg-[#FBF7F0] text-[#140507] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-[#140507]/8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-[#6B0F1A] mb-1">
              <OliveFlourish className="w-14 h-5 text-[#CC9432]" />
            </div>
            <p className="font-script text-3xl text-[#6B0F1A] leading-none">
              Buon appetito
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#140507]">
              Nosso Cardápio
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full md:w-auto">
            <button
              type="button"
              onClick={handleMenuPdf}
              disabled={downloadingPdf}
              className="min-h-[46px] px-5 py-2.5 rounded-full bg-[#50040F] text-[#FFE09A] text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 hover:bg-[#6B0F1A] active:scale-[0.97] transition-all cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-70 shadow-sm"
            >
              {downloadingPdf ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <FileDown className="w-4 h-4" />
              )}
              <span>{downloadingPdf ? 'Gerando PDF...' : 'Baixar PDF'}</span>
            </button>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-[#140507]/45 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar pizza, ingrediente ou vinho..."
                aria-label="Buscar no cardápio"
                className="w-full min-h-[46px] pl-11 pr-10 py-2.5 rounded-full bg-white border border-[#140507]/14 text-sm text-[#140507] placeholder:text-[#140507]/45 focus:outline-none focus:ring-2 focus:ring-[#50040F] shadow-sm"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Limpar busca"
                  className="w-8 h-8 flex items-center justify-center rounded-full text-[#140507]/50 hover:text-[#140507] absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Abas roláveis */}
        <div
          role="tablist"
          aria-label="Categorias do cardápio"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 -mx-1 px-1"
        >
          {MENU_CATEGORIES.map((cat) => {
            const isSelected = activeCategory === cat.id && !searchQuery.trim();
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveCategory(cat.id);
                  setSearchQuery('');
                }}
                className={`min-h-[44px] px-5 py-2 rounded-full text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-[#50040F] text-[#FFE09A] shadow-lg shadow-[#50040F]/25'
                    : 'bg-white text-[#140507]/75 border border-[#140507]/10 hover:border-[#50040F]/50 hover:text-[#50040F]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 mt-4 mb-8">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
            {FILTER_OPTIONS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={`min-h-[38px] px-4 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#E8B04B] text-[#140507] shadow-sm'
                      : 'bg-[#F4ECE0] text-[#140507]/75 hover:text-[#140507]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <p className="text-xs sm:text-sm text-[#140507]/65">
            {searchQuery.trim()
              ? `Resultados para "${searchQuery}" (${filteredItems.length})`
              : activeTabInfo?.subtitle}
          </p>
        </div>

        {filteredItems.length === 0 ? (
          <div className="rounded-3xl bg-white border border-[#140507]/10 p-10 text-center">
            <p className="font-serif text-2xl font-bold text-[#140507] mb-2">
              Nenhum item encontrado
            </p>
            <p className="text-sm text-[#140507]/65 mb-5">
              Não encontramos opções com essa combinação de busca e filtro.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveFilter('all');
              }}
              className="min-h-[42px] px-6 py-2 rounded-full bg-[#50040F] text-[#FFE09A] text-sm font-semibold hover:bg-[#6B0F1A] transition-colors cursor-pointer"
            >
              Limpar filtros
            </button>
          </div>
        ) : (
          <div className="space-y-10">
            {groupedItems.map((group, idx) => (
              <div key={group.title || `group-${idx}`}>
                {group.title && (
                  <div className="flex items-center gap-3 mb-5">
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#50040F]">
                      {group.title}
                    </h3>
                    <span className="h-px flex-1 bg-[#140507]/12" />
                  </div>
                )}

                <AnimatePresence mode="popLayout">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {group.items.map((item) => (
                      <MenuItemCard key={item.id} item={item} onAdd={onAddToCart} />
                    ))}
                  </div>
                </AnimatePresence>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
