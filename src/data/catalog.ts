import type { Category, FishingType, Product, SortOption } from './types';

export const CATEGORIES: Category[] = [
  { id: 'spinning', name: 'Спиннинги и удочки' },
  { id: 'reels', name: 'Катушки' },
  { id: 'lures', name: 'Приманки и воблеры' },
  { id: 'bait', name: 'Живая наживка' },
  { id: 'electronics', name: 'Эхолоты и электроника' },
  { id: 'clothing', name: 'Одежда и экипировка' },
];

export const FISHING_TYPES: { id: FishingType; name: string }[] = [
  { id: 'river', name: 'Речная' },
  { id: 'lake', name: 'Озёрная' },
  { id: 'sea', name: 'Морская' },
  { id: 'winter', name: 'Зимняя' },
];

export const SORT_OPTIONS: { id: SortOption; name: string }[] = [
  { id: 'popular', name: 'Сначала популярные' },
  { id: 'price-asc', name: 'По возрастанию цены' },
  { id: 'discount', name: 'По скидкам' },
];

export const PRICE_MIN = 500;
export const PRICE_MAX = 50000;

export const PROMO_CODES: Record<string, number> = {
  КЛЕВ10: 0.1,
  FISHTECH20: 0.2,
  СЕЗОН15: 0.15,
};

export const PRODUCTS: Product[] = [
  {
    id: 1,
    title: 'Спиннинг Shimano Catana FX 2.40m',
    category: 'spinning',
    categoryLabel: 'Спиннинги и удочки',
    price: 8990,
    oldPrice: 11200,
    rating: 4.8,
    reviews: 213,
    image:
      'https://images.pexels.com/photos/2473502/pexels-photo-2473502.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    popular: 98,
    fishingTypes: ['river', 'lake'],
    description:
      'Надёжный спиннинг теста 10–30 г, быстрый строй, пробковая рукоять. Подходит для ловли хищника на течении и в стоячей воде.',
    inStock: true,
  },
  {
    id: 2,
    title: 'Безынерционная катушка Daiwa Ninja LT 2500',
    category: 'reels',
    categoryLabel: 'Катушки',
    price: 12450,
    oldPrice: 14900,
    rating: 4.7,
    reviews: 184,
    image:
      'https://images.pexels.com/photos/28207751/pexels-photo-28207751.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    popular: 91,
    fishingTypes: ['river', 'lake', 'sea'],
    description:
      'Лёгкая катушка с передним фрикционом, 6 подшипников, передаточное число 5.2:1. Плавный ход и мощный фрикцион для борьбы с крупной рыбой.',
    inStock: true,
  },
  {
    id: 3,
    title: 'Набор силиконовых приманок «Хищник» (15 шт)',
    category: 'lures',
    categoryLabel: 'Приманки и воблеры',
    price: 1290,
    rating: 4.6,
    reviews: 96,
    image:
      'https://images.pexels.com/photos/6478160/pexels-photo-6478160.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    popular: 85,
    fishingTypes: ['river', 'lake'],
    description:
      'Разнообразные силиконовые приманки для джига и микроджига. Яркие расцветки с флюоресцентным эффектом для мутной воды.',
    inStock: true,
  },
  {
    id: 4,
    title: 'Наживка: Червь калифорнийский живой (упаковка)',
    category: 'bait',
    categoryLabel: 'Живая наживка',
    price: 550,
    rating: 4.9,
    reviews: 142,
    image:
      'https://images.pexels.com/photos/3696170/pexels-photo-3696170.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    popular: 78,
    fishingTypes: ['river', 'lake', 'winter'],
    description:
      'Свежие калифорнийские черви в герметичной упаковке с питательной средой. Универсальная наживка для мирной и хищной рыбы.',
    inStock: true,
  },
  {
    id: 5,
    title: 'Портативный эхолот Deeper Smart Sonar PRO+',
    category: 'electronics',
    categoryLabel: 'Эхолоты и электроника',
    price: 38900,
    oldPrice: 44900,
    rating: 4.9,
    reviews: 67,
    image:
      'https://images.pexels.com/photos/11315278/pexels-photo-11315278.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    popular: 95,
    fishingTypes: ['river', 'lake', 'sea', 'winter'],
    description:
      'Беспроводной эхолот с GPS и картами глубин. Забрасывается со спиннинга, передаёт данные на смартфон по Wi-Fi. Глубина до 80 м.',
    inStock: true,
  },
  {
    id: 6,
    title: 'Воблер Rapala X-Rap 100mm',
    category: 'lures',
    categoryLabel: 'Приманки и воблеры',
    price: 1750,
    oldPrice: 2100,
    rating: 4.7,
    reviews: 121,
    image:
      'https://images.pexels.com/photos/6478171/pexels-photo-6478171.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    popular: 82,
    fishingTypes: ['river', 'lake', 'sea'],
    description:
      'Суспендер с реалистичной игрой. Голографическое покрытие и система дальнего заброса. Отлично работает по щуке и судаку.',
    inStock: true,
  },
  {
    id: 7,
    title: 'Плетеный шнур PowerPro 0.15mm 135m',
    category: 'spinning',
    categoryLabel: 'Спиннинги и удочки',
    price: 2190,
    rating: 4.5,
    reviews: 78,
    image:
      'https://images.pexels.com/photos/4302361/pexels-photo-4302361.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    popular: 71,
    fishingTypes: ['river', 'lake', 'sea'],
    description:
      'Четырёхжильный плетёный шнур из волокна Spectra. Высокая прочность на узле, нулевая растяжимость для чувствительной проводки.',
    inStock: true,
  },
  {
    id: 8,
    title: 'Водонепроницаемый костюм рыболова Triton',
    category: 'clothing',
    categoryLabel: 'Одежда и экипировка',
    price: 9800,
    oldPrice: 12500,
    rating: 4.6,
    reviews: 54,
    image:
      'https://images.pexels.com/photos/37769308/pexels-photo-37769308.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    popular: 69,
    fishingTypes: ['river', 'lake', 'sea', 'winter'],
    description:
      'Двухслойный мембранный костюм с проклеенными швами. Защита от дождя и ветра, дышащие материалы, усиленные колени и локти.',
    inStock: true,
  },
];

export const HERO_IMAGE =
  'https://images.pexels.com/photos/26738294/pexels-photo-26738294.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600';

export const AI_FISH = [
  { id: 'pike', name: 'Щука' },
  { id: 'perch', name: 'Окунь' },
  { id: 'carp', name: 'Карп' },
  { id: 'zander', name: 'Судак' },
];

export const AI_SEASON = [
  { id: 'summer', name: 'Лето' },
  { id: 'autumn', name: 'Осень' },
  { id: 'spring', name: 'Весна' },
  { id: 'winter', name: 'Зима' },
];

export const AI_WATER = [
  { id: 'river', name: 'Река с течением' },
  { id: 'still', name: 'Стоячая вода/Озеро' },
];
