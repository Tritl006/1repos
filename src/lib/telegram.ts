import type { CartItem } from '@/data/types';

const TELEGRAM_BOT_TOKEN = '8843450188:AAGGn57oCOlAD-kEsTXFZvSldjzdcqUMAYM';
const TELEGRAM_CHAT_ID = '1115027790';

export async function sendOrderTelegram(
  name: string,
  phone: string,
  address: string,
  items: CartItem[],
  total: number,
): Promise<boolean> {
  const itemsText = items
    .map((i) => `${i.product.title} - ${i.quantity} шт.`)
    .join(', ');

  const text = `🎣 Новый заказ!\n👤 Имя: ${name}\n📞 Телефон: ${phone}\n📍 Адрес: ${address}\n🛒 Состав: ${itemsText}\n💰 Итого: ${total.toLocaleString('ru-RU')} ₽`;

  try {
    const res = await fetch(
      `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: TELEGRAM_CHAT_ID,
          text,
          parse_mode: 'HTML',
        }),
      },
    );
    if (!res.ok) return false;
    const data = await res.json();
    return Boolean(data?.ok);
  } catch {
    return false;
  }
}
