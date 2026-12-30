import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // The theme stylesheets contain legacy hacks that the minifier would reject.
  css: { lightningcss: { errorRecovery: true } },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
