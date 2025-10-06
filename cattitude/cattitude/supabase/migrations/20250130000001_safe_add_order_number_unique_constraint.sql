-- Safe migration to add unique constraint to order_number column
-- This checks if the constraint already exists before trying to create it

-- First, check if there are any duplicate order numbers and clean them up
WITH duplicate_orders AS (
  SELECT order_number, COUNT(*) as count
  FROM orders
  GROUP BY order_number
  HAVING COUNT(*) > 1
)
UPDATE orders 
SET order_number = order_number || '-' || id::text
WHERE order_number IN (SELECT order_number FROM duplicate_orders);

-- Add unique constraint only if it doesn't exist
DO $$
BEGIN
    -- Check if the constraint already exists
    IF NOT EXISTS (
        SELECT 1 
        FROM information_schema.table_constraints 
        WHERE constraint_name = 'unique_order_number' 
        AND table_name = 'orders'
    ) THEN
        -- Add unique constraint
        ALTER TABLE orders 
        ADD CONSTRAINT unique_order_number UNIQUE (order_number);
        
        RAISE NOTICE 'Added unique constraint to order_number column';
    ELSE
        RAISE NOTICE 'Unique constraint on order_number already exists, skipping...';
    END IF;
END $$;

-- Add indexes only if they don't exist
CREATE INDEX IF NOT EXISTS idx_orders_order_number ON orders(order_number);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(order_status);
CREATE INDEX IF NOT EXISTS idx_orders_customer_email ON orders(customer_email);

-- Verify the constraint was created
SELECT 
    constraint_name, 
    constraint_type 
FROM information_schema.table_constraints 
WHERE table_name = 'orders' 
AND constraint_name = 'unique_order_number';
