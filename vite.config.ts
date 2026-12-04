import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Cloudflare Workers Builds serves the compiled files as static assets.
if (process.env.WORKERS_CI === '1') process.env.VITE_STATIC_HOSTING = 'true';

export default defineConfig({
    plugins: [
        react(),
        {
            name: 'portfolio-access-control',
            async configureServer(server) {
                const { createAccessMiddleware } = await import('./server/access.mjs');
                server.middlewares.use(createAccessMiddleware());
            },
            async configurePreviewServer(server) {
                const { createAccessMiddleware } = await import('./server/access.mjs');
                server.middlewares.use(createAccessMiddleware());
            }
        }
    ]
});
