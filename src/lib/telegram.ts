import type { CartItem } from '@/data/types';

const TELEGRAM_BOT_TOKEN = '8843450188:AAGGn57oCOlAD-kEsTXFZvSldjzdcqUMAYM';

const TELEGRAM_CHAT_IDS: string[] = [
  '1115027790',
  '-1003714356553',
];

export async function sendOrderTelegram(
  name: string,
  phone: string,
  address: string,
  items: CartItem[],
  total: number,
): Promise<boolean> {
  const itemsText = items
    .map((i) => `${i.product.title} — ${i.quantity} шт. × ${i.product.price.toLocaleString('ru-RU')} ₽`)
    .join('\n');

  const text = `🎣 <b>Новый заказ!</b>\n\n👤 <b>Имя:</b> ${name}\n📞 <b>Телефон:</b> ${phone}\n📍 <b>Адрес:</b> ${address}\n\n🛒 <b>Состав заказа:</b>\n${itemsText}\n\n💰 <b>Итого:</b> ${total.toLocaleString('ru-RU')} ₽`;

  const results = await Promise.allSettled(
    TELEGRAM_CHAT_IDS.map(async (chatId) => {
      const res = await fetch(
        `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: chatId,
            text,
            parse_mode: 'HTML',
          }),
        },
      );
      if (!res.ok) throw new Error(`Telegram send failed for chat ${chatId}: ${res.status}`);
      const data = await res.json();
      if (!data?.ok) throw new Error(`Telegram API error for chat ${chatId}`);
      return true;
    }),
  );

  const succeeded = results.filter((r) => r.status === 'fulfilled').length;
  if (succeeded === 0) {
    console.error('sendOrderTelegram: all sends failed', results);
    return false;
  }
  if (succeeded < TELEGRAM_CHAT_IDS.length) {
    console.warn(`sendOrderTelegram: ${succeeded}/${TELEGRAM_CHAT_IDS.length} sends succeeded`);
  }
  return true;
}
