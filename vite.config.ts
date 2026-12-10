import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import manifest from './manifest.json' with { type: 'json' };

// https://vite.dev/config/
export default defineConfig({
	plugins: [
		react(),
		VitePWA({
			manifest,
			// Pas d'interface « nouvelle version disponible » : le nouveau service worker s'active tout de suite
			registerType: 'autoUpdate',
			includeAssets: ['favicon.ico', 'robots.txt', 'apple-touch-icon.png'],
			// Passer à true pour activer le service worker en développement
			devOptions: {
				enabled: false,
			},
			workbox: {
				// mp3 : sons du métronome, woff/woff2 : police Nunito, pour que l'app marche hors ligne
				globPatterns: ['**/*.{js,css,html}', '**/*.{svg,png,jpg,gif,webp}', '**/*.{mp3,woff,woff2}'],
			},
		}),
	],
});
