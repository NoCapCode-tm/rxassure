import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function cloudflareNoRocketLoaderPlugin() {
  return {
    name: 'cloudflare-no-rocket-loader',
    transformIndexHtml: {
      order: 'post',
      handler(html) {
        return html.replace(
          /<script(?![^>]*data-cfasync)/g,
          '<script data-cfasync="false"'
        );
      },
    },
  };
}

export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss(), cloudflareNoRocketLoaderPlugin()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react-dom') || id.includes('react-router-dom') || id.includes('/react/')) {
              return 'vendor-react';
            }
            if (id.includes('lucide-react')) {
              return 'vendor-icons';
            }
            if (id.includes('react-helmet-async')) {
              return 'vendor-seo';
            }
          }
        },
      },
    },
  },
});
