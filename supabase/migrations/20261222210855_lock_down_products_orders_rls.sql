/*
# Lock down products and orders behind Supabase Auth

1. Plain-English summary
- The storefront is public: anyone can browse products and place an order.
- The admin panel now signs in with an email + password through Supabase Auth.
- These policies make the database enforce that: anonymous visitors may only
  read the catalog and create orders; every other operation (viewing orders,
  changing order status, deleting orders, creating/editing/deleting products)
  requires a signed-in authenticated user.

2. Modified tables
- `products`: SELECT stays open to everyone (anon + authenticated);
  INSERT / UPDATE / DELETE become authenticated-only.
- `orders`: INSERT stays open to everyone (anon + authenticated) so guests can
  check out; SELECT / UPDATE / DELETE become authenticated-only.

3. Security
- RLS is already enabled on both tables; only the policies change.
- Old open policies (permissive for anon + authenticated on all verbs) are
  dropped and replaced with the scoped set below, one policy per verb.
- Grants are re-asserted to match: anon keeps SELECT on products and INSERT on
  orders; authenticated keeps full CRUD on both.

4. Notes
- No columns, tables, or data are modified — policies and grants only.
- The migration is idempotent: policies are dropped before being recreated.
*/

-- ───────────────────────── products ─────────────────────────

DROP POLICY IF EXISTS "anon_select_products" ON products;
DROP POLICY IF EXISTS "anon_insert_products" ON products;
DROP POLICY IF EXISTS "anon_update_products" ON products;
DROP POLICY IF EXISTS "anon_delete_products" ON products;
DROP POLICY IF EXISTS "auth_select_products" ON products;
DROP POLICY IF EXISTS "auth_insert_products" ON products;
DROP POLICY IF EXISTS "auth_update_products" ON products;
DROP POLICY IF EXISTS "auth_delete_products" ON products;

CREATE POLICY "public_read_products"
ON products FOR SELECT
TO anon, authenticated
USING (true);

CREATE POLICY "authenticated_insert_products"
ON products FOR INSERT
TO authenticated
WITH CHECK (true);

CREATE POLICY "authenticated_update_products"
ON products FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);

CREATE POLICY "authenticated_delete_products"
ON products FOR DELETE
TO authenticated
USING (true);

GRANT SELECT ON products TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON products TO authenticated;

-- ───────────────────────── orders ─────────────────────────

DROP POLICY IF EXISTS "anon_select_orders" ON orders;
DROP POLICY IF EXISTS "anon_insert_orders" ON orders;
DROP POLICY IF EXISTS "anon_update_orders" ON orders;
DROP POLICY IF EXISTS "anon_delete_orders" ON orders;
DROP POLICY IF EXISTS "auth_select_orders" ON orders;
DROP POLICY IF EXISTS "auth_insert_orders" ON orders;
DROP POLICY IF EXISTS "auth_update_orders" ON orders;
DROP POLICY IF EXISTS "auth_delete_orders" ON orders;

CREATE POLICY "public_insert_orders"
ON orders FOR INSERT
TO anon, authenticated
WITH CHECK (true);

CREATE POLICY "authenticated_select_orders"
ON orders FOR SELECT
TO authenticated
USING (true);

CREATE POLICY "authenticated_update_orders"
ON orders FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);

CREATE POLICY "authenticated_delete_orders"
ON orders FOR DELETE
TO authenticated
USING (true);

GRANT SELECT, UPDATE, DELETE ON orders TO authenticated;
GRANT INSERT ON orders TO anon, authenticated;
