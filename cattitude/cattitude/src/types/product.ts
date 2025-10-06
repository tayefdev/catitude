// Standardized product data types to ensure consistency across the application

export interface ProductImage {
  url: string;
  alt?: string;
  width?: number;
  height?: number;
}

export interface Product {
  id: string;
  title: string; // Always use 'title' for consistency
  price: number;
  original_price?: number;
  sale_price?: number;
  description: string;
  category?: string;
  in_stock: boolean;
  images: ProductImage[] | string[]; // Support both formats for backward compatibility
  sold_units?: number;
  rating?: number;
  reviews?: number;
  trending?: boolean;
  featured?: boolean;
  created_at?: string;
  updated_at?: string;
}

// Legacy product interface for backward compatibility
export interface LegacyProduct {
  id: string;
  name: string; // Legacy field
  price: number;
  originalPrice?: number; // Legacy field
  image: string; // Legacy field
  category: string;
  description: string;
  inStock: boolean; // Legacy field
  rating: number;
  reviews: number;
  sold?: number; // Legacy field
}

// Utility type for product input that can be either format
export type ProductInput = Product | LegacyProduct;

// Helper functions to normalize product data
export const normalizeProduct = (product: ProductInput): Product => {
  if ('title' in product) {
    // Already normalized
    return {
      ...product,
      images: Array.isArray(product.images) ? product.images : [],
    };
  }

  // Convert legacy product to normalized format
  return {
    id: product.id,
    title: product.name,
    price: product.price,
    original_price: product.originalPrice,
    description: product.description,
    category: product.category,
    in_stock: product.inStock,
    images: product.image ? [{ url: product.image }] : [],
    sold_units: product.sold,
    rating: product.rating,
    reviews: product.reviews,
    trending: false,
    featured: false,
  };
};

// Helper function to get the primary image URL
export const getProductImage = (product: ProductInput): string => {
  const normalized = normalizeProduct(product);
  
  if (normalized.images.length === 0) {
    return '/placeholder.svg';
  }
  
  const firstImage = normalized.images[0];
  if (typeof firstImage === 'string') {
    return firstImage;
  }
  
  return firstImage.url || '/placeholder.svg';
};

// Helper function to get all image URLs
export const getAllProductImages = (product: ProductInput): string[] => {
  const normalized = normalizeProduct(product);
  
  return normalized.images.map(img => {
    if (typeof img === 'string') {
      return img;
    }
    return img.url;
  }).filter(url => url && url !== '/placeholder.svg');
};
