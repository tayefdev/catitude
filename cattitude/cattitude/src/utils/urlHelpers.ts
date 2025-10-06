// Helper functions for URL generation and product lookup

export const generateProductSlug = (title: string): string => {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '') // Remove special characters
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .replace(/--+/g, '-') // Replace multiple hyphens with single
    .trim();
};

export const generateProductUrl = (category: string, title: string): string => {
  const categorySlug = category?.toLowerCase().replace(/\s+/g, '-') || 'products';
  const productSlug = generateProductSlug(title);
  return `/${categorySlug}/${productSlug}`;
};

export const parseCategoryFromUrl = (category: string): string => {
  return category
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};