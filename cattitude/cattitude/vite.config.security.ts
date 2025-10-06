// Vite configuration with security headers
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import { securityHeaders } from './src/utils/securityHeaders';

export default defineConfig({
  plugins: [react()],
  server: {
    headers: securityHeaders
  },
  preview: {
    headers: securityHeaders
  },
  build: {
    rollupOptions: {
      output: {
        // Add security headers to built files
        manualChunks: {
          vendor: ['react', 'react-dom'],
          supabase: ['@supabase/supabase-js'],
          ui: ['@radix-ui/react-dialog', '@radix-ui/react-dropdown-menu']
        }
      }
    }
  }
});
