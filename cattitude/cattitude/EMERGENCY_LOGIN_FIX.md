# 🚨 EMERGENCY LOGIN FIX

## The Problem
Your app has TWO authentication systems:
1. **Supabase Auth** (what the login form uses)
2. **Custom admin_users table** (what we updated the password for)

## Quick Fix Options

### Option 1: Create Admin User in Supabase Auth (Recommended)

1. **Go to Supabase Dashboard** → Authentication → Users
2. **Click "Add User"**
3. **Fill in**:
   - Email: `admin@cattitudebangladesh.com`
   - Password: `CatitudeBangladesh2025Email`
   - Auto Confirm User: ✅ (check this)
4. **Click "Create User"**

### Option 2: Use the Old Password Temporarily

If you remember the old password "123", try that first to get in, then we can fix it properly.

### Option 3: Reset via Supabase Dashboard

1. **Go to Supabase Dashboard** → Authentication → Users
2. **Find your admin user** (if it exists)
3. **Click the user** → **Reset Password**
4. **Set new password**: `CatitudeBangladesh2025Email`

### Option 4: Create Admin User via SQL

Run this in Supabase SQL Editor:

```sql
-- Create admin user in Supabase Auth
INSERT INTO auth.users (
  instance_id,
  id,
  aud,
  role,
  email,
  encrypted_password,
  email_confirmed_at,
  created_at,
  updated_at,
  confirmation_token,
  email_change,
  email_change_token_new,
  recovery_token
) VALUES (
  '00000000-0000-0000-0000-000000000000',
  gen_random_uuid(),
  'authenticated',
  'authenticated',
  'admin@cattitudebangladesh.com',
  crypt('CatitudeBangladesh2025Email', gen_salt('bf')),
  now(),
  now(),
  now(),
  '',
  '',
  '',
  ''
);
```

## Test Login After Fix

- **Email**: `admin@cattitudebangladesh.com`
- **Password**: `CatitudeBangladesh2025Email`

## If Still Not Working

Try these credentials that might already exist:
- **Email**: `admin@cattitudebangladesh.com`
- **Password**: `123` (the old password)

Let me know which option works for you!
