-- Create app role enum
CREATE TYPE public.app_role AS ENUM ('admin', 'moderator', 'user');

-- Create products table
CREATE TABLE public.products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    price NUMERIC(10,2) NOT NULL CHECK (price >= 0),
    images JSONB DEFAULT '[]'::jsonb,
    description TEXT,
    category_id UUID,
    in_stock BOOLEAN DEFAULT true,
    sold_units INTEGER DEFAULT 0 CHECK (sold_units >= 0),
    featured BOOLEAN DEFAULT false,
    trending BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create tags table
CREATE TABLE public.tags (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT UNIQUE NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create product_tags junction table
CREATE TABLE public.product_tags (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID REFERENCES public.products(id) ON DELETE CASCADE,
    tag_id UUID REFERENCES public.tags(id) ON DELETE CASCADE,
    UNIQUE(product_id, tag_id)
);

-- Create banners table
CREATE TABLE public.banners (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slot_number INTEGER NOT NULL CHECK (slot_number IN (1, 2, 3)),
    title TEXT,
    image_url TEXT,
    link_url TEXT,
    active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
    UNIQUE(slot_number)
);

-- Create settings table
CREATE TABLE public.settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    key TEXT UNIQUE NOT NULL,
    value JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create admin_users table
CREATE TABLE public.admin_users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email TEXT UNIQUE NOT NULL,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Add indexes for performance
CREATE INDEX idx_products_created_at_desc ON public.products(created_at DESC);
CREATE INDEX idx_product_tags_product_id ON public.product_tags(product_id);
CREATE INDEX idx_product_tags_tag_id ON public.product_tags(tag_id);
CREATE INDEX idx_products_in_stock ON public.products(in_stock);
CREATE INDEX idx_products_featured ON public.products(featured);
CREATE INDEX idx_products_trending ON public.products(trending);

-- Enable RLS on all tables
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.banners ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

-- Create security definer function to check admin status
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE SQL
SECURITY DEFINER
SET search_path = public
AS $$
    SELECT EXISTS (
        SELECT 1 FROM public.admin_users 
        WHERE email = auth.email() AND is_active = true
    );
$$;

-- Public read policies
CREATE POLICY "Public can read products" ON public.products FOR SELECT USING (true);
CREATE POLICY "Public can read tags" ON public.tags FOR SELECT USING (true);
CREATE POLICY "Public can read product_tags" ON public.product_tags FOR SELECT USING (true);
CREATE POLICY "Public can read banners" ON public.banners FOR SELECT USING (active = true);
CREATE POLICY "Public can read settings" ON public.settings FOR SELECT USING (true);

-- Admin write policies
CREATE POLICY "Admins can manage products" ON public.products FOR ALL USING (public.is_admin());
CREATE POLICY "Admins can manage tags" ON public.tags FOR ALL USING (public.is_admin());
CREATE POLICY "Admins can manage product_tags" ON public.product_tags FOR ALL USING (public.is_admin());
CREATE POLICY "Admins can manage banners" ON public.banners FOR ALL USING (public.is_admin());
CREATE POLICY "Admins can manage settings" ON public.settings FOR ALL USING (public.is_admin());
CREATE POLICY "Admins can read admin_users" ON public.admin_users FOR SELECT USING (public.is_admin());
CREATE POLICY "Admins can manage admin_users" ON public.admin_users FOR ALL USING (public.is_admin());

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create triggers for timestamp updates
CREATE TRIGGER update_products_updated_at BEFORE UPDATE ON public.products FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_banners_updated_at BEFORE UPDATE ON public.banners FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_settings_updated_at BEFORE UPDATE ON public.settings FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_admin_users_updated_at BEFORE UPDATE ON public.admin_users FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Seed category tags in exact order
INSERT INTO public.tags (name, slug, display_order) VALUES
('Cat Litter', 'cat-litter', 1),
('Cat Dry Food', 'cat-dry-food', 2),
('Cat Wet Food', 'cat-wet-food', 3),
('Cat Accessories', 'cat-accessories', 4),
('Cat Treats', 'cat-treats', 5),
('All Products', 'all-products', 6),
('Cat Care', 'cat-care', 7),
('Cat Toys', 'cat-toys', 8),
('On Sale', 'on-sale', 9),
('Featured', 'featured', 10),
('Trending', 'trending', 11),
('Shop by Category', 'shop-by-category', 12);

-- Seed some initial settings
INSERT INTO public.settings (key, value) VALUES
('social_links', '{"facebook": "", "instagram": "", "twitter": "", "youtube": ""}'),
('featured_section_title', '"Featured Products"'),
('site_settings', '{"store_name": "Catitude Bangladesh", "tagline": "Premium Cat Products"}');

-- Seed sample products with proper categories
INSERT INTO public.products (title, price, description, in_stock, sold_units, featured, trending, images) VALUES
('Premium Cat Litter - 10kg', 1250.00, 'High-quality clumping cat litter for odor control', true, 145, true, true, '["https://images.unsplash.com/photo-1545529468-42764ef8c85f?w=500"]'),
('Organic Dry Cat Food - 5kg', 2800.00, 'Nutritious dry food made with organic ingredients', true, 89, false, true, '["https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=500"]'),
('Gourmet Wet Cat Food - 400g', 350.00, 'Delicious wet food in various flavors', true, 234, true, false, '["https://images.unsplash.com/photo-1591768575558-0365d55b04d5?w=500"]'),
('Interactive Cat Toy', 850.00, 'Battery-operated interactive toy to keep cats engaged', true, 67, false, true, '["https://images.unsplash.com/photo-1545529468-42764ef8c85f?w=500"]'),
('Cat Treats - Salmon Flavor', 450.00, 'Healthy treats made with real salmon', true, 156, false, false, '["https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=500"]'),
('Cat Carrier Bag', 1850.00, 'Comfortable and secure carrier for travel', true, 34, true, false, '["https://images.unsplash.com/photo-1591768575558-0365d55b04d5?w=500"]'),
('Cat Shampoo & Conditioner', 650.00, 'Gentle cleansing products for cats', true, 78, false, true, '["https://images.unsplash.com/photo-1545529468-42764ef8c85f?w=500"]'),
('Feather Wand Toy', 275.00, 'Classic feather toy for active play', true, 198, false, false, '["https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=500"]'),
('On Sale: Cat Scratching Post', 1200.00, 'Tall scratching post with multiple levels', true, 45, false, false, '["https://images.unsplash.com/photo-1591768575558-0365d55b04d5?w=500"]'),
('Premium Cat Bed', 1650.00, 'Comfortable orthopedic bed for senior cats', true, 23, true, true, '["https://images.unsplash.com/photo-1545529468-42764ef8c85f?w=500"]'),
('Cat Water Fountain', 2250.00, 'Automatic water fountain with filtration', true, 56, false, true, '["https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=500"]'),
('Cat Collar with Bell', 185.00, 'Adjustable collar with safety release', true, 287, false, false, '["https://images.unsplash.com/photo-1591768575558-0365d55b04d5?w=500"]');

-- Link products to appropriate tags
WITH product_tag_mapping AS (
    SELECT p.id as product_id, t.id as tag_id
    FROM public.products p, public.tags t
    WHERE 
        (p.title ILIKE '%litter%' AND t.slug = 'cat-litter') OR
        (p.title ILIKE '%dry%food%' AND t.slug = 'cat-dry-food') OR
        (p.title ILIKE '%wet%food%' AND t.slug = 'cat-wet-food') OR
        (p.title ILIKE '%toy%' OR p.title ILIKE '%wand%' AND t.slug = 'cat-toys') OR
        (p.title ILIKE '%treat%' AND t.slug = 'cat-treats') OR
        (p.title ILIKE '%carrier%' OR p.title ILIKE '%collar%' OR p.title ILIKE '%bed%' OR p.title ILIKE '%fountain%' AND t.slug = 'cat-accessories') OR
        (p.title ILIKE '%shampoo%' AND t.slug = 'cat-care') OR
        (p.title ILIKE '%on sale%' AND t.slug = 'on-sale') OR
        (p.featured = true AND t.slug = 'featured') OR
        (p.trending = true AND t.slug = 'trending')
)
INSERT INTO public.product_tags (product_id, tag_id)
SELECT product_id, tag_id FROM product_tag_mapping;

-- Add admin user (replace with actual email)
INSERT INTO public.admin_users (email, is_active) VALUES ('admin@catitudebangladesh.com', true);