const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers":
    "Content-Type, Authorization, X-Client-Info, Apikey",
};

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

interface OrderPayload {
  name?: unknown;
  phone?: unknown;
  address?: unknown;
  items?: unknown;
  total?: unknown;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const botToken = Deno.env.get("TELEGRAM_BOT_TOKEN");
    const chatIdsRaw = Deno.env.get("TELEGRAM_CHAT_IDS");

    if (!botToken || !chatIdsRaw) {
      return new Response(
        JSON.stringify({ error: "Telegram is not configured" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    let body: OrderPayload;
    try {
      body = await req.json();
    } catch {
      return new Response(
        JSON.stringify({ error: "Invalid JSON body" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const address = typeof body.address === "string" ? body.address.trim() : "";
    const total = typeof body.total === "number" ? body.total : Number(body.total);

    if (!name || !phone || !address) {
      return new Response(
        JSON.stringify({ error: "Missing required fields: name, phone, address" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    if (!Number.isFinite(total)) {
      return new Response(
        JSON.stringify({ error: "Invalid total" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    const rawItems = Array.isArray(body.items) ? body.items : [];
    const items = rawItems
      .map((i) => i as { title?: unknown; price?: unknown; quantity?: unknown })
      .filter(
        (i) =>
          typeof i.title === "string" &&
          Number.isFinite(Number(i.price)) &&
          Number.isFinite(Number(i.quantity)),
      )
      .map((i) => ({
        title: i.title as string,
        price: Number(i.price),
        quantity: Number(i.quantity),
      }));

    const itemsText = items
      .map(
        (i) =>
          `${escapeHtml(i.title)} — ${i.quantity} шт. × ${i.price.toLocaleString("ru-RU")} ₽`,
      )
      .join("\n");

    const text = `🎣 <b>Новый заказ!</b>\n\n👤 <b>Имя:</b> ${escapeHtml(name)}\n📞 <b>Телефон:</b> ${escapeHtml(phone)}\n📍 <b>Адрес:</b> ${escapeHtml(address)}\n\n🛒 <b>Состав заказа:</b>\n${escapeHtml(itemsText)}\n\n💰 <b>Итого:</b> ${total.toLocaleString("ru-RU")} ₽`;

    const chatIds = chatIdsRaw
      .split(",")
      .map((id) => id.trim())
      .filter(Boolean);

    if (chatIds.length === 0) {
      return new Response(
        JSON.stringify({ error: "No Telegram chat IDs configured" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    const results = await Promise.allSettled(
      chatIds.map(async (chatId) => {
        const res = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: chatId,
            text,
            parse_mode: "HTML",
          }),
        });
        if (!res.ok) {
          throw new Error(`Telegram send failed for chat ${chatId}: ${res.status}`);
        }
        const data = await res.json();
        if (!data?.ok) {
          throw new Error(`Telegram API error for chat ${chatId}`);
        }
        return true;
      }),
    );

    const succeeded = results.filter((r) => r.status === "fulfilled").length;
    if (succeeded === 0) {
      console.error("send-order-telegram: all sends failed", results);
      return new Response(
        JSON.stringify({ error: "Failed to send Telegram notifications" }),
        { status: 502, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }
    if (succeeded < chatIds.length) {
      console.warn(`send-order-telegram: ${succeeded}/${chatIds.length} sends succeeded`);
    }

    return new Response(JSON.stringify({ ok: true, sent: succeeded, total: chatIds.length }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : "Unexpected error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  }
});
