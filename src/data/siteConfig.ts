// Configurações gerais e links da BIBI – PIZZA
// WhatsApp oficial atualizado para +55 48 88509537

export const SITE_CONFIG = {
  brandName: 'BIBI – PIZZA',
  shortBrand: 'BIBI',
  instagramHandle: '@bibipizzafloripa',
  instagramUrl: 'https://instagram.com/bibipizzafloripa',
  hours: 'Todos os dias, das 18h às 23h30',
  heroVideoUrl:
    '/assets/aistudio/_She_s_smooth__cheesy__and_made_to_be_loved..._Queijo_Bianca___your_new_obsession._______Video____Pizza_with_cheese_video__Cheese_for_pizza__Farmhous__3cc440ec.mp4',
  ovenBackdropImage: '/src/assets/images/wood_fired_oven_flames_1797609708088.jpg',
  cheesePullImage: '/src/assets/images/pizza_cheese_pull_macro_1797609704815.jpg',
  address: {
    street: 'Av. Me. Benvenuta, 968',
    neighborhood: 'Santa Mônica',
    cityState: 'Florianópolis, SC',
    zip: '88035-000',
    full: 'Av. Me. Benvenuta, 968, Santa Mônica, Florianópolis, SC, 88035-000',
  },
  whatsappNumber: '+55 48 88509537',
  whatsappDisplay: '(48) 8850-9537',
  whatsappUrl:
    'https://wa.me/554888509537?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20BIBI%20PIZZA%20e%20quero%20fazer%20um%20pedido%20ou%20reserva.',
  // TODO: Inserir o link real da plataforma de delivery (iFood, Goomer ou cardápio digital próprio)
  deliveryUrl: '#delivery',
  // TODO: Confirmar o link exato do pin no Google Maps
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Av.+Me.+Benvenuta,+968,+Santa+Monica,+Florianopolis,+SC,+88035-000',
};

export interface ExplodedLayerSpec {
  id: string;
  order: number;
  title: string;
  metricValue: number;
  metricPrefix?: string;
  metricSuffix: string;
  badgeText: string;
  description: string;
  iconName: 'timer' | 'flame' | 'droplets' | 'wheat' | 'leaf';
  imageSrc?: string;
  isBasilSvg?: boolean;
}

export const EXPLODED_LAYERS: ExplodedLayerSpec[] = [
  {
    id: 'massa',
    order: 1,
    title: 'Massa de longa fermentação',
    metricValue: 72,
    metricSuffix: 'h',
    badgeText: 'Fermentação lenta',
    description: 'Farinha 00 italiana hidratada e maturada lentamente para borda alta, leve e dourada.',
    iconName: 'timer',
    imageSrc: '/src/assets/images/exploded_crust_base_1797606793251.jpg',
  },
  {
    id: 'molho',
    order: 2,
    title: 'Molho de tomate pelati italiano',
    metricValue: 100,
    metricSuffix: '%',
    badgeText: 'Pelati italiano',
    description: 'Tomates pelati italianos triturados na hora com azeite extravirgem e toque de orégano.',
    iconName: 'droplets',
    imageSrc: '/src/assets/images/exploded_pelati_sauce_1797606793120.jpg',
  },
  {
    id: 'mozzarella',
    order: 3,
    title: 'Mozzarella derretida',
    metricValue: 480,
    metricSuffix: '°C',
    badgeText: 'Queijo puxando',
    description: 'Fios macios de mozzarella gratinando rapidamente no calor intenso do forno a lenha.',
    iconName: 'flame',
    imageSrc: '/src/assets/images/exploded_mozzarella_layer_1797606793595.jpg',
  },
  {
    id: 'ingredientes',
    order: 4,
    title: 'Ingredientes selecionados',
    metricValue: 0,
    metricPrefix: '0',
    metricSuffix: '',
    badgeText: 'Farinha 00 & Toppings',
    description: 'Pepperoni artesanal crocante, azeitonas pretas e tomates confit assados lentamente.',
    iconName: 'wheat',
    imageSrc: '/src/assets/images/exploded_toppings_spread_1797606793383.jpg',
  },
  {
    id: 'manjericao',
    order: 5,
    title: 'Folhas de manjericão fresco',
    metricValue: 100,
    metricSuffix: '%',
    badgeText: 'Colhido no dia',
    description: 'Folhas aromáticas finalizadas fora do forno para preservar cor e frescor no ar.',
    iconName: 'leaf',
    isBasilSvg: true,
  },
];

export const GALLERY_PIZZAS = [
  {
    id: 'gal-1',
    title: 'Puxada de Queijo 480°C',
    subtitle: 'Fior di latte derretendo com vapor fresco e borda leopardada',
    image: '/src/assets/images/pizza_cheese_pull_macro_1797609704815.jpg',
  },
  {
    id: 'gal-2',
    title: 'Pepperoni & Hot Honey',
    subtitle: 'Fatias crocantes em concha com brilho dourado e orégano fresco',
    image: '/src/assets/images/pizza_pepperoni_hot_honey_1797609703426.jpg',
  },
  {
    id: 'gal-3',
    title: 'Burrata com Pesto & Confit',
    subtitle: 'Burrata cremosa inteira, tomates confit e pesto artesanal de manjericão',
    image: '/src/assets/images/gourmet_burrata_pizza_1797606794192.jpg',
  },
  {
    id: 'gal-4',
    title: 'Nutella com Morango',
    subtitle: 'Massa napolitana quentinha, Nutella cremosa e morangos frescos',
    image: '/src/assets/images/pizza_doce_nutella_morango_1797609705939.jpg',
  },
  {
    id: 'gal-5',
    title: 'Calzone Pistache Italiano',
    subtitle: 'Creme de pistache escorrendo em massa leve polvilhada com açúcar',
    image: '/src/assets/images/calzone_pistache_italiano_1797609706257.jpg',
  },
  {
    id: 'gal-6',
    title: 'Drinks Autorais BIBI',
    subtitle: 'Aperol Spritz e Bramble de Roma gelados para brindar à mesa',
    image: '/src/assets/images/drinks_italian_aperol_bramble_1797609705612.jpg',
  },
];
