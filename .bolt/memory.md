# Project memory

## Product intent & audience

- E-commerce storefront (products catalog + checkout with orders) built with Vite + React, Tailwind, lucide-react.
- Two user roles: anonymous customers (browse, place orders) and an authenticated admin (manage products, view/fulfill orders).
- Admin area at `/admin`; order flow surfaced via `CheckoutModal.tsx`.

## Brand personality & voice

- Not yet specified beyond `.bolt/prompt` (beautiful, production-worthy, non-cookie-cutter). Admin-facing UI in Russian.

## Visual design & UX direction

- Checkout is modal-based; order notifications go to Telegram (customer-facing flow unchanged by security work).
- Admin login uses email + password form (no public sign-up; accounts provisioned in Supabase dashboard).

## Decisions, constraints & rationale

- No secrets in client code or bundles: Telegram credentials live only in Supabase Edge Function secrets, read via `Deno.env.get()`.
- Telegram notifications handled by edge function `send-order-telegram` (deployed): validates `{ name, phone, address, items, total }`, HTML-escapes input, sends to all chat IDs with `parse_mode: 'HTML'`, proper CORS. Client calls it via `supabase.functions.invoke`; `sendOrderTelegram` keeps its signature so `CheckoutModal.tsx` works unchanged.
- Admin auth migrated from hardcoded password to Supabase Auth (`signInWithPassword`, session check on open, `signOut`). No public registration — admin user created manually in Supabase Authentication.
- RLS: `products` — SELECT for all, INSERT/UPDATE/DELETE for authenticated; `orders` — INSERT for all, SELECT/UPDATE/DELETE for authenticated. Excess anon table grants revoked (defense in depth beyond RLS).
- Order insert does not rely on reading back inserted rows (guests lack SELECT on orders).
- Verified: typecheck, production build, no secrets in source or compiled bundle.

## Open questions & assumptions

- Admin credentials must be created by the owner in Supabase (Authentication → Users); assumed a single admin for now.
- Edge function secrets assumed already deployed and managed outside the repo.
- Telegram as the only notification channel; email notifications not requested.