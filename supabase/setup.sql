-- ================================================================
-- TechStore — Supabase Setup SQL
-- Run this in the Supabase SQL Editor
-- ================================================================

-- ── Categories ────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS categories (
  id   UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL
);

-- ── Products ──────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS products (
  id          UUID    PRIMARY KEY DEFAULT gen_random_uuid(),
  title       TEXT    NOT NULL,
  description TEXT,
  price       NUMERIC NOT NULL CHECK (price >= 0),
  image_url   TEXT,
  category_id UUID    REFERENCES categories(id) ON DELETE SET NULL
);

-- ── Orders ────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS orders (
  id         UUID    PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    UUID    NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  total      NUMERIC NOT NULL,
  status     TEXT    NOT NULL DEFAULT 'pending'
               CHECK (status IN ('pending','processing','shipped','delivered','cancelled')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ── Order Items ───────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS order_items (
  id         UUID    PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id   UUID    NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID    NOT NULL REFERENCES products(id) ON DELETE RESTRICT,
  quantity   INTEGER NOT NULL CHECK (quantity > 0)
);

-- ================================================================
-- Row Level Security
-- ================================================================

ALTER TABLE categories  ENABLE ROW LEVEL SECURITY;
ALTER TABLE products    ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders      ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

-- Categories & Products: public read
CREATE POLICY "Public read categories"  ON categories  FOR SELECT USING (true);
CREATE POLICY "Public read products"    ON products    FOR SELECT USING (true);

-- Orders: users can only see their own
CREATE POLICY "Users read own orders"   ON orders FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users create orders"     ON orders FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Order Items: users can see their own order items
CREATE POLICY "Users read own order items"
  ON order_items FOR SELECT
  USING (EXISTS (
    SELECT 1 FROM orders WHERE orders.id = order_items.order_id AND orders.user_id = auth.uid()
  ));

CREATE POLICY "Users insert order items"
  ON order_items FOR INSERT
  WITH CHECK (EXISTS (
    SELECT 1 FROM orders WHERE orders.id = order_items.order_id AND orders.user_id = auth.uid()
  ));

-- ================================================================
-- Seed Data (optional demo data)
-- ================================================================

INSERT INTO categories (id, name) VALUES
  ('11111111-1111-1111-1111-111111111111', 'Laptops'),
  ('22222222-2222-2222-2222-222222222222', 'Desktop PCs'),
  ('33333333-3333-3333-3333-333333333333', 'Peripherals'),
  ('44444444-4444-4444-4444-444444444444', 'PC Parts')
ON CONFLICT DO NOTHING;

INSERT INTO products (title, description, price, image_url, category_id) VALUES
  (
    'MSI Creator 17 Laptop',
    'MSI Creator 17 A10SFS-240AU — Intel 10th Gen i7, RTX 2070 SUPER, 16GB RAM, 1TB SSD NVMe, Windows 10 PRO. Perfect for creators and gamers alike.',
    2499.00,
    'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=80',
    '11111111-1111-1111-1111-111111111111'
  ),
  (
    'ASUS ROG Strix G15 Gaming Laptop',
    'AMD Ryzen 9 5900HX, NVIDIA GeForce RTX 3070, 16GB DDR4, 512GB NVMe SSD. Dominate every game with ROG technology.',
    1999.00,
    'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=600&q=80',
    '11111111-1111-1111-1111-111111111111'
  ),
  (
    'Custom Gaming PC — Alpha V6',
    'Intel Core i9-12900K, RTX 3090, 32GB DDR5 RAM, 2TB NVMe SSD. Pre-built and ready to dominate with full RGB.',
    3999.00,
    'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&q=80',
    '22222222-2222-2222-2222-222222222222'
  ),
  (
    'Custom Gaming PC — Bravo V6',
    'AMD Ryzen 9 5950X, RX 6900 XT, 32GB DDR4 RAM, 1TB NVMe SSD. AMD powerhouse in a sleek mid-tower.',
    3499.00,
    'https://images.unsplash.com/photo-1616588589676-62b3bd4ff6d2?w=600&q=80',
    '22222222-2222-2222-2222-222222222222'
  ),
  (
    'Logitech G Pro X Superlight Mouse',
    'Ultra-lightweight wireless gaming mouse, HERO 25K sensor, 70-hour battery life. The choice of esports champions.',
    189.00,
    'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&q=80',
    '33333333-3333-3333-3333-333333333333'
  ),
  (
    'Samsung 980 Pro NVMe SSD 1TB',
    'PCIe 4.0 NVMe SSD with sequential reads up to 7,000 MB/s. Perfect for system drives and game storage.',
    179.00,
    'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=600&q=80',
    '44444444-4444-4444-4444-444444444444'
  ),
  (
    'Corsair Vengeance 32GB DDR4 3200MHz',
    'High performance DDR4 RAM with XMP 2.0 support. 2×16GB kit for reliable multi-tasking and gaming.',
    129.00,
    'https://images.unsplash.com/photo-1591488320449-011701bb6704?w=600&q=80',
    '44444444-4444-4444-4444-444444444444'
  ),
  (
    'LG 27GP850-B 27" QHD Gaming Monitor',
    '27-inch QHD (2560×1440) Nano IPS display, 165Hz, 1ms GTG response time. Crystal-clear gaming visuals.',
    599.00,
    'https://images.unsplash.com/photo-1527443224154-c4a573d5f175?w=600&q=80',
    '33333333-3333-3333-3333-333333333333'
  )
ON CONFLICT DO NOTHING;
