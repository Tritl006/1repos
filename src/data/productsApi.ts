import { supabase } from '@/lib/supabase';
import type { CategoryId, FishingType, Product } from './types';

export interface ProductRow {
  id: string;
  title: string;
  category: string;
  category_label: string;
  price: number;
  old_price: number | null;
  image: string;
  description: string;
  in_stock: boolean;
  rating: number;
  reviews: number;
  popular: number;
  fishing_types: string[];
  created_at: string;
}

export function rowToProduct(r: ProductRow, index: number): Product {
  return {
    id: 1000 + index,
    title: r.title,
    category: r.category as CategoryId,
    categoryLabel: r.category_label,
    price: Number(r.price),
    oldPrice: r.old_price ? Number(r.old_price) : undefined,
    rating: Number(r.rating),
    reviews: r.reviews,
    image: r.image,
    popular: r.popular,
    fishingTypes: (r.fishing_types ?? []) as FishingType[],
    description: r.description,
    inStock: r.in_stock,
    _dbId: r.id,
  };
}

export async function fetchProducts(): Promise<Product[]> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: true });
  if (error) {
    console.error('fetchProducts error', error);
    return [];
  }
  return (data as ProductRow[]).map((r, i) => rowToProduct(r, i));
}

export async function fetchProductRows(): Promise<ProductRow[]> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: true });
  if (error) {
    console.error('fetchProductRows error', error);
    return [];
  }
  return (data ?? []) as ProductRow[];
}

export async function createProduct(input: {
  title: string;
  category: CategoryId;
  categoryLabel: string;
  price: number;
  oldPrice?: number;
  image: string;
  description: string;
}): Promise<ProductRow | null> {
  const { data, error } = await supabase
    .from('products')
    .insert({
      title: input.title,
      category: input.category,
      category_label: input.categoryLabel,
      price: input.price,
      old_price: input.oldPrice ?? null,
      image: input.image,
      description: input.description,
      in_stock: true,
      rating: 4.5,
      reviews: 0,
      popular: 50,
      fishing_types: [],
    })
    .select()
    .maybeSingle();
  if (error) {
    console.error('createProduct error', error);
    return null;
  }
  return data as ProductRow | null;
}

export async function updateProduct(
  id: string,
  input: {
    title: string;
    category: CategoryId;
    categoryLabel: string;
    price: number;
    oldPrice?: number;
    image: string;
    description: string;
  },
): Promise<boolean> {
  const { error } = await supabase
    .from('products')
    .update({
      title: input.title,
      category: input.category,
      category_label: input.categoryLabel,
      price: input.price,
      old_price: input.oldPrice ?? null,
      image: input.image,
      description: input.description,
    })
    .eq('id', id);
  if (error) {
    console.error('updateProduct error', error);
    return false;
  }
  return true;
}

export async function deleteProduct(id: string): Promise<boolean> {
  const { error } = await supabase.from('products').delete().eq('id', id);
  if (error) {
    console.error('deleteProduct error', error);
    return false;
  }
  return true;
}
