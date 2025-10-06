import { supabase } from "@/integrations/supabase/client";

export interface Sale {
  id: string;
  name: string;
  type: 'product' | 'category';
  target_id: string;
  discount_type: 'percentage' | 'amount';
  discount_value: number;
  start_date: string;
  end_date: string;
  is_active: boolean;
  created_at: string;
}

export interface Product {
  id: string;
  title: string;
  price: number;
  original_price?: number;
  category: string;
  [key: string]: any;
}

// Cache for sales data
let salesCache: Sale[] | null = null;
let cacheTimestamp: number = 0;
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

export const getActiveSales = async (): Promise<Sale[]> => {
  const now = Date.now();
  
  // Return cached data if still valid
  if (salesCache && (now - cacheTimestamp) < CACHE_DURATION) {
    return salesCache;
  }

  try {
    const { data, error } = await supabase
      .from('sales')
      .select('*')
      .eq('is_active', true)
      .lte('start_date', new Date().toISOString())
      .or(`end_date.is.null,end_date.gte.${new Date().toISOString()}`)
      .order('created_at', { ascending: false });

    if (error) throw error;

    salesCache = data || [];
    cacheTimestamp = now;
    return salesCache;
  } catch (error) {
    console.error('Error fetching sales:', error);
    return [];
  }
};

export const calculateSalePrice = (product: Product, sales: Sale[]): { salePrice: number; originalPrice: number; isOnSale: boolean } => {
  // Ensure we have valid price data
  const basePrice = Number(product.price) || 0;
  const originalPrice = Number(product.original_price) || basePrice;
  
  if (basePrice <= 0) {
    return {
      salePrice: 0,
      originalPrice: 0,
      isOnSale: false
    };
  }

  let salePrice = basePrice;
  let isOnSale = false;

  // Find applicable sales for this product
  const applicableSales = sales.filter(sale => {
    if (!sale || !sale.target_id || !sale.discount_value || sale.discount_value <= 0) {
      return false;
    }
    
    if (sale.type === 'product') {
      return sale.target_id === product.id;
    } else if (sale.type === 'category') {
      return sale.target_id === product.category;
    }
    return false;
  });

  // Apply the most recent sale (highest priority)
  if (applicableSales.length > 0) {
    const sale = applicableSales[0]; // Most recent sale
    
    if (sale.discount_type === 'percentage') {
      // Ensure percentage is between 0 and 100
      const discountPercent = Math.min(Math.max(Number(sale.discount_value) || 0, 0), 100);
      salePrice = basePrice * (1 - discountPercent / 100);
    } else {
      // Fixed amount discount
      const discountAmount = Math.min(Number(sale.discount_value) || 0, basePrice);
      salePrice = Math.max(0, basePrice - discountAmount);
    }
    
    isOnSale = salePrice < basePrice && salePrice > 0;
  }

  return {
    salePrice: Math.round(salePrice * 100) / 100, // Round to 2 decimal places
    originalPrice: Math.round(originalPrice * 100) / 100,
    isOnSale
  };
};

export const applySalesToProducts = async (products: Product[]): Promise<Product[]> => {
  const sales = await getActiveSales();
  
  return products.map(product => {
    const { salePrice, originalPrice, isOnSale } = calculateSalePrice(product, sales);
    
    return {
      ...product,
      price: salePrice,
      original_price: isOnSale ? originalPrice : undefined,
      sale_price: isOnSale ? salePrice : undefined,
      is_on_sale: isOnSale
    };
  });
};

export const clearSalesCache = () => {
  salesCache = null;
  cacheTimestamp = 0;
};
