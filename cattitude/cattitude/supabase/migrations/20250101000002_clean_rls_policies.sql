-- Clean RLS policies migration - handles existing policies gracefully
-- This version is safer and handles existing policies better

-- 1. Clean up products table policies
DO $$
BEGIN
    -- Drop all existing policies for products table
    DROP POLICY IF EXISTS "Public can read products" ON public.products;
    DROP POLICY IF EXISTS "Anyone can view products" ON public.products;
    DROP POLICY IF EXISTS "Admins can manage products" ON public.products;
    DROP POLICY IF EXISTS "Only admins can modify products" ON public.products;
    DROP POLICY IF EXISTS "Authenticated admins can modify products" ON public.products;
    DROP POLICY IF EXISTS "Admins can modify products" ON public.products;
    
    -- Wait a moment for cleanup
    PERFORM pg_sleep(0.1);
    
    -- Create new standardized policies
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
    
    RAISE NOTICE 'Products table policies updated successfully';
END $$;

-- 2. Clean up banners table policies
DO $$
BEGIN
    DROP POLICY IF EXISTS "Public can read banners" ON public.banners;
    DROP POLICY IF EXISTS "Anyone can view banners" ON public.banners;
    DROP POLICY IF EXISTS "Admins can manage banners" ON public.banners;
    DROP POLICY IF EXISTS "Only admins can modify banners" ON public.banners;
    DROP POLICY IF EXISTS "Public can read active banners" ON public.banners;
    
    PERFORM pg_sleep(0.1);
    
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
    
    RAISE NOTICE 'Banners table policies updated successfully';
END $$;

-- 3. Clean up settings table policies
DO $$
BEGIN
    DROP POLICY IF EXISTS "Public can read settings" ON public.settings;
    DROP POLICY IF EXISTS "Anyone can view settings" ON public.settings;
    DROP POLICY IF EXISTS "Admins can manage settings" ON public.settings;
    DROP POLICY IF EXISTS "Only admins can modify settings" ON public.settings;
    
    PERFORM pg_sleep(0.1);
    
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
    
    RAISE NOTICE 'Settings table policies updated successfully';
END $$;

-- 4. Clean up admin_users table policies
DO $$
BEGIN
    DROP POLICY IF EXISTS "Admin users can view admin data" ON public.admin_users;
    DROP POLICY IF EXISTS "Only admins can view admin users" ON public.admin_users;
    DROP POLICY IF EXISTS "Admins can view admin users" ON public.admin_users;
    DROP POLICY IF EXISTS "Admins can manage admin users" ON public.admin_users;
    
    PERFORM pg_sleep(0.1);
    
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
    
    RAISE NOTICE 'Admin users table policies updated successfully';
END $$;

-- 5. Handle orders table (if exists)
DO $$
BEGIN
    IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'orders') THEN
        DROP POLICY IF EXISTS "Public can read orders" ON public.orders;
        DROP POLICY IF EXISTS "Admins can manage orders" ON public.orders;
        DROP POLICY IF EXISTS "Admins can read orders" ON public.orders;
        
        PERFORM pg_sleep(0.1);
        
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
        
        RAISE NOTICE 'Orders table policies updated successfully';
    ELSE
        RAISE NOTICE 'Orders table does not exist, skipping';
    END IF;
END $$;

-- 6. Handle reviews table (if exists)
DO $$
BEGIN
    IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'reviews') THEN
        DROP POLICY IF EXISTS "Public can read reviews" ON public.reviews;
        DROP POLICY IF EXISTS "Admins can manage reviews" ON public.reviews;
        DROP POLICY IF EXISTS "Public can read active reviews" ON public.reviews;
        
        PERFORM pg_sleep(0.1);
        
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
        
        RAISE NOTICE 'Reviews table policies updated successfully';
    ELSE
        RAISE NOTICE 'Reviews table does not exist, skipping';
    END IF;
END $$;

-- 7. Handle sales table (if exists)
DO $$
BEGIN
    IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'sales') THEN
        DROP POLICY IF EXISTS "Admins can manage sales" ON public.sales;
        
        PERFORM pg_sleep(0.1);
        
        CREATE POLICY "Admins can manage sales"
        ON public.sales
        FOR ALL
        TO authenticated
        USING (public.is_admin())
        WITH CHECK (public.is_admin());
        
        RAISE NOTICE 'Sales table policies updated successfully';
    ELSE
        RAISE NOTICE 'Sales table does not exist, skipping';
    END IF;
END $$;

-- 8. Update is_admin() function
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

-- 9. Add indexes for performance (safe to run multiple times)
CREATE INDEX IF NOT EXISTS idx_admin_users_email ON public.admin_users(email);
CREATE INDEX IF NOT EXISTS idx_admin_users_active ON public.admin_users(is_active);
CREATE INDEX IF NOT EXISTS idx_banners_active ON public.banners(is_active);

-- Add reviews index only if table exists
DO $$
BEGIN
    IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'reviews') THEN
        CREATE INDEX IF NOT EXISTS idx_reviews_active ON public.reviews(is_active);
    END IF;
END $$;

-- 10. Add documentation
COMMENT ON FUNCTION public.is_admin() IS 'Security function to check if current user is an active admin';
COMMENT ON POLICY "Public can read products" ON public.products IS 'Allow public read access to products for e-commerce';
COMMENT ON POLICY "Admins can modify products" ON public.products IS 'Allow only authenticated admins to modify products';
COMMENT ON POLICY "Public can read active banners" ON public.banners IS 'Allow public read access to active banners only';
COMMENT ON POLICY "Admins can manage banners" ON public.banners IS 'Allow only authenticated admins to manage banners';

-- Final success message
DO $$
BEGIN
    RAISE NOTICE '🎉 All RLS policies have been successfully updated!';
    RAISE NOTICE '✅ Database security is now fully implemented';
    RAISE NOTICE '🔒 Admin access controls are standardized';
    RAISE NOTICE '📊 Performance indexes have been added';
END $$;
