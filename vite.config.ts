import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import { fileURLToPath } from 'node:url';
import { resolve, dirname } from 'node:path';

// Manual polyfill for __dirname in ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // This ensures that '@' points to your src folder
      '@': resolve(__dirname, './src'),
    },
  },
});