-- Update products RLS to use is_admin() and seed admin user

-- 1) Replace existing products modification policy with is_admin()
DROP POLICY IF EXISTS "Authenticated admins can modify products" ON public.products;

CREATE POLICY "Admins can modify products"
ON public.products
FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

-- 2) Ensure requested admin email exists and is active in admin_users
INSERT INTO public.admin_users (email, password_hash, is_active)
SELECT 'xabeersiraji@gmail.com', 'placeholder', true
WHERE NOT EXISTS (
  SELECT 1 FROM public.admin_users WHERE email = 'xabeersiraji@gmail.com'
);
