import { defineManifest } from '@crxjs/vite-plugin';

const TIKTOK_MATCHES = ['*://www.tiktok.com/*', '*://tiktok.com/*'];

// Paths are relative to the project root; files in `public/` are referenced without the `public/` prefix.
export default defineManifest(({ command }) => ({
    name: 'Feed breaker',
    description: "Feed breaker helps you take back control of your time by removing social media's addictive feed and short-form contents.",
    version: '1.0.5',
    manifest_version: 3,
    icons: {
        '128': 'images/default.png',
        '19': 'images/default.png',
    },
    background: {
        service_worker: 'src/background.ts',
        type: 'module',
    },
    content_scripts: [
        {
            matches: TIKTOK_MATCHES,
            js: ['src/main.ts'],
            run_at: 'document_idle',
        },
    ],
    action: {
        default_icon: {
            '128': 'images/default.png',
        },
    },
    options_page: 'options.html',
    permissions: ['storage'],
    host_permissions: TIKTOK_MATCHES,
    web_accessible_resources: [
        {
            resources: ['fonts/*'],
            matches: TIKTOK_MATCHES,
        },
    ],
    // Left out of the dev server build because it would block the live reload connection
    ...(command === 'build' && {
        content_security_policy: {
            extension_pages: "default-src 'self'; script-src 'self'; object-src 'self'; style-src 'self' 'unsafe-inline'",
        },
    }),
}));
