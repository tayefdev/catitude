// Validation utilities for forms
import DOMPurify from 'dompurify';

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

// SECURITY: Input sanitization utility
export const sanitizeInput = (input: string): string => {
  if (typeof input !== 'string') return '';
  return DOMPurify.sanitize(input.trim());
};

// SECURITY: Sanitize HTML content
export const sanitizeHtml = (html: string): string => {
  if (typeof html !== 'string') return '';
  return DOMPurify.sanitize(html, {
    ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'p', 'br'],
    ALLOWED_ATTR: []
  });
};

// SECURITY: Validate and sanitize text input
export const validateAndSanitizeText = (text: string, maxLength: number = 1000): string => {
  const sanitized = sanitizeInput(text);
  return sanitized.length > maxLength ? sanitized.substring(0, maxLength) : sanitized;
};

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
};

export const validatePhone = (phone: string): boolean => {
  // Bangladeshi phone number validation
  const phoneRegex = /^(\+880|880|0)?1[3-9]\d{8}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
};

export const validateRequired = (value: string): boolean => {
  return value.trim().length > 0;
};

export const validateMinLength = (value: string, minLength: number): boolean => {
  return value.trim().length >= minLength;
};

export const validateMaxLength = (value: string, maxLength: number): boolean => {
  return value.trim().length <= maxLength;
};

export const validateNumeric = (value: string): boolean => {
  return /^\d+$/.test(value.trim());
};

export const validateDecimal = (value: string): boolean => {
  return /^\d+(\.\d{1,2})?$/.test(value.trim());
};

export interface CheckoutFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
}

export interface TransactionData {
  senderNumber: string;
  transactionId: string;
}

export const validateCheckoutForm = (formData: CheckoutFormData): ValidationResult => {
  const errors: string[] = [];

  // SECURITY: Sanitize all inputs before validation
  const sanitizedData = {
    firstName: sanitizeInput(formData.firstName),
    lastName: sanitizeInput(formData.lastName),
    email: sanitizeInput(formData.email),
    phone: sanitizeInput(formData.phone),
    address: sanitizeInput(formData.address)
  };

  if (!validateRequired(sanitizedData.firstName)) {
    errors.push('First name is required');
  } else if (!validateMinLength(sanitizedData.firstName, 2)) {
    errors.push('First name must be at least 2 characters');
  }

  if (!validateRequired(sanitizedData.lastName)) {
    errors.push('Last name is required');
  } else if (!validateMinLength(sanitizedData.lastName, 2)) {
    errors.push('Last name must be at least 2 characters');
  }

  if (!validateRequired(sanitizedData.email)) {
    errors.push('Email is required');
  } else if (!validateEmail(sanitizedData.email)) {
    errors.push('Please enter a valid email address');
  }

  if (!validateRequired(sanitizedData.phone)) {
    errors.push('Phone number is required');
  } else if (!validatePhone(sanitizedData.phone)) {
    errors.push('Please enter a valid Bangladeshi phone number');
  }

  if (!validateRequired(sanitizedData.address)) {
    errors.push('Delivery address is required');
  } else if (!validateMinLength(sanitizedData.address, 10)) {
    errors.push('Please provide a complete delivery address (at least 10 characters)');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

export const validateTransactionData = (transactionData: TransactionData): ValidationResult => {
  const errors: string[] = [];

  if (!validateRequired(transactionData.senderNumber)) {
    errors.push('bKash number is required');
  } else if (!validatePhone(transactionData.senderNumber)) {
    errors.push('Please enter a valid bKash number');
  }

  if (!validateRequired(transactionData.transactionId)) {
    errors.push('Transaction ID is required');
  } else if (!validateMinLength(transactionData.transactionId, 8)) {
    errors.push('Transaction ID must be at least 8 characters');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

export const validateProductForm = (productData: any): ValidationResult => {
  const errors: string[] = [];

  // SECURITY: Sanitize all text inputs
  const sanitizedTitle = sanitizeInput(productData.title || '');
  const sanitizedDescription = sanitizeHtml(productData.description || '');

  if (!validateRequired(sanitizedTitle)) {
    errors.push('Product title is required');
  } else if (!validateMinLength(sanitizedTitle, 3)) {
    errors.push('Product title must be at least 3 characters');
  }

  if (!productData.price || !validateDecimal(productData.price.toString())) {
    errors.push('Please enter a valid price');
  } else if (Number(productData.price) <= 0) {
    errors.push('Price must be greater than 0');
  }

  if (!validateRequired(sanitizedDescription)) {
    errors.push('Product description is required');
  } else if (!validateMinLength(sanitizedDescription, 10)) {
    errors.push('Product description must be at least 10 characters');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};
