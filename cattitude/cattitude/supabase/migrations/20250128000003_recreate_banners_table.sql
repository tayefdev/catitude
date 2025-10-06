-- Completely recreate the banners table with correct structure and permissions

-- First, drop the existing banners table if it exists
DROP TABLE IF EXISTS banners CASCADE;

-- Create the banners table with the correct structure (without display_order)
CREATE TABLE banners (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT,
  image_url TEXT NOT NULL,
  link_url TEXT,
  is_active BOOLEAN DEFAULT true,
  banner_type TEXT NOT NULL CHECK (banner_type IN ('top', 'bottom')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_banners_banner_type ON banners(banner_type);
CREATE INDEX IF NOT EXISTS idx_banners_is_active ON banners(is_active);
CREATE INDEX IF NOT EXISTS idx_banners_created_at ON banners(created_at);

-- Enable Row Level Security
ALTER TABLE banners ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for authenticated users
CREATE POLICY "Allow authenticated users to read banners" ON banners
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated users to insert banners" ON banners
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated users to update banners" ON banners
  FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated users to delete banners" ON banners
  FOR DELETE USING (auth.role() = 'authenticated');

-- Create trigger to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_banners_updated_at BEFORE UPDATE ON banners
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Test insert to verify everything works
INSERT INTO banners (title, image_url, link_url, is_active, banner_type) 
VALUES ('Test Banner', 'https://example.com/test.jpg', 'https://example.com', true, 'top');

-- Verify the insert worked
SELECT * FROM banners WHERE title = 'Test Banner';

-- Clean up test data
DELETE FROM banners WHERE title = 'Test Banner';

-- Show final table structure
SELECT column_name, data_type, is_nullable, column_default
FROM information_schema.columns 
WHERE table_name = 'banners' 
ORDER BY ordinal_position;
