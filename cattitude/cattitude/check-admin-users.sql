-- Check what admin users exist in your database
-- Run this in Supabase SQL Editor

-- Check Supabase Auth users
SELECT 
  id,
  email,
  email_confirmed_at,
  created_at,
  last_sign_in_at
FROM auth.users 
WHERE email = 'admin@cattitudebangladesh.com';

-- Check custom admin_users table
SELECT 
  id,
  email,
  is_active,
  created_at,
  updated_at
FROM admin_users 
WHERE email = 'admin@cattitudebangladesh.com';

-- Check all users in auth.users
SELECT 
  email,
  email_confirmed_at,
  created_at
FROM auth.users 
ORDER BY created_at DESC
LIMIT 10;
