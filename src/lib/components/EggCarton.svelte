<script lang="ts">
	import projectsData from '../data/projects.json';

	export type ProjectCategory = 'Branding & Art' | 'Creative Web' | 'Interactive Code';

	export interface ShowcaseProject {
		id: string;
		title: string;
		client: string;
		year: string;
		category: ProjectCategory;
		accentColor: string;
		summary: string;
		tags: string[];
		caseStudyDetails: {
			challenge: string;
			outcome: string;
			metrics: string;
		};
		visualType: 'synth' | 'zine' | 'shader' | 'arcade' | 'type' | 'bot';
		link?: string;
	}

	const PROJECTS = projectsData as ShowcaseProject[];

	interface Props {
		onselect: (project: ShowcaseProject) => void;
	}

	let { onselect }: Props = $props();

	const CATEGORIES: ('All' | ProjectCategory)[] = [
		'All',
		'Branding & Art',
		'Creative Web',
		'Interactive Code'
	];

	let activeCategory = $state<'All' | ProjectCategory>('All');

	const filteredProjects = $derived(
		activeCategory === 'All'
			? PROJECTS
			: PROJECTS.filter((p) => p.category === activeCategory)
	);

	function handleCardKeydown(e: KeyboardEvent, project: ShowcaseProject) {
		if (e.key === 'Enter' || e.key === ' ') {
			e.preventDefault();
			onselect(project);
		}
	}
</script>

<section id="works" class="egg-carton-section" aria-label="Selected Works — The Egg Carton">
	<div class="section-inner">
		<div class="section-header">
			<div class="header-text">
				<span class="nb-badge" style:background-color="var(--yellow)">01 // SELECTED WORKS</span>
				<h2 class="section-title">The Egg Carton</h2>
				<p class="section-subtitle">
					Freshly hatched identities, creative web experiences, and interactive toys. Click any
					egg to crack open its case study.
				</p>
			</div>

			<!-- Interactive Category Filter Pills -->
			<div class="filter-bar" role="tablist" aria-label="Filter projects by category">
				{#each CATEGORIES as cat}
					<button
						type="button"
						role="tab"
						aria-selected={activeCategory === cat}
						class="filter-pill nb-interactive"
						class:is-active={activeCategory === cat}
						onclick={() => (activeCategory = cat)}
					>
						{cat}
					</button>
				{/each}
			</div>
		</div>

		<!-- 6-Card Egg/Pill Grid -->
		<div class="carton-grid">
			{#each filteredProjects as project (project.id)}
				<div
					role="button"
					tabindex="0"
					class="egg-card"
					data-cursor="crack"
					onclick={() => onselect(project)}
					onkeydown={(e) => handleCardKeydown(e, project)}
					aria-label="Open case study for {project.title}"
				>
					<!-- Preview Thumbnail with Hover Zigzag Crack -->
					<div class="card-thumb" style:background-color={project.accentColor}>
						<span class="thumb-year">{project.year}</span>
						<span class="thumb-cat">{project.category}</span>

						<!-- Distinct non-rectangular SVG Illustration per project -->
						<div class="thumb-art" aria-hidden="true">
							{#if project.id === 'mochi-beats'}
								<!-- MochiBeats 3D: Vinyl disc + cel-shaded Mochi cat with headphones -->
								<svg viewBox="0 0 180 100" width="170" height="94" fill="none">
									<!-- Spinning vinyl disc -->
									<circle cx="56" cy="52" r="34" fill="#141414" />
									<circle cx="56" cy="52" r="24" stroke="#FFF8E7" stroke-width="1.5" stroke-dasharray="6 4" opacity="0.55" />
									<circle cx="56" cy="52" r="12" fill="#FF5E5B" stroke="#FFF8E7" stroke-width="2.5" />
									<circle cx="56" cy="52" r="3.5" fill="#141414" />
									<!-- Mochi cat with headphones -->
									<path d="M98 48 C98 22, 148 22, 148 48" stroke="#141414" stroke-width="3.5" stroke-linecap="round" />
									<rect x="93" y="45" width="8" height="16" rx="4" fill="#FFE600" stroke="#141414" stroke-width="2.5" />
									<rect x="145" y="45" width="8" height="16" rx="4" fill="#FFE600" stroke="#141414" stroke-width="2.5" />
									<path d="M106 44 L110 29 L118 39 Q123 37 128 39 L136 29 L140 44" stroke="#141414" stroke-width="3" stroke-linejoin="round" fill="#FFF8E7" />
									<ellipse cx="123" cy="58" rx="22" ry="17" fill="#FFF8E7" stroke="#141414" stroke-width="3" />
									<circle cx="114" cy="56" r="2.5" fill="#141414" />
									<circle cx="132" cy="56" r="2.5" fill="#141414" />
									<line x1="118" y1="62" x2="128" y2="62" stroke="#141414" stroke-width="2.5" stroke-linecap="round" />
									<!-- Music note -->
									<path d="M158 24 L158 12 L168 10 L168 21" stroke="#141414" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
									<circle cx="155" cy="25" r="3.5" fill="#FF5E5B" stroke="#141414" stroke-width="2" />
								</svg>
							{:else if project.id === 'metro-typing'}
								<!-- Metro Typing: Curved transit lines + tilted 3D keycap badge -->
								<svg viewBox="0 0 180 100" width="170" height="94" fill="none">
									<!-- Organic transit lines -->
									<path d="M14 74 Q48 74, 68 48 T126 26 L166 26" stroke="#1CD4FF" stroke-width="5.5" stroke-linecap="round" />
									<path d="M18 30 L56 30 Q84 30, 102 58 T164 72" stroke="#FFE600" stroke-width="5.5" stroke-linecap="round" />
									<circle cx="32" cy="30" r="6" fill="#FFF8E7" stroke="#141414" stroke-width="3" />
									<circle cx="146" cy="26" r="6" fill="#FFF8E7" stroke="#141414" stroke-width="3" />
									<circle cx="148" cy="72" r="6" fill="#1CD4FF" stroke="#141414" stroke-width="3" />
									<!-- Tilted floating keycap with hard shadow -->
									<g transform="translate(90, 50) rotate(-7)">
										<rect x="-20" y="-20" width="44" height="44" rx="11" fill="#141414" />
										<rect x="-24" y="-24" width="44" height="44" rx="11" fill="#FFF8E7" stroke="#141414" stroke-width="3" />
										<text x="-2" y="6" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="24" fill="#141414">T</text>
									</g>
								</svg>
							{:else if project.id === 'local-stream'}
								<!-- LocalStream: Broadcast signal arcs + pill play badge -->
								<svg viewBox="0 0 180 100" width="170" height="94" fill="none">
									<!-- Signal arcs -->
									<path d="M114 34 A 24 24 0 0 1 114 66" stroke="#141414" stroke-width="4" stroke-linecap="round" />
									<path d="M126 22 A 38 38 0 0 1 126 78" stroke="#141414" stroke-width="4" stroke-linecap="round" />
									<path d="M138 12 A 52 52 0 0 1 138 88" stroke="#FF5E5B" stroke-width="4" stroke-linecap="round" />
									<!-- Play pill with hard shadow -->
									<circle cx="68" cy="54" r="30" fill="#141414" />
									<circle cx="64" cy="50" r="30" fill="#FFF8E7" stroke="#141414" stroke-width="3.2" />
									<polygon points="56,37 80,50 56,63" fill="#1CD4FF" stroke="#141414" stroke-width="3" stroke-linejoin="round" />
								</svg>
							{:else if project.id === 'cat-in-the-egg'}
								<!-- Cat in the Egg Identity: Signature cracked egg & peeking cat -->
								<svg viewBox="0 0 180 100" width="170" height="94" fill="none">
									<path d="M58 30 L74 20 L90 28 L106 20 L122 30 C115 14, 103 6, 90 6 C77 6, 65 14, 58 30 Z" fill="#FFF8E7" stroke="#141414" stroke-width="3" stroke-linejoin="round" />
									<path d="M52 64 L68 74 L84 64 L100 74 L116 64 L128 64 C122 83, 108 94, 90 94 C72 94, 58 83, 52 64 Z" fill="#FFF8E7" stroke="#141414" stroke-width="3" stroke-linejoin="round" />
									<path d="M68 42 L72 32 L81 39 Q90 37 99 39 L108 32 L112 42" stroke="#141414" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" />
									<path d="M60 44 C48 44, 48 60, 60 60" stroke="#141414" stroke-width="3.2" stroke-linecap="round" />
									<path d="M120 44 C132 44, 132 60, 120 60" stroke="#141414" stroke-width="3.2" stroke-linecap="round" />
									<line x1="70" y1="53" x2="110" y2="53" stroke="#141414" stroke-width="3.2" stroke-linecap="round" />
									<circle cx="62" cy="53" r="2.5" fill="#141414" />
									<circle cx="118" cy="53" r="2.5" fill="#141414" />
								</svg>
							{:else}
								<svg viewBox="0 0 180 100" width="160" height="90" fill="none">
									<circle cx="90" cy="50" r="32" fill="#FFF8E7" stroke="#141414" stroke-width="3.5" />
									<circle cx="78" cy="48" r="4" fill="#141414" />
									<circle cx="102" cy="48" r="4" fill="#141414" />
									<line x1="82" y1="58" x2="98" y2="58" stroke="#141414" stroke-width="3.5" stroke-linecap="round" />
								</svg>
							{/if}
						</div>

						<!-- Horizontal Zigzag Crack Line on Hover -->
						<svg
							class="hover-crack-line"
							viewBox="0 0 300 28"
							preserveAspectRatio="none"
							aria-hidden="true"
						>
							<polyline
								points="0,14 30,4 60,24 90,4 120,24 150,4 180,24 210,4 240,24 270,4 300,14"
								fill="none"
								stroke="#141414"
								stroke-width="4"
								stroke-linecap="round"
								stroke-linejoin="round"
							/>
						</svg>
					</div>

					<!-- Card Content -->
					<div class="card-body">
						<div class="card-title-row">
							<h3 class="card-title">{project.title}</h3>
							<span class="card-client">{project.client}</span>
						</div>
						<p class="card-summary">{project.summary}</p>

						<div class="card-footer">
							<div class="card-tags">
								{#each project.tags as tag}
									<span class="tag-chip">{tag}</span>
								{/each}
							</div>

							{#if project.link}
								<a
									href={project.link}
									target="_blank"
									rel="noopener noreferrer"
									class="visit-link nb-interactive"
									onclick={(e) => e.stopPropagation()}
								>
									Visit Project ↗
								</a>
							{/if}
						</div>
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>

<style>
	.egg-carton-section {
		padding: 5.5rem 1.5rem;
		background-color: var(--cream);
		border-bottom: var(--border-ink);
	}

	.section-inner {
		max-width: 1180px;
		margin: 0 auto;
		display: flex;
		flex-direction: column;
		gap: 2.75rem;
	}

	.section-header {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}

	.header-text {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 0.75rem;
	}

	.section-title {
		margin: 0;
		font-family: var(--font-display);
		font-weight: 700;
		font-size: clamp(2.4rem, 5vw, 3.6rem);
		line-height: 1;
		color: var(--ink);
	}

	.section-subtitle {
		margin: 0;
		max-width: 58ch;
		font-size: 1.08rem;
		font-weight: 500;
		line-height: 1.55;
		color: var(--ink);
	}

	.filter-bar {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
	}

	.filter-pill {
		padding: 0.55rem 1.15rem;
		border-radius: 999px;
		background-color: var(--cream);
		font-family: var(--font-mono);
		font-weight: 700;
		font-size: 0.85rem;
		color: var(--ink);
	}

	.filter-pill.is-active {
		background-color: var(--cyan);
	}

	.carton-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(310px, 368px));
		justify-content: start;
		gap: 2rem;
	}

	@media (max-width: 720px) {
		.carton-grid {
			grid-template-columns: 1fr;
		}
	}

	.egg-card {
		display: flex;
		flex-direction: column;
		text-align: left;
		padding: 0;
		background-color: var(--cream);
		border: var(--border-ink);
		box-shadow: var(--shadow-hard);
		border-radius: 36px;
		overflow: hidden;
		cursor: pointer;
		transition:
			transform 150ms cubic-bezier(0.22, 1, 0.36, 1),
			box-shadow 150ms cubic-bezier(0.22, 1, 0.36, 1);
	}

	.egg-card:hover {
		transform: translate(-3px, -3px);
		box-shadow: 9px 9px 0px var(--ink);
	}

	.egg-card:active {
		transform: translate(4px, 4px);
		box-shadow: var(--shadow-hard-active);
	}

	.card-thumb {
		position: relative;
		height: 185px;
		width: 100%;
		border-bottom: var(--border-ink);
		display: flex;
		align-items: center;
		justify-content: center;
		overflow: hidden;
	}

	.thumb-year,
	.thumb-cat {
		position: absolute;
		top: 0.9rem;
		padding: 0.25rem 0.65rem;
		font-family: var(--font-mono);
		font-weight: 700;
		font-size: 0.72rem;
		background-color: var(--cream);
		color: var(--ink);
		border: 2px solid var(--ink);
		border-radius: 999px;
	}

	.thumb-year {
		left: 1rem;
	}

	.thumb-cat {
		right: 1rem;
	}

	.thumb-art {
		transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
	}

	.egg-card:hover .thumb-art {
		transform: scale(1.06) rotate(-2deg);
	}

	.hover-crack-line {
		position: absolute;
		left: 0;
		right: 0;
		top: 50%;
		width: 100%;
		height: 28px;
		transform: translateY(-50%);
		pointer-events: none;
		stroke-dasharray: 380;
		stroke-dashoffset: 380;
		transition: stroke-dashoffset 280ms cubic-bezier(0.22, 1, 0.36, 1);
	}

	.egg-card:hover .hover-crack-line {
		stroke-dashoffset: 0;
	}

	.card-body {
		padding: 1.4rem 1.5rem 1.65rem;
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
		flex: 1;
	}

	.card-title-row {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.card-title {
		margin: 0;
		font-family: var(--font-display);
		font-weight: 700;
		font-size: 1.5rem;
		color: var(--ink);
	}

	.card-client {
		font-family: var(--font-mono);
		font-weight: 700;
		font-size: 0.78rem;
		color: #444;
	}

	.card-summary {
		margin: 0;
		font-size: 0.96rem;
		line-height: 1.5;
		color: var(--ink);
	}

	.card-footer {
		margin-top: auto;
		padding-top: 0.65rem;
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 0.85rem;
	}

	.card-tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
		opacity: 0.8;
		transform: translateY(2px);
		transition:
			opacity 160ms ease,
			transform 160ms ease;
	}

	.egg-card:hover .card-tags {
		opacity: 1;
		transform: translateY(0);
	}

	.tag-chip {
		padding: 0.22rem 0.6rem;
		font-family: var(--font-mono);
		font-weight: 700;
		font-size: 0.72rem;
		background-color: var(--yellow);
		border: 2px solid var(--ink);
		border-radius: 8px;
	}

	.visit-link {
		display: inline-flex;
		align-items: center;
		padding: 0.42rem 0.9rem;
		border-radius: 999px;
		background-color: var(--cyan);
		color: var(--ink);
		text-decoration: none;
		font-family: var(--font-mono);
		font-weight: 700;
		font-size: 0.78rem;
		box-shadow: 3px 3px 0px var(--ink);
	}

	.visit-link:hover {
		background-color: var(--yellow);
	}
</style>
