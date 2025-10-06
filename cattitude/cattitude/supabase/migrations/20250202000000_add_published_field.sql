-- Add published field to products table for better content control
-- This migration adds a published boolean field to control product visibility

-- 1. Add published column to products table
ALTER TABLE public.products 
ADD COLUMN IF NOT EXISTS published BOOLEAN DEFAULT true;

-- 2. Create index for performance
CREATE INDEX IF NOT EXISTS idx_products_published ON public.products(published);

-- 3. Update existing products to be published by default (maintain current behavior)
UPDATE public.products 
SET published = true 
WHERE published IS NULL;

-- 4. Add constraint to ensure published is not null
ALTER TABLE public.products 
ALTER COLUMN published SET NOT NULL;

-- 5. Add comment for documentation
COMMENT ON COLUMN public.products.published IS 'Controls whether the product is published and visible to the public. Products must be both in_stock=true AND published=true to appear on frontend.';

-- Success message
DO $$
BEGIN
    RAISE NOTICE '✅ Published field added to products table successfully';
    RAISE NOTICE '📊 All existing products are now marked as published=true';
    RAISE NOTICE '🔍 Performance index created for published field';
END $$;
