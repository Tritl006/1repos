import { supabase } from '@/lib/supabase';
import type { CartItem } from './types';

export type OrderStatus = 'new' | 'in_progress' | 'completed' | 'cancelled';

export interface Order {
  id: string;
  customer_name: string;
  phone: string;
  address: string;
  items: { title: string; price: number; quantity: number }[];
  total: number;
  status: OrderStatus;
  created_at: string;
}

export const STATUS_LABELS: Record<OrderStatus, string> = {
  new: 'Новый',
  in_progress: 'В процессе',
  completed: 'Завершён',
  cancelled: 'Отменён',
};

export const STATUS_COLORS: Record<OrderStatus, string> = {
  new: 'bg-amber-100 text-amber-700 border-amber-200',
  in_progress: 'bg-blue-100 text-blue-700 border-blue-200',
  completed: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  cancelled: 'bg-red-100 text-red-700 border-red-200',
};

export async function insertOrder(
  name: string,
  phone: string,
  address: string,
  items: CartItem[],
  total: number,
): Promise<Order | null> {
  const orderItems = items.map((i) => ({
    title: i.product.title,
    price: i.product.price,
    quantity: i.quantity,
  }));

  const { data, error } = await supabase
    .from('orders')
    .insert({
      customer_name: name,
      phone,
      address,
      items: orderItems,
      total,
      status: 'new',
    })
    .select()
    .maybeSingle();

  if (error) {
    console.error('insertOrder error', error);
    return null;
  }
  return data as Order | null;
}

export async function fetchOrders(): Promise<Order[]> {
  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) {
    console.error('fetchOrders error', error);
    return [];
  }
  return (data ?? []) as Order[];
}

export async function updateOrderStatus(
  id: string,
  status: OrderStatus,
): Promise<boolean> {
  const { error } = await supabase.from('orders').update({ status }).eq('id', id);
  if (error) {
    console.error('updateOrderStatus error', error);
    return false;
  }
  return true;
}

export async function deleteOrder(id: string): Promise<boolean> {
  const { error } = await supabase.from('orders').delete().eq('id', id);
  if (error) {
    console.error('deleteOrder error', error);
    return false;
  }
  return true;
}

export async function deleteOrders(ids: string[]): Promise<boolean> {
  const { error } = await supabase.from('orders').delete().in('id', ids);
  if (error) {
    console.error('deleteOrders error', error);
    return false;
  }
  return true;
}
