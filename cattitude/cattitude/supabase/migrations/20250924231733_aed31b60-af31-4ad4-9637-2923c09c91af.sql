-- Add the missing is_active column
ALTER TABLE public.admin_users ADD COLUMN IF NOT EXISTS is_active BOOLEAN DEFAULT true;

-- Insert the admin user with hashed password (password "123")
INSERT INTO public.admin_users (email, password_hash, is_active) VALUES 
('admin@catitudebangladesh.com', '$2a$10$K7L/vQq5X9JQE8rJ7Zm4OeFh3wJ8Z8Zz8ZEwW6.7f5J3c2A1BQhCK', true)
ON CONFLICT (email) DO UPDATE SET 
  password_hash = EXCLUDED.password_hash,
  is_active = EXCLUDED.is_active;