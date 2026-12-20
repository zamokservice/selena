import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import availability from './api/availability.js';

// Serves /api/availability during `npm run dev` and `npm run preview`,
// the same way Vercel serves the function in production.
const localApi = () => ({
  name: 'local-api',
  configureServer(server) {
    server.middlewares.use('/api/availability', availability);
  },
  configurePreviewServer(server) {
    server.middlewares.use('/api/availability', availability);
  },
});

export default defineConfig(({ mode }) => {
  // Make GOOGLE_* from .env available to the local API (never to the browser)
  Object.assign(process.env, loadEnv(mode, process.cwd(), 'GOOGLE_'));
  return { plugins: [react(), localApi()] };
});
