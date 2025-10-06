-- Clear all existing banners from the database
-- First, let's see what's in the banners table
SELECT 'Before deletion - Banner count:' as status, COUNT(*) as count FROM banners;

-- Delete all banners
DELETE FROM banners;

-- Verify deletion
SELECT 'After deletion - Banner count:' as status, COUNT(*) as count FROM banners;

-- If the above doesn't work, try this alternative:
-- TRUNCATE TABLE banners CASCADE;
