-- Fix banners table permissions and structure

-- First, let's check if the banners table exists and its structure
SELECT column_name, data_type, is_nullable 
FROM information_schema.columns 
WHERE table_name = 'banners' 
ORDER BY ordinal_position;

-- Check current RLS policies
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual 
FROM pg_policies 
WHERE tablename = 'banners';

-- Drop existing policies if they exist (to recreate them properly)
DROP POLICY IF EXISTS "Allow authenticated users to read banners" ON banners;
DROP POLICY IF EXISTS "Allow authenticated users to insert banners" ON banners;
DROP POLICY IF EXISTS "Allow authenticated users to update banners" ON banners;
DROP POLICY IF EXISTS "Allow authenticated users to delete banners" ON banners;

-- Recreate RLS policies for banners table
CREATE POLICY "Allow authenticated users to read banners" ON banners
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated users to insert banners" ON banners
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated users to update banners" ON banners
  FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated users to delete banners" ON banners
  FOR DELETE USING (auth.role() = 'authenticated');

-- Ensure RLS is enabled
ALTER TABLE banners ENABLE ROW LEVEL SECURITY;

-- Test insert (this should work if permissions are correct)
-- INSERT INTO banners (title, image_url, link_url, is_active, banner_type) 
-- VALUES ('Test Banner', 'https://example.com/test.jpg', 'https://example.com', true, 'top');
