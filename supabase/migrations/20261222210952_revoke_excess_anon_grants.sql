/*
# Revoke excess anon grants left from the open-CRUD era

1. Plain-English summary
- The previous migration restricted who can do what through row-level policies.
- The role-level grants, however, still let the anonymous (not signed-in) role
  attempt writes on `products` and reads/updates/deletes on `orders`.
- RLS blocks those attempts anyway, but the leftover grants are unnecessary
  surface area. This migration removes exactly those unneeded grants.

2. Modified tables
- `products`: anon loses INSERT / UPDATE / DELETE (keeps SELECT).
- `orders`: anon loses SELECT / UPDATE / DELETE (keeps INSERT).

3. Security
- Least privilege: grants now match the policies one-to-one.
- No policies, columns, or data are changed.
*/

REVOKE INSERT, UPDATE, DELETE ON products FROM anon;
REVOKE SELECT, UPDATE, DELETE ON orders FROM anon;
