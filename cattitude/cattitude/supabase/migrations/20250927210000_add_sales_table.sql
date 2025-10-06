-- Create sales table for managing discounts and promotions
CREATE TABLE IF NOT EXISTS sales (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  type TEXT NOT NULL CHECK (type IN ('product', 'category')),
  target_id TEXT NOT NULL,
  discount_type TEXT NOT NULL CHECK (discount_type IN ('percentage', 'amount')),
  discount_value DECIMAL(10,2) NOT NULL CHECK (discount_value > 0),
  start_date TIMESTAMP WITH TIME ZONE,
  end_date TIMESTAMP WITH TIME ZONE,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for better performance
CREATE INDEX IF NOT EXISTS idx_sales_target_id ON sales(target_id);
CREATE INDEX IF NOT EXISTS idx_sales_type ON sales(type);
CREATE INDEX IF NOT EXISTS idx_sales_active ON sales(is_active);

-- Add RLS policies
ALTER TABLE sales ENABLE ROW LEVEL SECURITY;

-- Allow authenticated users to read sales
CREATE POLICY "Allow authenticated users to read sales" ON sales
  FOR SELECT USING (auth.role() = 'authenticated');

-- Allow authenticated users to insert sales
CREATE POLICY "Allow authenticated users to insert sales" ON sales
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

-- Allow authenticated users to update sales
CREATE POLICY "Allow authenticated users to update sales" ON sales
  FOR UPDATE USING (auth.role() = 'authenticated');

-- Allow authenticated users to delete sales
CREATE POLICY "Allow authenticated users to delete sales" ON sales
  FOR DELETE USING (auth.role() = 'authenticated');

-- Add trigger to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_sales_updated_at BEFORE UPDATE ON sales
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
