-- Fix RLS policy recursion and make products publicly accessible

-- First, drop the problematic recursive policies on admin_users
DROP POLICY IF EXISTS "Only admins can view admin users" ON public.admin_users;

-- Create a simpler non-recursive policy for admin_users  
-- Only allow viewing own admin record or if authenticated
CREATE POLICY "Admin users can view admin data" 
ON public.admin_users 
FOR SELECT 
USING (auth.uid() IS NOT NULL);

-- Drop the existing admin-only policies on products
DROP POLICY IF EXISTS "Admins can manage products" ON public.products;
DROP POLICY IF EXISTS "Only admins can modify products" ON public.products;

-- Keep the public read policy for products (this makes sense for e-commerce)
-- Products should be readable by everyone anyway

-- Create a new admin-only policy for modifying products using email check
CREATE POLICY "Authenticated admins can modify products" 
ON public.products 
FOR ALL 
USING (
  auth.uid() IS NOT NULL AND 
  auth.email() = 'admin@cattitudebangladesh.com'
) 
WITH CHECK (
  auth.uid() IS NOT NULL AND 
  auth.email() = 'admin@cattitudebangladesh.com'
);