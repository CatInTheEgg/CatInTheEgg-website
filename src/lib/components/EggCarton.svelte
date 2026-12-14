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

						<!-- Custom SVG Illustration per Project -->
						<div class="thumb-art" aria-hidden="true">
							{#if project.visualType === 'synth'}
								<svg viewBox="0 0 180 100" width="160" height="90" fill="none">
									<rect x="14" y="18" width="152" height="64" rx="12" fill="#FFF8E7" stroke="#141414" stroke-width="3.5" />
									<path d="M28 50 Q45 24, 62 50 T96 50 T130 50 T152 50" stroke="#141414" stroke-width="3.5" stroke-linecap="round" />
									<circle cx="42" cy="70" r="5" fill="#FF5E5B" stroke="#141414" stroke-width="2.5" />
									<circle cx="64" cy="70" r="5" fill="#FFE600" stroke="#141414" stroke-width="2.5" />
								</svg>
							{:else if project.visualType === 'zine'}
								<svg viewBox="0 0 180 100" width="160" height="90" fill="none">
									<rect x="34" y="12" width="66" height="76" rx="8" fill="#FFF8E7" stroke="#141414" stroke-width="3.5" transform="rotate(-6 67 50)" />
									<rect x="78" y="14" width="66" height="76" rx="8" fill="#FFE600" stroke="#141414" stroke-width="3.5" transform="rotate(6 111 52)" />
									<circle cx="112" cy="46" r="14" fill="#1CD4FF" stroke="#141414" stroke-width="3" />
								</svg>
							{:else if project.visualType === 'arcade'}
								<svg viewBox="0 0 180 100" width="160" height="90" fill="none">
									<ellipse cx="62" cy="52" rx="28" ry="32" fill="#FFF8E7" stroke="#141414" stroke-width="3.5" />
									<ellipse cx="118" cy="48" rx="26" ry="30" fill="#FF5E5B" stroke="#141414" stroke-width="3.5" />
									<circle cx="54" cy="48" r="3" fill="#141414" />
									<circle cx="70" cy="48" r="3" fill="#141414" />
									<line x1="56" y1="58" x2="68" y2="58" stroke="#141414" stroke-width="3" stroke-linecap="round" />
								</svg>
							{:else if project.visualType === 'type'}
								<svg viewBox="0 0 180 100" width="160" height="90" fill="none">
									<text x="20" y="68" font-family="Fredoka, sans-serif" font-weight="700" font-size="52" fill="#FFF8E7" stroke="#141414" stroke-width="3">Aa</text>
									<path d="M108 26 L154 26 L138 74 L102 74 Z" fill="#FFE600" stroke="#141414" stroke-width="3.5" />
								</svg>
							{:else if project.visualType === 'shader'}
								<svg viewBox="0 0 180 100" width="160" height="90" fill="none">
									<polygon points="90,12 134,36 134,74 90,92 46,74 46,36" fill="#FFF8E7" stroke="#141414" stroke-width="3.5" />
									<polygon points="90,12 134,36 90,54 46,36" fill="#1CD4FF" stroke="#141414" stroke-width="3" />
									<line x1="90" y1="54" x2="90" y2="92" stroke="#141414" stroke-width="3" />
								</svg>
							{:else}
								<svg viewBox="0 0 180 100" width="160" height="90" fill="none">
									<rect x="48" y="22" width="84" height="62" rx="22" fill="#FFF8E7" stroke="#141414" stroke-width="3.5" />
									<path d="M62 24 L68 8 L82 22 M98 22 L112 8 L118 24" stroke="#141414" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="#FFF8E7" />
									<circle cx="74" cy="52" r="4" fill="#141414" />
									<circle cx="106" cy="52" r="4" fill="#141414" />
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
		grid-template-columns: repeat(auto-fit, minmax(310px, 1fr));
		gap: 2rem;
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
