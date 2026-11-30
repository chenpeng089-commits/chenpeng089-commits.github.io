import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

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
