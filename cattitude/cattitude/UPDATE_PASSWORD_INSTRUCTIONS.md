# 🔑 How to Update Admin Password

## Option 1: Using Supabase Dashboard (Recommended)

1. **Go to your Supabase Dashboard**
   - Visit: https://supabase.com/dashboard
   - Select your project: `mikvohsjpfzecjrsjhwm`

2. **Open SQL Editor**
   - Click on "SQL Editor" in the left sidebar
   - Click "New Query"

3. **Run this SQL command**:
   ```sql
   UPDATE admin_users 
   SET password_hash = '$2b$12$tkQs6zT9qN.HPBWxtPzPA.YNd01ud6dYpk1I8615wzLEJHYTmifym',
       updated_at = now()
   WHERE email = 'admin@cattitudebangladesh.com';
   ```

4. **Click "Run" to execute the query**

5. **Test the login**:
   - Email: `admin@cattitudebangladesh.com`
   - Password: `CatitudeBangladesh2025Email`

## Option 2: Using the Script (Alternative)

1. **Get your Service Role Key**:
   - Go to Supabase Dashboard → Settings → API
   - Copy the "service_role" key (not the anon key)

2. **Update the script**:
   - Edit `update-admin-password.js`
   - Replace `YOUR_SERVICE_ROLE_KEY_HERE` with your actual service role key

3. **Run the script**:
   ```bash
   cd cattitude
   node update-admin-password.js
   ```

## Option 3: Direct Database Access

If you have direct database access, run this SQL:

```sql
UPDATE admin_users 
SET password_hash = '$2b$12$tkQs6zT9qN.HPBWxtPzPA.YNd01ud6dYpk1I8615wzLEJHYTmifym',
    updated_at = now()
WHERE email = 'admin@cattitudebangladesh.com';
```

## 🔍 Troubleshooting

### If you still can't login:

1. **Check if the admin user exists**:
   ```sql
   SELECT * FROM admin_users WHERE email = 'admin@cattitudebangladesh.com';
   ```

2. **Verify the password hash was updated**:
   ```sql
   SELECT email, password_hash, updated_at FROM admin_users WHERE email = 'admin@cattitudebangladesh.com';
   ```

3. **Check if the user is active**:
   ```sql
   SELECT email, is_active FROM admin_users WHERE email = 'admin@cattitudebangladesh.com';
   ```

### If the admin user doesn't exist:

Create a new admin user:
```sql
INSERT INTO admin_users (email, password_hash, is_active, created_at, updated_at)
VALUES (
  'admin@cattitudebangladesh.com',
  '$2b$12$tkQs6zT9qN.HPBWxtPzPA.YNd01ud6dYpk1I8615wzLEJHYTmifym',
  true,
  now(),
  now()
);
```

## ✅ Success Indicators

After updating, you should be able to login with:
- **Email**: `admin@cattitudebangladesh.com`
- **Password**: `CatitudeBangladesh2025Email`

The login should work immediately after the database update.
