# Environment Setup Guide

## Step 1: Your .env.local file is ready! ✅

The file `.env.local` has been created with all the required variables. Now you need to update it with your actual values.

## Step 2: Update the values in .env.local

Open the `.env.local` file and replace the placeholder values:

### 🔧 Required Updates:

```env
# 1. SUPABASE CONFIGURATION
VITE_SUPABASE_URL=https://mikvohsjpfzecjrsjhwm.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1pa3ZvaHNqcGZ6ZWNqcnNqaHdtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg3MzY2MTQsImV4cCI6MjA3NDMxMjYxNH0.xGHiPza7Rwd47yo4B6kWK72lpHlpUN7KdptIFfL3LUs

# 2. CLOUDINARY CONFIGURATION (already set)
VITE_CLOUDINARY_CLOUD_NAME=driuvo77j
VITE_CLOUDINARY_UPLOAD_PRESET=catitude_unsigned

# 3. ADMIN EMAILS (already set)
VITE_ADMIN_EMAILS=admin@cattitudebangladesh.com,xabeersiraji@gmail.com

# 4. BKASH CONFIGURATION (already set)
VITE_BKASH_ACCOUNT_NUMBER=01601627626
VITE_BKASH_QR_CODE_URL=https://res.cloudinary.com/driuvo77j/image/upload/v1759016998/bkash_he4xq3.png

# 5. RECAPTCHA (optional - only if you want Google reCAPTCHA instead of Math CAPTCHA)
VITE_RECAPTCHA_SITE_KEY=your_recaptcha_site_key_here
```

## Step 3: What you need to do

### ✅ Already Done:
- Supabase URL and Key (using your existing values)
- Cloudinary settings (using your existing values)
- Admin emails (using your existing values)
- bKash settings (using your existing values)

### 🔄 Optional (only if you want Google reCAPTCHA):
- Get a reCAPTCHA site key from [Google reCAPTCHA](https://www.google.com/recaptcha/admin)
- Replace `your_recaptcha_site_key_here` with your actual key

## Step 4: Test the setup

1. **Start your development server:**
   ```bash
   npm run dev
   ```

2. **Test admin login:**
   - Go to `/admin/login`
   - You should see the Math CAPTCHA
   - Solve the math problem
   - Then enter your admin credentials

## Step 5: Database Migration (Important!)

Run this SQL in your Supabase SQL editor:

```sql
-- Add unique constraint to order_number column
WITH duplicate_orders AS (
  SELECT order_number, COUNT(*) as count
  FROM orders
  GROUP BY order_number
  HAVING COUNT(*) > 1
)
UPDATE orders 
SET order_number = order_number || '-' || id::text
WHERE order_number IN (SELECT order_number FROM duplicate_orders);

-- Add unique constraint
ALTER TABLE orders 
ADD CONSTRAINT unique_order_number UNIQUE (order_number);

-- Add indexes for better performance
CREATE INDEX IF NOT EXISTS idx_orders_order_number ON orders(order_number);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(order_status);
CREATE INDEX IF NOT EXISTS idx_orders_customer_email ON orders(customer_email);
```

## 🎉 You're Done!

Your environment is now properly configured with:
- ✅ Math CAPTCHA for admin security
- ✅ Environment variables for security
- ✅ All bug fixes applied
- ✅ Performance optimizations
- ✅ Better error handling

The Math CAPTCHA will show simple addition problems (like "5 + 3 = ?") that users need to solve before they can attempt to log in to the admin panel.
