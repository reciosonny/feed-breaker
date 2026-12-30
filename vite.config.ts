import path from 'node:path';

import { crx } from '@crxjs/vite-plugin';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

import manifest from './manifest.config';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
    plugins: [
        svelte(),
        tailwindcss(),
        crx({ manifest }),
    ],
    css: {
        devSourcemap: mode === 'development',
    },
    server: {
        port: 5173,
        strictPort: true, // the loaded extension points at this exact port
        cors: {
            origin: [/^chrome-extension:\/\//],
        },
    },
    build: {
        outDir: 'dist',
        minify: mode === 'production',
        sourcemap: mode === 'development',
    },
    resolve: {
        alias: {
            '$lib': path.resolve('./src/lib'),
        },
    },
}));
