// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import react from '@astrojs/react';
import starlightKbd from 'starlight-kbd';
import mermaid from 'astro-mermaid';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
	site: 'https://wiki.nexisdev.org',

	redirects: {
		'/ml-suite/nexis-ml-rs': '/ml-suite/axon/',
	},

	integrations: [
		// Renders ```mermaid fences in the architecture docs. Must come before
		// starlight so it transforms the code fences first.
		mermaid({
			// Follows Starlight's `data-theme` on <html>, so diagrams flip with the
			// site's light/dark toggle.
			autoTheme: true,
			// Colours come from src/styles/global.css (the `.mermaid` block), so
			// only type and spacing are set here. Mermaid measures text with
			// these values, so the font must match the one the page loads.
			mermaidConfig: {
				fontFamily: "'Geist Variable', ui-sans-serif, system-ui, sans-serif",
				themeVariables: {
					fontFamily: "'Geist Variable', ui-sans-serif, system-ui, sans-serif",
					fontSize: '15px',
				},
				flowchart: {
					curve: 'basis',
					padding: 14,
					nodeSpacing: 36,
					rankSpacing: 44,
					htmlLabels: true,
					useMaxWidth: true,
				},
				sequence: { useMaxWidth: true, mirrorActors: false, actorFontWeight: 600 },
				state: { useMaxWidth: true },
			},
		}),
		starlight({
			disable404Route: true,
			title: 'Nexis',
			description:
				'Documentation for Nexis: the open-source, AI-native terminal and developer environment.',
			logo: {
				src: './src/assets/heptagram-chrome.svg',
				alt: 'Nexis',
			},
			favicon: '/favicon.svg',
			social: [
				{ icon: 'github', label: 'Nexis on GitHub', href: 'https://github.com/rwetz/Nexis' },
			],
			// "Edit this page" points at the wiki repo.
			editLink: {
				baseUrl: 'https://github.com/rwetz/nexis-wiki/edit/main/',
			},
			// English source, i18n-ready. Add locales here to translate later;
			// Lunaria (lunaria.config.json) tracks how fresh each translation is.
			defaultLocale: 'root',
			locales: {
				root: { label: 'English', lang: 'en' },
			},
			customCss: ['./src/styles/global.css'],
			// Adds the sidebar collapse toggle to the header.
			components: {
				SocialIcons: './src/components/SocialIcons.astro',
				Hero: './src/components/Hero.astro',
			},
			head: [
				{ tag: 'meta', attrs: { name: 'referrer', content: 'strict-origin-when-cross-origin' } },
				{
					// Applies the persisted sidebar state before first paint, so the
					// layout doesn't flash expanded-then-collapsed on load.
					tag: 'script',
					content:
						"try{if(localStorage.getItem('nexis-wiki:sidebar-collapsed')==='1'){document.documentElement.setAttribute('data-sidebar-collapsed','')}}catch(e){}",
				},
			],
			plugins: [
				// Renders <Kbd> shortcuts per-OS with an automatic detector + picker.
				starlightKbd({
					types: [
						{ id: 'linux', label: 'Linux', default: true, detector: 'linux' },
						{ id: 'mac', label: 'macOS', detector: 'apple' },
						{ id: 'windows', label: 'Windows', detector: 'windows' },
					],
				}),
			],
			sidebar: [
				{ label: 'Documentation home', link: '/' },
				// Cross-link back to the marketing site (nexisdev.org).
				{ label: 'nexisdev.org', link: 'https://nexisdev.org' },
				{
					label: 'Release notes',
					items: [{ autogenerate: { directory: 'releases' } }],
				},
				{
					label: 'Basics',
					items: [
						{ label: 'What is Nexis?', slug: 'basics/what-is-nexis' },
						{ label: 'Quick start', slug: 'basics/quick-start' },
						{ label: 'Philosophy', slug: 'basics/philosophy' },
					],
				},
				{
					label: 'Installation',
					items: [
						{ label: 'Overview', slug: 'installation' },
						{ label: 'Linux', slug: 'installation/linux' },
						{ label: 'macOS', slug: 'installation/macos' },
						{ label: 'Windows & WSL', slug: 'installation/windows' },
					],
				},
				{
					label: 'Features',
					collapsed: true,
					items: [
						{ autogenerate: { directory: 'features' } },
					],
				},
				{
					label: 'Configuration',
					collapsed: true,
					items: [{ autogenerate: { directory: 'configuration' } }],
				},
				{
					label: 'Architecture',
					collapsed: true,
					items: [
						{ label: 'Overview', slug: 'architecture' },
						{ label: 'Terminal internals', slug: 'architecture/terminal' },
						{ label: 'AI pipeline', slug: 'architecture/ai-pipeline' },
						{ label: 'Security model', slug: 'architecture/security' },
					],
				},
				{
					label: 'ML Suite',
					collapsed: true,
					items: [
						{ label: 'Overview', slug: 'ml-suite' },
						{ label: 'Axon', slug: 'ml-suite/axon' },
						{ label: 'nexis-ml (legacy)', slug: 'ml-suite/nexis-ml' },
					],
				},
				{
					label: 'Design system',
					collapsed: true,
					items: [
						{ label: 'Nexis Design', slug: 'design-system' },
						{ label: 'The design language', slug: 'design-system/language' },
						{ label: 'Apps built on it', slug: 'design-system/apps' },
					],
				},
				{
					label: 'Ecosystem',
					collapsed: true,
					items: [
						{ label: 'Overview', slug: 'ecosystem' },
						{ label: 'The Nexis family', slug: 'ecosystem/family' },
						{ label: 'Epoch', slug: 'ecosystem/epoch' },
						{ label: 'Pulse', slug: 'ecosystem/nexis-benchmark' },
						{ label: 'Atlas', slug: 'ecosystem/nexis-dev-dashboard' },
					],
				},
				{
					label: 'Troubleshooting',
					items: [{ autogenerate: { directory: 'troubleshooting' } }],
				},
			{
				label: 'Reference',
				items: [
					{ label: 'FAQ', slug: 'faq' },
					{ label: 'Privacy & storage', slug: 'about/privacy' },
					{ label: 'Accessibility', slug: 'about/accessibility' },
				],
				},
			],
		}),
		react(),
	],

	vite: {
		plugins: [tailwindcss()],
	},
});
