import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// DESIGN.md §11.1：Vite + React + TS + Tailwind v4（不用 Next.js）
export default defineConfig({
  plugins: [react(), tailwindcss()],
});
