/*
# Extend products table with catalog fields and seed demo data

1. Changes to `products`
- Add columns: old_price (numeric, nullable), rating (numeric, default 4.5),
  reviews (integer, default 0), popular (integer, default 0),
  fishing_types (text[], default '{}').
2. Data
- Seed 8 demo products with individual INSERTs if the table is empty.
3. Security
- No policy changes (already open to anon/authenticated).
*/

ALTER TABLE products
  ADD COLUMN IF NOT EXISTS old_price numeric,
  ADD COLUMN IF NOT EXISTS rating numeric NOT NULL DEFAULT 4.5,
  ADD COLUMN IF NOT EXISTS reviews integer NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS popular integer NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS fishing_types text[] NOT NULL DEFAULT '{}';

INSERT INTO products (title, category, category_label, price, old_price, image, description, in_stock, rating, reviews, popular, fishing_types)
SELECT 'Спиннинг Shimano Catana FX 2.40m', 'spinning', 'Спиннинги и удочки', 8990, 11200,
  'https://images.pexels.com/photos/2473502/pexels-photo-2473502.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'Надёжный спиннинг теста 10–30 г, быстрый строй, пробковая рукоять.',
  true, 4.8, 213, 98, ARRAY['river','lake']::text[]
WHERE NOT EXISTS (SELECT 1 FROM products LIMIT 1);

INSERT INTO products (title, category, category_label, price, old_price, image, description, in_stock, rating, reviews, popular, fishing_types)
SELECT 'Безынерционная катушка Daiwa Ninja LT 2500', 'reels', 'Катушки', 12450, 14900,
  'https://images.pexels.com/photos/28207751/pexels-photo-28207751.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'Лёгкая катушка с передним фрикционом, 6 подшипников.',
  true, 4.7, 184, 91, ARRAY['river','lake','sea']::text[]
WHERE NOT EXISTS (SELECT 1 FROM products LIMIT 1);

INSERT INTO products (title, category, category_label, price, image, description, in_stock, rating, reviews, popular, fishing_types)
SELECT 'Набор силиконовых приманок «Хищник» (15 шт)', 'lures', 'Приманки и воблеры', 1290,
  'https://images.pexels.com/photos/6478160/pexels-photo-6478160.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'Разнообразные силиконовые приманки для джига и микроджига.',
  true, 4.6, 96, 85, ARRAY['river','lake']::text[]
WHERE NOT EXISTS (SELECT 1 FROM products LIMIT 1);

INSERT INTO products (title, category, category_label, price, image, description, in_stock, rating, reviews, popular, fishing_types)
SELECT 'Наживка: Червь калифорнийский живой (упаковка)', 'bait', 'Живая наживка', 550,
  'https://images.pexels.com/photos/3696170/pexels-photo-3696170.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'Свежие калифорнийские черви в герметичной упаковке.',
  true, 4.9, 142, 78, ARRAY['river','lake','winter']::text[]
WHERE NOT EXISTS (SELECT 1 FROM products LIMIT 1);

INSERT INTO products (title, category, category_label, price, old_price, image, description, in_stock, rating, reviews, popular, fishing_types)
SELECT 'Портативный эхолот Deeper Smart Sonar PRO+', 'electronics', 'Эхолоты и электроника', 38900, 44900,
  'https://images.pexels.com/photos/11315278/pexels-photo-11315278.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'Беспроводной эхолот с GPS и картами глубин.',
  true, 4.9, 67, 95, ARRAY['river','lake','sea','winter']::text[]
WHERE NOT EXISTS (SELECT 1 FROM products LIMIT 1);

INSERT INTO products (title, category, category_label, price, old_price, image, description, in_stock, rating, reviews, popular, fishing_types)
SELECT 'Воблер Rapala X-Rap 100mm', 'lures', 'Приманки и воблеры', 1750, 2100,
  'https://images.pexels.com/photos/6478171/pexels-photo-6478171.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'Суспендер с реалистичной игрой. Отлично работает по щуке и судаку.',
  true, 4.7, 121, 82, ARRAY['river','lake','sea']::text[]
WHERE NOT EXISTS (SELECT 1 FROM products LIMIT 1);

INSERT INTO products (title, category, category_label, price, image, description, in_stock, rating, reviews, popular, fishing_types)
SELECT 'Плетеный шнур PowerPro 0.15mm 135m', 'spinning', 'Спиннинги и удочки', 2190,
  'https://images.pexels.com/photos/4302361/pexels-photo-4302361.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'Четырёхжильный плетёный шнур из волокна Spectra.',
  true, 4.5, 78, 71, ARRAY['river','lake','sea']::text[]
WHERE NOT EXISTS (SELECT 1 FROM products LIMIT 1);

INSERT INTO products (title, category, category_label, price, old_price, image, description, in_stock, rating, reviews, popular, fishing_types)
SELECT 'Водонепроницаемый костюм рыболова Triton', 'clothing', 'Одежда и экипировка', 9800, 12500,
  'https://images.pexels.com/photos/37769308/pexels-photo-37769308.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'Двухслойный мембранный костюм с проклеенными швами.',
  true, 4.6, 54, 69, ARRAY['river','lake','sea','winter']::text[]
WHERE NOT EXISTS (SELECT 1 FROM products LIMIT 1);
