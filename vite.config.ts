import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: '/vedantbarde91-rgb/portfolio/',

  plugins: [react(), tailwindcss()],

  build: {
    target: 'es2020',
    cssCodeSplit: true,
    sourcemap: false,
  },

  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },
});