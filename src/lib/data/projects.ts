export type ProjectCategory = 'Branding & Art' | 'Creative Web' | 'Interactive Code';

export interface ShowcaseProject {
	id: string;
	title: string;
	client: string;
	year: string;
	category: ProjectCategory;
	accent: string;
	summary: string;
	challenge: string;
	outcome: string;
	tags: string[];
	metrics: string;
	visualType: 'synth' | 'zine' | 'shader' | 'arcade' | 'type' | 'bot';
}

export const PROJECTS: ShowcaseProject[] = [
	{
		id: 'kuro-synth',
		title: 'Kuro-8 Web Synth',
		client: 'Kuro Audio Lab',
		year: '2026',
		category: 'Interactive Code',
		accent: '#1CD4FF',
		summary: 'Browser-based 8-bit polyphonic synthesizer with tactile Neo-Brutalist knobs and live oscilloscope.',
		challenge: 'Deliver zero-latency WebAudio synthesis paired with playful, responsive SVG controls on desktop and touch.',
		outcome: 'Built a custom AudioWorklet engine wrapped in Svelte 5 runes, hitting 60fps waveform rendering with 42k+ weekly sessions.',
		tags: ['WebAudio', 'Svelte 5', 'Canvas 2D', 'GLSL'],
		metrics: '42k+ weekly jams',
		visualType: 'synth'
	},
	{
		id: 'miso-press',
		title: 'Miso Risograph Identity',
		client: 'Miso Independent Press',
		year: '2026',
		category: 'Branding & Art',
		accent: '#FF5E5B',
		summary: 'Two-tone risograph brand system, custom display lettering, and generative book-cover stamp kit.',
		challenge: 'Unify 18+ indie zine releases under one unmistakable visual voice without losing each author’s quirk.',
		outcome: 'Created a modular grid + procedural SVG stamp generator that lets editors export print-ready separations in seconds.',
		tags: ['Brand Identity', 'Risograph', 'SVG Gen', 'Figma'],
		metrics: '18 zines launched',
		visualType: 'zine'
	},
	{
		id: 'jelly-physics',
		title: 'Jelly Physics Playground',
		client: 'Neko Robotics',
		year: '2025',
		category: 'Creative Web',
		accent: '#FFE600',
		summary: 'Interactive product launch microsite featuring soft-body SVG mascots visitors can stretch and fling.',
		challenge: 'Turn a dense hardware spec sheet into an unforgettable 90-second tactile web experience.',
		outcome: 'Combined Matter.js spring constraints with crisp vector overlays, boosting pre-order conversions by 3.1×.',
		tags: ['SvelteKit', 'Matter.js', 'Spring Physics', 'SVG'],
		metrics: '3.1× pre-orders',
		visualType: 'arcade'
	},
	{
		id: 'chrome-type',
		title: 'Kinetic Type Foundry',
		client: 'Chroma Grotesk',
		year: '2025',
		category: 'Creative Web',
		accent: '#1CD4FF',
		summary: 'Variable font specimen site where cursor velocity warps letterforms and triggers audio clicks.',
		challenge: 'Showcase 6 variable axes in real time without overwhelming visitors with sliders.',
		outcome: 'Designed an ambient canvas specimen with instant glyph-inspector cards and one-click CSS variable export.',
		tags: ['Variable Fonts', 'Canvas', 'Type Design', 'CSS'],
		metrics: 'Awwwards SOTD',
		visualType: 'type'
	},
	{
		id: 'shader-eggs',
		title: 'Iridescent Shell Shaders',
		client: 'Egghead Gallery',
		year: '2026',
		category: 'Interactive Code',
		accent: '#FF5E5B',
		summary: 'Real-time raymarched GLSL exhibition space with procedural cel-shaded outlines and spatial audio.',
		challenge: 'Keep WebGL frame times under 8ms on mobile GPUs while preserving crisp ink-stroke post-processing.',
		outcome: 'Wrote a custom Sobel edge-detection pass in Three.js with adaptive DPR scaling.',
		tags: ['Three.js', 'GLSL', 'Raymarching', 'Post-FX'],
		metrics: '60fps on mobile',
		visualType: 'shader'
	},
	{
		id: 'mecha-cat',
		title: 'Mecha-Cat Mascot System',
		client: 'PixelPaws Studio',
		year: '2025',
		category: 'Branding & Art',
		accent: '#FFE600',
		summary: 'Expressive character illustration pack, packaging system, and interactive sticker deck.',
		challenge: 'Craft a mascot that scales from 16px favicons to 3-meter convention booth banners.',
		outcome: 'Delivered 40+ modular vector poses, motion guidelines, and a web sticker builder.',
		tags: ['Illustration', 'Art Direction', 'Motion', 'Packaging'],
		metrics: '40+ vector poses',
		visualType: 'bot'
	}
];
