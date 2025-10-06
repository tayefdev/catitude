// Utility functions for consistent image handling across the application

export interface ImageData {
  url: string;
  alt?: string;
  width?: number;
  height?: number;
}

export type ImageInput = string | ImageData | { url: string } | null | undefined;

/**
 * Normalizes various image input formats to a consistent string URL
 */
export const normalizeImageUrl = (imageInput: ImageInput): string => {
  if (!imageInput) {
    return '/placeholder.svg';
  }

  if (typeof imageInput === 'string') {
    return imageInput || '/placeholder.svg';
  }

  if (typeof imageInput === 'object' && 'url' in imageInput) {
    return imageInput.url || '/placeholder.svg';
  }

  return '/placeholder.svg';
};

/**
 * Extracts the first image from an array of images
 */
export const getFirstImage = (images: ImageInput[] | null | undefined): string => {
  if (!images || !Array.isArray(images) || images.length === 0) {
    return '/placeholder.svg';
  }

  return normalizeImageUrl(images[0]);
};

/**
 * Extracts all image URLs from an array of images
 */
export const getAllImageUrls = (images: ImageInput[] | null | undefined): string[] => {
  if (!images || !Array.isArray(images)) {
    return ['/placeholder.svg'];
  }

  return images.map(normalizeImageUrl).filter(url => url !== '/placeholder.svg');
};

/**
 * Validates if an image URL is valid
 */
export const isValidImageUrl = (url: string): boolean => {
  if (!url || url === '/placeholder.svg') {
    return false;
  }

  try {
    new URL(url);
    return true;
  } catch {
    // Check if it's a relative path
    return url.startsWith('/') || url.startsWith('./') || url.startsWith('../');
  }
};

/**
 * Handles image loading errors by providing fallback
 */
export const handleImageError = (event: React.SyntheticEvent<HTMLImageElement, Event>): void => {
  const img = event.currentTarget;
  if (img.src !== '/placeholder.svg') {
    img.src = '/placeholder.svg';
  }
};
