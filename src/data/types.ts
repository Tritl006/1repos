export type CategoryId =
  | 'spinning'
  | 'reels'
  | 'lures'
  | 'bait'
  | 'electronics'
  | 'clothing';

export type FishingType = 'river' | 'lake' | 'sea' | 'winter';

export type SortOption = 'popular' | 'price-asc' | 'discount';

export interface Category {
  id: CategoryId;
  name: string;
}

export interface Product {
  id: number;
  title: string;
  category: CategoryId;
  categoryLabel: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  popular: number;
  fishingTypes: FishingType[];
  description: string;
  inStock: boolean;
  _dbId?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
