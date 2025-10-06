-- Update admin password to secure password
-- Password: CatitudeBangladesh2025Email
-- Hash: $2b$12$tkQs6zT9qN.HPBWxtPzPA.YNd01ud6dYpk1I8615wzLEJHYTmifym

UPDATE admin_users 
SET password_hash = '$2b$12$tkQs6zT9qN.HPBWxtPzPA.YNd01ud6dYpk1I8615wzLEJHYTmifym',
    updated_at = now()
WHERE email = 'admin@cattitudebangladesh.com';

-- Also update the other admin email if it exists
UPDATE admin_users 
SET password_hash = '$2b$12$tkQs6zT9qN.HPBWxtPzPA.YNd01ud6dYpk1I8615wzLEJHYTmifym',
    updated_at = now()
WHERE email = 'xabeersiraji@gmail.com';
