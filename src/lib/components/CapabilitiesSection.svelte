<script lang="ts">
	const TEAM_CATS = [
		{
			name: 'Mochi',
			role: 'Visual Identity & Illustration',
			bg: '#FFE600',
			earTilt: -6,
			accessory: 'glasses'
		},
		{
			name: 'Kuro',
			role: 'Creative Web & Shaders',
			bg: '#1CD4FF',
			earTilt: 4,
			accessory: 'headphones'
		},
		{
			name: 'Yuzu',
			role: 'Interactive Motion & Toys',
			bg: '#FF5E5B',
			earTilt: 0,
			accessory: 'beret'
		}
	];

	const TECH_STACK = ['SvelteKit', 'Three.js', 'GLSL', 'Figma', 'Matter.js'];
</script>

<section id="capabilities" class="capabilities-section" aria-label="Capabilities and Studio Info">
	<div class="cap-inner">
		<!-- Capabilities: What We Hatch -->
		<div class="cap-header">
			<span class="nb-badge" style:background-color="var(--yellow)">03 // CAPABILITIES</span>
			<h2 class="cap-title">What We Hatch</h2>
		</div>

		<div class="bento-grid">
			<!-- Card 1: Cream -->
			<article class="bento-card bento-wide nb-card" style:background-color="var(--cream)">
				<div class="bento-top">
					<span class="bento-num">01</span>
					<span class="nb-badge" style:background-color="var(--cyan)">IDENTITY</span>
				</div>
				<h3>Visual Identity</h3>
				<p>
					Unmistakable brand systems, custom display lettering, mascot design, and tactile
					print-to-digital art direction that refuses to blend into templates.
				</p>
				<ul class="bento-list">
					<li>Brand Systems &amp; Guidelines</li>
					<li>Custom Mascots &amp; SVG Iconography</li>
					<li>Packaging &amp; Risograph Print</li>
				</ul>
			</article>

			<!-- Card 2: Cyan -->
			<article class="bento-card nb-card" style:background-color="var(--cyan)">
				<div class="bento-top">
					<span class="bento-num">02</span>
					<span class="nb-badge" style:background-color="var(--yellow)">ENGINEERING</span>
				</div>
				<h3>Creative Web Dev</h3>
				<p>
					Snappy, accessible SvelteKit builds, WebGL canvases, and bespoke micro-sites crafted
					for 60fps delight.
				</p>
				<ul class="bento-list">
					<li>Svelte 5 &amp; TypeScript</li>
					<li>Custom Shaders &amp; Canvas 2D</li>
					<li>Zero-Bloat Performance</li>
				</ul>
			</article>

			<!-- Card 3: Cyan -->
			<article class="bento-card nb-card" style:background-color="var(--cyan)">
				<div class="bento-top">
					<span class="bento-num">03</span>
					<span class="nb-badge" style:background-color="var(--coral); color: var(--cream)">
						PLAY
					</span>
				</div>
				<h3>Interactive Motion</h3>
				<p>
					Spring-physics UI, cursor-reactive typography, and playable brand toys that turn
					visitors into participants.
				</p>
				<ul class="bento-list">
					<li>Spring &amp; 2D Physics Toys</li>
					<li>Choreographed Page Transitions</li>
					<li>Audio-Reactive Experiments</li>
				</ul>
			</article>

			<!-- Card 4: Cream -->
			<article class="bento-card bento-wide nb-card" style:background-color="var(--cream)">
				<div class="bento-top">
					<span class="bento-num">04</span>
					<span class="nb-badge" style:background-color="var(--yellow)">STUDIO ETHOS</span>
				</div>
				<h3>Design + Code Under One Shell</h3>
				<p>
					No handoff friction. The same hands sketching the character vectors write the spring
					physics and GLSL shaders—so every pixel ships with its intended bounce.
				</p>
			</article>
		</div>

		<!-- Studio Info: Inside the Egg -->
		<div class="inside-egg nb-card">
			<div class="inside-head">
				<span class="nb-badge" style:background-color="var(--cyan)">INSIDE THE EGG</span>
				<h3>Meet the Studio Cats &amp; Daily Toolkit</h3>
			</div>

			<div class="team-strip">
				{#each TEAM_CATS as cat}
					<div class="cat-profile">
						<div class="cat-avatar" style:background-color={cat.bg}>
							<svg viewBox="0 0 100 100" width="76" height="76" fill="none" aria-hidden="true">
								<g transform="rotate({cat.earTilt} 50 50)">
									<!-- Cat silhouette -->
									<path
										d="M25 44 L30 22 L42 35 Q50 32 58 35 L70 22 L75 44"
										stroke="#141414"
										stroke-width="4.5"
										stroke-linecap="round"
										stroke-linejoin="round"
										fill="#FFF8E7"
									/>
									<path
										d="M22 46 C12 48, 12 68, 24 70 L76 70 C88 68, 88 48, 78 46"
										stroke="#141414"
										stroke-width="4.5"
										stroke-linecap="round"
										fill="#FFF8E7"
									/>
									<line x1="34" y1="56" x2="66" y2="56" stroke="#141414" stroke-width="4" stroke-linecap="round" />
									<circle cx="28" cy="56" r="2.8" fill="#141414" />
									<circle cx="72" cy="56" r="2.8" fill="#141414" />

									{#if cat.accessory === 'glasses'}
										<rect x="21" y="49" width="14" height="12" rx="3" stroke="#141414" stroke-width="2.5" />
										<rect x="65" y="49" width="14" height="12" rx="3" stroke="#141414" stroke-width="2.5" />
										<line x1="35" y1="54" x2="65" y2="54" stroke="#141414" stroke-width="2" />
									{:else if cat.accessory === 'headphones'}
										<path d="M18 52 C18 22, 82 22, 82 52" stroke="#141414" stroke-width="3.5" stroke-linecap="round" />
										<rect x="13" y="48" width="7" height="14" rx="3" fill="#FF5E5B" stroke="#141414" stroke-width="2" />
										<rect x="80" y="48" width="7" height="14" rx="3" fill="#FF5E5B" stroke="#141414" stroke-width="2" />
									{:else}
										<ellipse cx="52" cy="28" rx="18" ry="6" fill="#FFE600" stroke="#141414" stroke-width="2.5" transform="rotate(-10 52 28)" />
									{/if}
								</g>
							</svg>
						</div>
						<div class="cat-meta">
							<strong>{cat.name}</strong>
							<span>{cat.role}</span>
						</div>
					</div>
				{/each}
			</div>

			<div class="stack-strip" aria-label="Studio Tech Stack">
				<span class="stack-label">STACK //</span>
				{#each TECH_STACK as tool}
					<span class="stack-badge nb-interactive">{tool}</span>
				{/each}
			</div>
		</div>
	</div>
</section>

<style>
	.capabilities-section {
		padding: 5.5rem 1.5rem;
		background-color: var(--cream);
		border-bottom: var(--border-ink);
	}

	.cap-inner {
		max-width: 1180px;
		margin: 0 auto;
		display: flex;
		flex-direction: column;
		gap: 2.75rem;
	}

	.cap-header {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 0.75rem;
	}

	.cap-title {
		margin: 0;
		font-family: var(--font-display);
		font-weight: 700;
		font-size: clamp(2.4rem, 5vw, 3.6rem);
		line-height: 1;
	}

	/* Bento Grid */
	.bento-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 1.5rem;
	}

	.bento-card {
		padding: 1.75rem;
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
	}

	.bento-wide {
		grid-column: span 2;
	}

	.bento-top {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.bento-num {
		font-family: var(--font-mono);
		font-weight: 700;
		font-size: 1.1rem;
	}

	.bento-card h3 {
		margin: 0;
		font-family: var(--font-display);
		font-weight: 700;
		font-size: 1.65rem;
	}

	.bento-card p {
		margin: 0;
		font-size: 1rem;
		line-height: 1.55;
		font-weight: 500;
	}

	.bento-list {
		margin: 0.25rem 0 0;
		padding-left: 1.2rem;
		font-family: var(--font-mono);
		font-size: 0.82rem;
		font-weight: 700;
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
	}

	/* Inside the Egg Strip */
	.inside-egg {
		padding: 2rem;
		background-color: var(--cream);
		display: flex;
		flex-direction: column;
		gap: 1.75rem;
	}

	.inside-head {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 0.6rem;
	}

	.inside-head h3 {
		margin: 0;
		font-family: var(--font-display);
		font-size: 1.75rem;
		font-weight: 700;
	}

	.team-strip {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
		gap: 1.25rem;
	}

	.cat-profile {
		display: flex;
		align-items: center;
		gap: 1rem;
		padding: 0.85rem;
		border: var(--border-ink);
		border-radius: 14px;
		background-color: #fff;
		box-shadow: 4px 4px 0px var(--ink);
	}

	.cat-avatar {
		width: 78px;
		height: 78px;
		flex-shrink: 0;
		border: 2.5px solid var(--ink);
		border-radius: 12px;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.cat-meta {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.cat-meta strong {
		font-family: var(--font-display);
		font-size: 1.2rem;
	}

	.cat-meta span {
		font-family: var(--font-mono);
		font-size: 0.76rem;
		font-weight: 700;
		color: #444;
	}

	.stack-strip {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.65rem;
		padding-top: 0.5rem;
		border-top: 2px dashed rgba(20, 20, 20, 0.25);
	}

	.stack-label {
		font-family: var(--font-mono);
		font-weight: 700;
		font-size: 0.82rem;
		margin-right: 0.25rem;
	}

	.stack-badge {
		padding: 0.4rem 0.9rem;
		border-radius: 999px;
		background-color: var(--yellow);
		font-family: var(--font-mono);
		font-weight: 700;
		font-size: 0.82rem;
		box-shadow: 3px 3px 0px var(--ink);
	}

	@media (max-width: 860px) {
		.bento-grid {
			grid-template-columns: 1fr;
		}

		.bento-wide {
			grid-column: span 1;
		}
	}
</style>
