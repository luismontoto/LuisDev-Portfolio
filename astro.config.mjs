// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
	site: 'https://luismontoto.dev',
	integrations: [sitemap()],
	vite: {
		plugins: [tailwindcss()]
	},
	experimental: {
		clientPrerender: true,
	},
});