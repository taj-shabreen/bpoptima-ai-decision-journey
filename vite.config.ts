import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// Path alias '@' -> src, so lib/hooks/store imports read as
// '@/lib/motion' instead of relative '../../lib/motion' chains once
// components move deeper into sections/ and trace/.
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    target: 'es2020',
    sourcemap: true,
  },
});
