-- Fix and standardize RLS policies for security
-- This migration standardizes all Row Level Security policies

-- 1. Fix products table policies
DROP POLICY IF EXISTS "Public can read products" ON public.products;
DROP POLICY IF EXISTS "Anyone can view products" ON public.products;
DROP POLICY IF EXISTS "Admins can manage products" ON public.products;
DROP POLICY IF EXISTS "Only admins can modify products" ON public.products;
DROP POLICY IF EXISTS "Authenticated admins can modify products" ON public.products;

-- Create standardized policies for products
CREATE POLICY "Public can read products" 
ON public.products 
FOR SELECT 
USING (true);

CREATE POLICY "Admins can modify products"
ON public.products
FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

-- 2. Fix banners table policies
DROP POLICY IF EXISTS "Public can read banners" ON public.banners;
DROP POLICY IF EXISTS "Anyone can view banners" ON public.banners;
DROP POLICY IF EXISTS "Admins can manage banners" ON public.banners;
DROP POLICY IF EXISTS "Only admins can modify banners" ON public.banners;

CREATE POLICY "Public can read active banners" 
ON public.banners 
FOR SELECT 
USING (is_active = true);

CREATE POLICY "Admins can manage banners"
ON public.banners
FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

-- 3. Fix settings table policies
DROP POLICY IF EXISTS "Public can read settings" ON public.settings;
DROP POLICY IF EXISTS "Anyone can view settings" ON public.settings;
DROP POLICY IF EXISTS "Admins can manage settings" ON public.settings;
DROP POLICY IF EXISTS "Only admins can modify settings" ON public.settings;

CREATE POLICY "Public can read settings" 
ON public.settings 
FOR SELECT 
USING (true);

CREATE POLICY "Admins can manage settings"
ON public.settings
FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

-- 4. Fix admin_users table policies
DROP POLICY IF EXISTS "Admin users can view admin data" ON public.admin_users;
DROP POLICY IF EXISTS "Only admins can view admin users" ON public.admin_users;

CREATE POLICY "Admins can view admin users"
ON public.admin_users
FOR SELECT
TO authenticated
USING (public.is_admin());

CREATE POLICY "Admins can manage admin users"
ON public.admin_users
FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

-- 5. Fix orders table policies (if exists)
DO $$
BEGIN
    IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'orders') THEN
        DROP POLICY IF EXISTS "Public can read orders" ON public.orders;
        DROP POLICY IF EXISTS "Admins can manage orders" ON public.orders;
        
        CREATE POLICY "Admins can read orders"
        ON public.orders
        FOR SELECT
        TO authenticated
        USING (public.is_admin());
        
        CREATE POLICY "Admins can manage orders"
        ON public.orders
        FOR ALL
        TO authenticated
        USING (public.is_admin())
        WITH CHECK (public.is_admin());
    END IF;
END $$;

-- 6. Fix reviews table policies (if exists)
DO $$
BEGIN
    IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'reviews') THEN
        DROP POLICY IF EXISTS "Public can read reviews" ON public.reviews;
        DROP POLICY IF EXISTS "Admins can manage reviews" ON public.reviews;
        
        CREATE POLICY "Public can read active reviews"
        ON public.reviews
        FOR SELECT
        USING (is_active = true);
        
        CREATE POLICY "Admins can manage reviews"
        ON public.reviews
        FOR ALL
        TO authenticated
        USING (public.is_admin())
        WITH CHECK (public.is_admin());
    END IF;
END $$;

-- 7. Fix sales table policies (if exists)
DO $$
BEGIN
    IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'sales') THEN
        DROP POLICY IF EXISTS "Admins can manage sales" ON public.sales;
        
        CREATE POLICY "Admins can manage sales"
        ON public.sales
        FOR ALL
        TO authenticated
        USING (public.is_admin())
        WITH CHECK (public.is_admin());
    END IF;
END $$;

-- 8. Ensure is_admin() function is working correctly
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

-- 9. Add indexes for performance
CREATE INDEX IF NOT EXISTS idx_admin_users_email ON public.admin_users(email);
CREATE INDEX IF NOT EXISTS idx_admin_users_active ON public.admin_users(is_active);
CREATE INDEX IF NOT EXISTS idx_banners_active ON public.banners(is_active);
CREATE INDEX IF NOT EXISTS idx_reviews_active ON public.reviews(is_active);

-- 10. Add comments for documentation
COMMENT ON FUNCTION public.is_admin() IS 'Security function to check if current user is an active admin';
COMMENT ON POLICY "Public can read products" ON public.products IS 'Allow public read access to products for e-commerce';
COMMENT ON POLICY "Admins can modify products" ON public.products IS 'Allow only authenticated admins to modify products';
COMMENT ON POLICY "Public can read active banners" ON public.banners IS 'Allow public read access to active banners only';
COMMENT ON POLICY "Admins can manage banners" ON public.banners IS 'Allow only authenticated admins to manage banners';
