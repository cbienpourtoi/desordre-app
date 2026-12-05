import { defineConfig } from 'vite';
import { withPwa } from '@vite-pwa/sveltekit';
import adapter from '@sveltejs/adapter-static';

export default defineConfig({
	plugins: [
		withPwa(
			// Options SvelteKit : PWA statique (SPA), servie par PocketBase depuis pb_public.
			{
				adapter: adapter({ fallback: 'index.html' })
			},
			// Options PWA : installable, hors ligne.
			{
				strategies: 'generateSW',
				registerType: 'autoUpdate',
				injectRegister: 'auto',
				kit: { adapterFallback: 'index.html', spa: true },
				manifest: {
					name: 'Le Désordre Hivernal',
					short_name: 'Désordre',
					description: "L'appli du Désordre Hivernal : planning, infos, urgences.",
					lang: 'fr',
					start_url: '/',
					scope: '/',
					display: 'standalone',
					background_color: '#121014',
					theme_color: '#121014',
					icons: [
						{ src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
						{ src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
						{ src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
					]
				},
				generateSW: {
					// SPA : aucune page pré-rendue, certains motifs par défaut ne trouvent rien.
					globStrict: false,
					globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
					// Contenus utiles hors ligne : on garde la dernière version reçue.
					runtimeCaching: [
						{
							urlPattern: /\/api\/collections\/(info_pages|contacts|settings)\/records/,
							handler: 'NetworkFirst',
							options: {
								cacheName: 'desordre-contenus',
								networkTimeoutSeconds: 4,
								expiration: { maxEntries: 50 }
							}
						}
					]
				}
			}
		)
	],
	server: {
		// En développement, l'API PocketBase tourne sur le port 8090.
		proxy: {
			'/api': 'http://127.0.0.1:8090',
			'/_': 'http://127.0.0.1:8090'
		}
	}
});
