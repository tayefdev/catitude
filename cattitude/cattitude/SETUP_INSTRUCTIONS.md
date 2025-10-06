# Cattitude Bangladesh - Setup Instructions

## Environment Variables Setup

1. Copy the example environment file:
```bash
cp env.example .env.local
```

2. Update the following variables in `.env.local`:

### Required Variables:
```env
# Supabase Configuration
VITE_SUPABASE_URL=your_supabase_url_here
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here

# Cloudinary Configuration
VITE_CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
VITE_CLOUDINARY_UPLOAD_PRESET=your_upload_preset

# Admin Configuration
VITE_ADMIN_EMAILS=admin@cattitudebangladesh.com,xabeersiraji@gmail.com

# bKash Configuration
VITE_BKASH_ACCOUNT_NUMBER=01601627626
VITE_BKASH_QR_CODE_URL=https://res.cloudinary.com/driuvo77j/image/upload/v1759016998/bkash_he4xq3.png

# reCAPTCHA Configuration (for admin panel security)
VITE_RECAPTCHA_SITE_KEY=your_recaptcha_site_key_here
```

## Database Setup

### 1. Run the new migration for order number uniqueness:
```sql
-- Run this in your Supabase SQL editor
-- File: supabase/migrations/20250130000000_add_order_number_unique_constraint.sql
```

### 2. Verify the following indexes exist:
- `idx_orders_order_number` on `orders(order_number)`
- `idx_orders_status` on `orders(order_status)`
- `idx_orders_customer_email` on `orders(customer_email)`

## reCAPTCHA Setup

1. Go to [Google reCAPTCHA](https://www.google.com/recaptcha/admin)
2. Create a new site with reCAPTCHA v2
3. Add your domain(s) to the site list
4. Copy the Site Key and add it to `VITE_RECAPTCHA_SITE_KEY`

## Security Improvements Made

### 1. Admin Panel Security
- Added CAPTCHA verification for admin login
- Environment-based admin email configuration
- Improved authentication flow

### 2. Data Security
- Moved sensitive credentials to environment variables
- Added proper form validation
- Implemented error boundaries

### 3. Order Management
- Unique order number generation
- Improved order validation
- Better error handling

## Performance Improvements

### 1. Database Optimization
- Optimized product queries with proper joins
- Added database indexes for better performance
- Reduced redundant queries

### 2. Frontend Optimization
- Debounced cart persistence
- Consistent image handling
- Removed console.log statements from production

### 3. Error Handling
- Added React Error Boundaries
- Improved form validation
- Better user feedback

## Bug Fixes Applied

1. **Routing Conflict**: Fixed dynamic route ordering in App.tsx
2. **Product Lookup**: Improved product search logic with case-insensitive matching
3. **Order Numbers**: Implemented unique order number generation
4. **Image Handling**: Standardized image URL processing across components
5. **Price Calculations**: Added validation for sale price calculations
6. **Form Validation**: Implemented comprehensive form validation
7. **Mobile Responsiveness**: Improved mobile layout consistency

## Testing Checklist

- [ ] Admin login with CAPTCHA works
- [ ] Product pages load correctly
- [ ] Cart functionality works properly
- [ ] Checkout process completes successfully
- [ ] Order numbers are unique
- [ ] Images load and fallback properly
- [ ] Mobile layout is responsive
- [ ] Form validation works correctly

## Deployment Notes

1. Ensure all environment variables are set in production
2. Run database migrations before deployment
3. Configure reCAPTCHA for production domain
4. Test admin panel access after deployment
5. Verify all external services (Supabase, Cloudinary) are accessible

## Support

If you encounter any issues:
1. Check the browser console for errors
2. Verify environment variables are set correctly
3. Ensure database migrations have been applied
4. Check that all external services are accessible
