import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA, type ManifestOptions } from 'vite-plugin-pwa';
import manifest from './manifest.json' with { type: 'json' };
import { netlifyLocal } from './netlify/local-dev';

// https://vite.dev/config/
export default defineConfig({
	build: {
		// Keep the metronome sounds as separate files: the Web Audio metronome fetches them,
		// and the CSP (public/_headers) does not allow fetching inlined data: URLs.
		assetsInlineLimit: (file) => (file.endsWith('.mp3') ? false : undefined),
		rolldownOptions: {
			output: {
				// Libraries change less often than the app: in their own file, they stay cached across deploys
				advancedChunks: {
					groups: [
						{ name: 'react', test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/ },
						{
							name: 'chakra',
							test: /node_modules[\\/](@chakra-ui|@ark-ui|@zag-js|@emotion|@pandacss)[\\/]/,
						},
					],
				},
			},
		},
	},
	plugins: [
		react(),
		netlifyLocal(),
		VitePWA({
			// JSON imports widen string literals ("standalone" becomes string)
			manifest: manifest as Partial<ManifestOptions>,
			// No "new version available" UI: the new service worker takes over right away
			registerType: 'autoUpdate',
			includeAssets: ['favicon.ico', 'robots.txt', 'apple-touch-icon.png'],
			// Switch to true to enable the service worker in development
			devOptions: {
				enabled: false,
			},
			workbox: {
				// mp3: metronome clicks, woff/woff2: Nunito font, so the app fully works offline
				globPatterns: ['**/*.{js,css,html}', '**/*.{svg,png,jpg,gif,webp}', '**/*.{mp3,woff,woff2}'],
				// Netlify Function calls must never get index.html instead
				navigateFallbackDenylist: [/^\/\.netlify\//],
			},
		}),
	],
});
