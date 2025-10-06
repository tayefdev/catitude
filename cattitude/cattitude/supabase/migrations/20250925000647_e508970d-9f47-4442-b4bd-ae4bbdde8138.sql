-- Fix the admin user email (add missing 't' in 'cattitude')
UPDATE admin_users 
SET email = 'admin@cattitudebangladesh.com' 
WHERE email = 'admin@catitudebangladesh.com';

-- Also make sure the password hash is correct for password "123"
-- Using bcrypt hash for "123"
UPDATE admin_users 
SET password_hash = '$2b$12$LQv3c1yqBwmnHHBm5.VVWOu9L8xrQcFq5F9cKr8pWP.oFLUjb6xNO'
WHERE email = 'admin@cattitudebangladesh.com';