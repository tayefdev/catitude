// Security headers configuration for production
export const securityHeaders = {
  // Content Security Policy - prevents XSS attacks
  'Content-Security-Policy': [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.google.com https://www.gstatic.com",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com",
    "img-src 'self' data: https: blob:",
    "connect-src 'self' https://*.supabase.co https://api.cloudinary.com",
    "frame-src 'self' https://www.google.com",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'"
  ].join('; '),

  // Prevent clickjacking attacks
  'X-Frame-Options': 'DENY',

  // Prevent MIME type sniffing
  'X-Content-Type-Options': 'nosniff',

  // Control referrer information
  'Referrer-Policy': 'strict-origin-when-cross-origin',

  // Force HTTPS (if using HTTPS)
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',

  // Prevent XSS attacks (legacy browsers)
  'X-XSS-Protection': '1; mode=block',

  // Control browser features
  'Permissions-Policy': [
    'camera=()',
    'microphone=()',
    'geolocation=()',
    'interest-cohort=()'
  ].join(', ')
};

// Function to apply security headers (for server-side rendering or middleware)
export const applySecurityHeaders = (response: Response): Response => {
  Object.entries(securityHeaders).forEach(([key, value]) => {
    response.headers.set(key, value);
  });
  return response;
};

// Vite plugin configuration for development
export const viteSecurityHeaders = {
  '/': {
    headers: securityHeaders
  }
};

// Next.js configuration (if migrating to Next.js)
export const nextSecurityHeaders = [
  {
    key: 'Content-Security-Policy',
    value: securityHeaders['Content-Security-Policy']
  },
  {
    key: 'X-Frame-Options',
    value: securityHeaders['X-Frame-Options']
  },
  {
    key: 'X-Content-Type-Options',
    value: securityHeaders['X-Content-Type-Options']
  },
  {
    key: 'Referrer-Policy',
    value: securityHeaders['Referrer-Policy']
  },
  {
    key: 'Strict-Transport-Security',
    value: securityHeaders['Strict-Transport-Security']
  },
  {
    key: 'X-XSS-Protection',
    value: securityHeaders['X-XSS-Protection']
  },
  {
    key: 'Permissions-Policy',
    value: securityHeaders['Permissions-Policy']
  }
];

// Environment-specific security configurations
export const getSecurityConfig = (environment: 'development' | 'production') => {
  if (environment === 'development') {
    return {
      ...securityHeaders,
      'Content-Security-Policy': [
        "default-src 'self'",
        "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
        "style-src 'self' 'unsafe-inline'",
        "img-src 'self' data: https: blob:",
        "connect-src 'self' https://*.supabase.co https://api.cloudinary.com ws://localhost:*",
        "frame-src 'self'"
      ].join('; ')
    };
  }
  
  return securityHeaders;
};
