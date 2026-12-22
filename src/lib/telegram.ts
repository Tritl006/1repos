import { supabase } from '@/lib/supabase';
import type { CartItem } from '@/data/types';

export async function sendOrderTelegram(
  name: string,
  phone: string,
  address: string,
  items: CartItem[],
  total: number,
): Promise<boolean> {
  const payload = {
    name,
    phone,
    address,
    items: items.map((i) => ({
      title: i.product.title,
      price: i.product.price,
      quantity: i.quantity,
    })),
    total,
  };

  const { data, error } = await supabase.functions.invoke('send-order-telegram', {
    body: payload,
  });

  if (error) {
    console.error('sendOrderTelegram error', error);
    return false;
  }
  if (!data || typeof data !== 'object' || !(data as { ok?: unknown }).ok) {
    console.error('sendOrderTelegram: unexpected response', data);
    return false;
  }
  return true;
}
