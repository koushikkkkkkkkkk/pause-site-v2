import { defineConfig } from 'vite';

export default defineConfig({
  // Setting appType to 'mpa' (Multi-Page App) disables Vite's SPA fallback.
  // This ensures that unknown routes return a proper 404 instead of a 200 catch-all,
  // which helps SEO crawlers and Agentic Resource Discovery tools.
  appType: 'mpa',
});
