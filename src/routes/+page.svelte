<script lang="ts">
	import { Spring } from 'svelte/motion';
	import HatchingCat from '#lib/components/HatchingCat.svelte';
	import CustomCursor from '#lib/components/CustomCursor.svelte';
	import EggCarton, { type ShowcaseProject } from '#lib/components/EggCarton.svelte';
	import EggCrackModal from '#lib/components/EggCrackModal.svelte';
	import CreativeLab from '#lib/components/CreativeLab.svelte';
	import CapabilitiesSection from '#lib/components/CapabilitiesSection.svelte';
	import ContactSection from '#lib/components/ContactSection.svelte';

	interface StickerConfig {
		id: string;
		kind: 'bezier' | 'code' | 'star' | 'paw' | 'fps';
		label: string;
		bg: string;
		color: string;
		// Initial tucked position (% of hero) rendered immediately on SSR/first paint
		initLeft: string;
		initTop: string;
		// Burst offset (px) when the egg cracks open
		burstX: number;
		burstY: number;
		rotate: number;
	}

	const STICKER_CONFIGS: StickerConfig[] = [
		{
			id: 'bezier',
			kind: 'bezier',
			label: 'bezier(0.2, 1)',
			bg: '#FFF8E7',
			color: '#141414',
			initLeft: '11%',
			initTop: '23%',
			burstX: 48,
			burstY: 22,
			rotate: -7
		},
		{
			id: 'code',
			kind: 'code',
			label: '{ code }',
			bg: '#FFE600',
			color: '#141414',
			initLeft: '89%',
			initTop: '24%',
			burstX: -52,
			burstY: 26,
			rotate: 6
		},
		{
			id: 'star',
			kind: 'star',
			label: 'PIXEL ★',
			bg: '#FF5E5B',
			color: '#FFF8E7',
			initLeft: '10%',
			initTop: '76%',
			burstX: 46,
			burstY: -34,
			rotate: 8
		},
		{
			id: 'paw',
			kind: 'paw',
			label: 'MEOW.SYS',
			bg: '#FFF8E7',
			color: '#141414',
			initLeft: '90%',
			initTop: '74%',
			burstX: -50,
			burstY: -32,
			rotate: -6
		},
		{
			id: 'fps',
			kind: 'fps',
			label: 'SVG // 60FPS',
			bg: '#FFE600',
			color: '#141414',
			initLeft: '85%',
			initTop: '88%',
			burstX: -85,
			burstY: -24,
			rotate: 4
		}
	];

	class DraggableSticker {
		config: StickerConfig;
		pos: Spring<{ x: number; y: number }>;
		scale = new Spring(1, { stiffness: 0.25, damping: 0.5 });
		isDragging = $state(false);
		private startPointerX = 0;
		private startPointerY = 0;
		private startPosX = 0;
		private startPosY = 0;
		private lastX = 0;
		private lastY = 0;
		private lastTime = 0;
		private vx = 0;
		private vy = 0;

		constructor(config: StickerConfig) {
			this.config = config;
			this.pos = new Spring({ x: 0, y: 0 }, { stiffness: 0.14, damping: 0.44 });
		}

		burstOut() {
			this.scale.set(1.16, { instant: false });
			this.pos.target = { x: this.config.burstX, y: this.config.burstY };
			setTimeout(() => {
				this.scale.target = 1;
			}, 180);
		}

		onPointerDown(e: PointerEvent) {
			const target = e.currentTarget as HTMLElement;
			target.setPointerCapture(e.pointerId);
			this.isDragging = true;
			this.scale.target = 1.08;

			this.startPointerX = e.clientX;
			this.startPointerY = e.clientY;
			this.startPosX = this.pos.current.x;
			this.startPosY = this.pos.current.y;

			this.lastX = e.clientX;
			this.lastY = e.clientY;
			this.lastTime = performance.now();
			this.vx = 0;
			this.vy = 0;
		}

		private clampPosition(x: number, y: number, el: HTMLElement, hero: HTMLElement | undefined) {
			if (!hero) return { x, y };
			const heroW = hero.clientWidth;
			const heroH = hero.clientHeight;
			const halfW = el.offsetWidth / 2;
			const halfH = el.offsetHeight / 2;
			const pad = 16;

			const baseX = (parseFloat(this.config.initLeft) / 100) * heroW;
			const baseY = (parseFloat(this.config.initTop) / 100) * heroH;

			const minX = halfW + pad - baseX;
			const maxX = heroW - halfW - pad - baseX;
			const minY = halfH + pad - baseY;
			const maxY = heroH - halfH - pad - baseY;

			return {
				x: Math.max(minX, Math.min(maxX, x)),
				y: Math.max(minY, Math.min(maxY, y))
			};
		}

		onPointerMove(e: PointerEvent, hero: HTMLElement | undefined) {
			if (!this.isDragging) return;

			const target = e.currentTarget as HTMLElement;
			const dx = e.clientX - this.startPointerX;
			const dy = e.clientY - this.startPointerY;

			const now = performance.now();
			const dt = Math.max(now - this.lastTime, 8);
			this.vx = (e.clientX - this.lastX) / dt;
			this.vy = (e.clientY - this.lastY) / dt;
			this.lastX = e.clientX;
			this.lastY = e.clientY;
			this.lastTime = now;

			const clamped = this.clampPosition(
				this.startPosX + dx,
				this.startPosY + dy,
				target,
				hero
			);
			this.pos.set(clamped, { instant: true });
		}

		onPointerUp(e: PointerEvent, hero: HTMLElement | undefined) {
			if (!this.isDragging) return;
			const target = e.currentTarget as HTMLElement;
			if (target.hasPointerCapture(e.pointerId)) {
				target.releasePointerCapture(e.pointerId);
			}

			this.isDragging = false;
			this.scale.target = 1;

			const flingFactor = 180;
			const clamped = this.clampPosition(
				this.pos.current.x + this.vx * flingFactor,
				this.pos.current.y + this.vy * flingFactor,
				target,
				hero
			);

			this.pos.target = clamped;
		}
	}

	let heroEl: HTMLElement | undefined = $state();
	let hatched = $state(false);
	let cursorCoords = $state({ x: 0, y: 0 });
	let heroSize = $state({ width: 1200, height: 800 });

	// Modal Case Study state
	let selectedProject = $state<ShowcaseProject | null>(null);
	let modalOpen = $state(false);

	function openCaseStudy(project: ShowcaseProject) {
		selectedProject = project;
		modalOpen = true;
	}

	function closeCaseStudy() {
		modalOpen = false;
	}

	const stickers = STICKER_CONFIGS.map((cfg) => new DraggableSticker(cfg));

	$effect(() => {
		if (!heroEl) return;

		const updateSize = () => {
			if (!heroEl) return;
			const rect = heroEl.getBoundingClientRect();
			heroSize = { width: rect.width, height: rect.height };
		};

		updateSize();
		window.addEventListener('resize', updateSize, { passive: true });
		return () => window.removeEventListener('resize', updateSize);
	});

	function handleEggHatch(isHatched: boolean) {
		if (isHatched) {
			for (const s of stickers) {
				s.burstOut();
			}
		}
	}

	function handleHeroPointerMove(e: PointerEvent) {
		cursorCoords = {
			x: Math.round(e.clientX),
			y: Math.round(e.clientY)
		};
	}

	function scrollToWorks() {
		const target = document.getElementById('works');
		if (target) {
			target.scrollIntoView({ behavior: 'smooth' });
		}
	}
</script>

<CustomCursor />

<main id="top" class="page-shell">
	<section
		bind:this={heroEl}
		class="hero-playground"
		onpointermove={handleHeroPointerMove}
		aria-label="Cat in the Egg Studio Hero"
	>
		<!-- Top Navigation & Coords -->
		<header class="hero-topbar">
			<nav class="hero-nav" aria-label="Primary sections">
				<a href="#works" class="nav-pill nb-interactive">Works</a>
				<a href="#lab" class="nav-pill nb-interactive">Lab</a>
				<a href="#capabilities" class="nav-pill nb-interactive">Studio</a>
				<a href="#contact" class="nav-pill nb-interactive">Contact</a>
			</nav>

			<div class="nb-badge coords-pill">
				<span>xy({cursorCoords.x}, {cursorCoords.y})</span>
			</div>
		</header>

		<!-- Draggable Neo-Brutalist Stickers Layer (rendered immediately, zero delay) -->
		<div class="stickers-layer" aria-label="Interactive draggable studio stickers">
			{#each stickers as sticker (sticker.config.id)}
				<div
					role="button"
					tabindex="0"
					class="sticker"
					class:is-dragging={sticker.isDragging}
					style:left={sticker.config.initLeft}
					style:top={sticker.config.initTop}
					style:background-color={sticker.config.bg}
					style:color={sticker.config.color}
					style:transform="translate(-50%, -50%) translate3d({sticker.pos.current.x}px, {sticker.pos.current.y}px, 0)
					rotate({sticker.config.rotate}deg) scale({sticker.scale.current})"
					onpointerdown={(e) => sticker.onPointerDown(e)}
					onpointermove={(e) => sticker.onPointerMove(e, heroEl)}
					onpointerup={(e) => sticker.onPointerUp(e, heroEl)}
					onpointercancel={(e) => sticker.onPointerUp(e, heroEl)}
					aria-label="Draggable sticker: {sticker.config.label}"
				>
					{#if sticker.config.kind === 'bezier'}
						<svg class="sticker-icon" viewBox="0 0 28 20" width="24" height="18" fill="none">
							<line
								x1="4"
								y1="16"
								x2="12"
								y2="4"
								stroke="currentColor"
								stroke-width="2"
								stroke-dasharray="2 2"
							/>
							<path
								d="M 4 16 C 12 4, 16 4, 24 16"
								stroke="currentColor"
								stroke-width="2.5"
								stroke-linecap="round"
							/>
							<rect x="2" y="14" width="4" height="4" fill="#FF5E5B" stroke="currentColor" stroke-width="1.5" />
							<rect x="22" y="14" width="4" height="4" fill="#FF5E5B" stroke="currentColor" stroke-width="1.5" />
							<circle cx="12" cy="4" r="2.5" fill="#FFE600" stroke="currentColor" stroke-width="1.5" />
						</svg>
						<span>{sticker.config.label}</span>
					{:else if sticker.config.kind === 'star'}
						<svg class="sticker-icon" viewBox="0 0 20 20" width="18" height="18" fill="currentColor">
							<path d="M8 1h4v4h3v3h4v4h-4v3h-3v4H8v-4H5v-3H1V8h4V5h3V1z" />
						</svg>
						<span>{sticker.config.label}</span>
					{:else if sticker.config.kind === 'paw'}
						<svg class="sticker-icon" viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
							<circle cx="6.5" cy="9" r="2.2" />
							<circle cx="11.5" cy="6.5" r="2.2" />
							<circle cx="16.5" cy="9" r="2.2" />
							<path d="M12 11.5c-3.2 0-5.5 2.4-5.5 5 0 1.8 1.5 3 3.2 2.7 1-.2 1.6-.6 2.3-.6s1.3.4 2.3.6c1.7.3 3.2-.9 3.2-2.7 0-2.6-2.3-5-5.5-5z" />
						</svg>
						<span>{sticker.config.label}</span>
					{:else}
						<span>{sticker.config.label}</span>
					{/if}
				</div>
			{/each}
		</div>

		<!-- Centerpiece Hero Content -->
		<div class="hero-center">
			<div class="hero-lockup">
				<div class="cat-stage">
					<HatchingCat size={250} bind:hatched onhatch={handleEggHatch} />
				</div>

				<div class="title-block">
					<h1 class="brand-title">
						<img
							src="/typo.svg"
							alt="CAT in the EGG"
							width="321"
							height="297"
							class="brand-typo-svg"
						/>
					</h1>
				</div>
			</div>

			<p class="hero-tagline">
				Graphic design &amp; creative coding studio. We hatch tactile brand systems,
				generative visuals, and playful web experiments.
			</p>

			<div class="hero-actions">
				<button type="button" class="nb-btn cta-btn" onclick={scrollToWorks}>
					<span>Crack Open Works</span>
					<span class="cta-arrow" aria-hidden="true">↓</span>
				</button>
			</div>
		</div>
	</section>

	<!-- 01 // Selected Works: The Egg Carton -->
	<EggCarton onselect={openCaseStudy} />

	<!-- 02 // Creative Coding Lab: The Playground -->
	<CreativeLab />

	<!-- 03 // Capabilities & Inside the Egg -->
	<CapabilitiesSection />

	<!-- 04 // Interactive Contact -->
	<ContactSection />
</main>

<!-- Case Study Modal with EggCrack Wipe -->
<EggCrackModal bind:open={modalOpen} onclose={closeCaseStudy} title={selectedProject?.title}>
	{#if selectedProject}
		<div class="case-study">
			<div class="case-meta-row">
				<span class="nb-badge" style:background-color={selectedProject.accentColor}>
					{selectedProject.category}
				</span>
				<span class="nb-badge" style:background-color="var(--yellow)">
					{selectedProject.year} // {selectedProject.caseStudyDetails.metrics}
				</span>
			</div>

			<h2 class="case-title">{selectedProject.title}</h2>
			<p class="case-client">Client: {selectedProject.client}</p>
			<p class="case-summary">{selectedProject.summary}</p>

			<div class="case-cols">
				<div class="case-box">
					<h4>The Challenge</h4>
					<p>{selectedProject.caseStudyDetails.challenge}</p>
				</div>
				<div class="case-box" style:background-color="var(--cyan)">
					<h4>What We Hatched</h4>
					<p>{selectedProject.caseStudyDetails.outcome}</p>
				</div>
			</div>

			<div class="case-actions">
				<div class="case-tags">
					{#each selectedProject.tags as tag}
						<span class="nb-badge">{tag}</span>
					{/each}
				</div>

				{#if selectedProject.link}
					<a
						href={selectedProject.link}
						target="_blank"
						rel="noopener noreferrer"
						class="nb-btn modal-visit-btn"
					>
						Visit Project ↗
					</a>
				{/if}
			</div>
		</div>
	{/if}
</EggCrackModal>

<style>
	.page-shell {
		width: 100%;
		min-height: 100dvh;
	}

	.hero-playground {
		position: relative;
		width: 100%;
		min-height: 100dvh;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding: 5.5rem 1.5rem 3.5rem;
		overflow: hidden;
		background-color: var(--cyan);
		background-image: radial-gradient(rgba(20, 20, 20, 0.22) 1.6px, transparent 1.6px);
		background-size: 24px 24px;
		border-bottom: var(--border-ink);
	}

	.hero-topbar {
		position: absolute;
		top: 1.25rem;
		left: 1.5rem;
		right: 1.5rem;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		z-index: 20;
		pointer-events: none;
	}

	.coords-pill,
	.hero-nav {
		pointer-events: auto;
	}

	.hero-nav {
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}

	.nav-pill {
		padding: 0.38rem 0.85rem;
		border-radius: 999px;
		background-color: var(--cream);
		color: var(--ink);
		text-decoration: none;
		font-family: var(--font-mono);
		font-weight: 700;
		font-size: 0.78rem;
		box-shadow: 3px 3px 0px var(--ink);
	}

	.nav-pill:hover {
		background-color: var(--yellow);
	}

	/* Draggable Stickers */
	.stickers-layer {
		position: absolute;
		inset: 0;
		display: flex;
		align-items: center;
		justify-content: center;
		pointer-events: none;
		z-index: 15;
	}

	.sticker {
		position: absolute;
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		padding: 0.55rem 0.95rem;
		font-family: var(--font-mono);
		font-weight: 700;
		font-size: 0.85rem;
		border: var(--border-ink);
		box-shadow: 5px 5px 0px var(--ink);
		border-radius: 12px;
		user-select: none;
		touch-action: none;
		cursor: grab;
		pointer-events: auto;
		will-change: transform;
		transition: box-shadow 120ms ease;
	}

	.sticker:hover {
		box-shadow: 7px 7px 0px var(--ink);
	}

	.sticker.is-dragging {
		cursor: grabbing;
		z-index: 30;
		box-shadow: 10px 10px 0px var(--ink);
	}

	.sticker-icon {
		flex-shrink: 0;
	}

	/* Hero Centerpiece */
	.hero-center {
		position: relative;
		z-index: 10;
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
		max-width: 780px;
		gap: 1.5rem;
	}

	.hero-lockup {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: clamp(1rem, 3vw, 2.25rem);
		flex-wrap: wrap;
	}

	.cat-stage {
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.title-block {
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.brand-title {
		margin: 0;
		display: flex;
		align-items: center;
		justify-content: center;
		user-select: none;
	}

	.brand-typo-svg {
		display: block;
		width: clamp(160px, 21vw, 210px);
		height: auto;
		aspect-ratio: 321.27 / 296.67;
		filter: drop-shadow(4px 4px 0px rgba(255, 248, 231, 0.65));
		transform-origin: center;
		transition:
			transform 260ms cubic-bezier(0.22, 1.4, 0.36, 1),
			filter 200ms ease;
		cursor: pointer;
	}

	.brand-typo-svg:hover {
		transform: translate(-3px, -5px) rotate(-3.5deg) scale(1.05);
		filter: drop-shadow(7px 7px 0px #ffffff);
		animation: typo-jiggle 480ms cubic-bezier(0.22, 1.4, 0.36, 1);
	}

	.brand-typo-svg:active {
		transform: translate(2px, 2px) rotate(1deg) scale(0.97);
		filter: drop-shadow(2px 2px 0px var(--coral));
	}

	@keyframes typo-jiggle {
		0% {
			transform: translate(0, 0) rotate(0deg) scale(1);
		}
		35% {
			transform: translate(-4px, -7px) rotate(-5deg) scale(1.07);
		}
		65% {
			transform: translate(-2px, -4px) rotate(2deg) scale(1.04);
		}
		100% {
			transform: translate(-3px, -5px) rotate(-3.5deg) scale(1.05);
		}
	}

	.hero-tagline {
		margin: 0;
		max-width: 54ch;
		font-family: var(--font-body);
		font-weight: 600;
		font-size: clamp(1.05rem, 2vw, 1.25rem);
		line-height: 1.5;
		color: var(--ink);
		background-color: var(--cream);
		border: var(--border-ink);
		box-shadow: var(--shadow-hard);
		border-radius: 16px;
		padding: 0.95rem 1.35rem;
	}

	.hero-actions {
		display: flex;
		align-items: center;
		justify-content: center;
		margin-top: 0.25rem;
	}

	.cta-arrow {
		display: inline-block;
		transition: transform 150ms ease;
	}

	.cta-btn:hover .cta-arrow {
		transform: translateY(3px);
	}

	/* Case Study Modal Content */
	.case-study {
		display: flex;
		flex-direction: column;
		gap: 1.1rem;
	}

	.case-meta-row {
		display: flex;
		flex-wrap: wrap;
		gap: 0.55rem;
	}

	.case-title {
		margin: 0;
		font-family: var(--font-display);
		font-size: clamp(1.9rem, 4vw, 2.6rem);
		line-height: 1.05;
	}

	.case-client {
		margin: -0.5rem 0 0;
		font-family: var(--font-mono);
		font-weight: 700;
		font-size: 0.85rem;
		color: #444;
	}

	.case-summary {
		margin: 0;
		font-size: 1.06rem;
		line-height: 1.55;
		font-weight: 500;
	}

	.case-cols {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
		gap: 1rem;
	}

	.case-box {
		padding: 1.15rem;
		background-color: #fff;
		border: var(--border-ink);
		border-radius: 14px;
		box-shadow: 4px 4px 0px var(--ink);
	}

	.case-box h4 {
		margin: 0 0 0.45rem;
		font-family: var(--font-display);
		font-size: 1.15rem;
	}

	.case-box p {
		margin: 0;
		font-size: 0.95rem;
		line-height: 1.5;
	}

	.case-actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		padding-top: 0.35rem;
	}

	.case-tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.modal-visit-btn {
		padding: 0.65rem 1.25rem;
		font-size: 0.98rem;
		background-color: var(--yellow);
	}

	@media (max-width: 780px) {
		.coords-pill {
			display: none;
		}

		.sticker {
			font-size: 0.72rem;
			padding: 0.4rem 0.7rem;
		}
	}
</style>
