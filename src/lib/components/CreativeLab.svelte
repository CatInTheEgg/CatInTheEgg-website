<script lang="ts">
	// Toggle states for "View Snippet" drawers
	let openSnippets = $state<Record<string, boolean>>({
		wave: false,
		pattern: false,
		physics: false
	});

	function toggleSnippet(key: string) {
		openSnippets[key] = !openSnippets[key];
	}

	// =========================================================================
	// EXPERIMENT 1: Kinetic Wave Typography (Canvas)
	// =========================================================================
	let waveCanvas: HTMLCanvasElement | undefined = $state();
	let waveVelocity = $state(0);

	$effect(() => {
		if (!waveCanvas) return;
		const ctx = waveCanvas.getContext('2d');
		if (!ctx) return;

		let rafId = 0;
		let time = 0;
		let pointerX = -999;
		let pointerY = -999;
		let lastX = 0;
		let lastY = 0;
		let vel = 0;

		const text = 'CAT•IN•EGG';

		const onMove = (e: PointerEvent) => {
			if (!waveCanvas) return;
			const rect = waveCanvas.getBoundingClientRect();
			const x = e.clientX - rect.left;
			const y = e.clientY - rect.top;
			const speed = Math.hypot(x - lastX, y - lastY);
			vel = Math.min(vel + speed * 0.35, 28);
			waveVelocity = Math.round(vel);
			pointerX = x;
			pointerY = y;
			lastX = x;
			lastY = y;
		};

		const onLeave = () => {
			pointerX = -999;
			pointerY = -999;
		};

		waveCanvas.addEventListener('pointermove', onMove, { passive: true });
		waveCanvas.addEventListener('pointerleave', onLeave);

		const render = () => {
			if (!waveCanvas) return;
			const w = waveCanvas.width;
			const h = waveCanvas.height;
			time += 0.045;
			vel *= 0.92;
			if (vel < 0.2) waveVelocity = 0;

			ctx.fillStyle = '#FFF8E7';
			ctx.fillRect(0, 0, w, h);

			// Subtle grid lines
			ctx.strokeStyle = 'rgba(20, 20, 20, 0.08)';
			ctx.lineWidth = 1;
			for (let gx = 0; gx < w; gx += 24) {
				ctx.beginPath();
				ctx.moveTo(gx, 0);
				ctx.lineTo(gx, h);
				ctx.stroke();
			}

			const rows = 3;
			const cols = text.length;
			const cellW = w / (cols + 1);
			const rowGap = h / (rows + 1);

			ctx.textAlign = 'center';
			ctx.textBaseline = 'middle';
			ctx.font = '700 24px Fredoka, sans-serif';

			for (let r = 0; r < rows; r++) {
				for (let c = 0; c < cols; c++) {
					const baseX = cellW * (c + 1);
					const baseY = rowGap * (r + 1);
					const dist = Math.hypot(baseX - pointerX, baseY - pointerY);
					const proximity = Math.max(0, 1 - dist / 110);

					const waveY = Math.sin(time + c * 0.55 + r * 0.9) * (6 + vel * 0.55);
					const pushY = proximity * vel * (baseY < pointerY ? -1.1 : 1.1);
					const rot = Math.cos(time + c * 0.5) * 0.14 + proximity * 0.25;

					ctx.save();
					ctx.translate(baseX, baseY + waveY + pushY);
					ctx.rotate(rot);
					ctx.fillStyle = proximity > 0.25 ? '#FF5E5B' : '#141414';
					ctx.fillText(text[c], 0, 0);
					ctx.restore();
				}
			}

			rafId = requestAnimationFrame(render);
		};

		rafId = requestAnimationFrame(render);

		return () => {
			cancelAnimationFrame(rafId);
			waveCanvas?.removeEventListener('pointermove', onMove);
			waveCanvas?.removeEventListener('pointerleave', onLeave);
		};
	});

	// =========================================================================
	// EXPERIMENT 2: Generative Geometric Cat-Pattern Maker (SVG)
	// =========================================================================
	let patternSeed = $state(42);
	let paletteIndex = $state(0);

	const PALETTES = [
		{ name: 'Cyan Pop', bg: '#1CD4FF', shapes: ['#FFF8E7', '#FFE600', '#FF5E5B'] },
		{ name: 'Coral Heat', bg: '#FF5E5B', shapes: ['#FFF8E7', '#FFE600', '#1CD4FF'] },
		{ name: 'Acid Cream', bg: '#FFE600', shapes: ['#FFF8E7', '#1CD4FF', '#FF5E5B'] }
	];

	function seededRandom(seed: number) {
		let s = seed % 2147483647;
		if (s <= 0) s += 2147483646;
		return () => {
			s = (s * 16807) % 2147483647;
			return (s - 1) / 2147483646;
		};
	}

	const catCells = $derived.by(() => {
		const rand = seededRandom(patternSeed);
		const palette = PALETTES[paletteIndex];
		const cells = [];
		for (let i = 0; i < 12; i++) {
			const row = Math.floor(i / 4);
			const col = i % 4;
			const color = palette.shapes[Math.floor(rand() * palette.shapes.length)];
			const earHeight = 8 + Math.floor(rand() * 8);
			const tilt = Math.round((rand() - 0.5) * 14);
			const wideMouth = rand() > 0.45;
			cells.push({ id: i, x: col * 70 + 35, y: row * 68 + 38, color, earHeight, tilt, wideMouth });
		}
		return cells;
	});

	// =========================================================================
	// EXPERIMENT 3: Mini 2D Physics Toy with Bouncing Eggs (Canvas)
	// =========================================================================
	let physicsCanvas: HTMLCanvasElement | undefined = $state();
	let eggCount = $state(5);

	interface EggBody {
		x: number;
		y: number;
		vx: number;
		vy: number;
		r: number;
		rot: number;
		vrot: number;
		color: string;
	}

	let addEggTrigger: (() => void) | undefined = $state();
	let resetEggsTrigger: (() => void) | undefined = $state();

	$effect(() => {
		if (!physicsCanvas) return;
		const ctx = physicsCanvas.getContext('2d');
		if (!ctx) return;

		const colors = ['#FFF8E7', '#FFE600', '#FF5E5B', '#1CD4FF'];
		let bodies: EggBody[] = [];

		const spawnEgg = (x?: number, y?: number) => {
			if (!physicsCanvas) return;
			const r = 16 + Math.random() * 6;
			bodies.push({
				x: x ?? 40 + Math.random() * (physicsCanvas.width - 80),
				y: y ?? 30 + Math.random() * 40,
				vx: (Math.random() - 0.5) * 6,
				vy: (Math.random() - 0.5) * 2,
				r,
				rot: Math.random() * Math.PI,
				vrot: (Math.random() - 0.5) * 0.08,
				color: colors[bodies.length % colors.length]
			});
			if (bodies.length > 16) bodies.shift();
			eggCount = bodies.length;
		};

		const reset = () => {
			bodies = [];
			for (let i = 0; i < 5; i++) spawnEgg();
		};

		addEggTrigger = () => spawnEgg();
		resetEggsTrigger = reset;
		reset();

		const onCanvasClick = (e: MouseEvent) => {
			if (!physicsCanvas) return;
			const rect = physicsCanvas.getBoundingClientRect();
			const scaleX = physicsCanvas.width / rect.width;
			const scaleY = physicsCanvas.height / rect.height;
			spawnEgg((e.clientX - rect.left) * scaleX, (e.clientY - rect.top) * scaleY);
		};

		physicsCanvas.addEventListener('click', onCanvasClick);

		let rafId = 0;
		const gravity = 0.34;
		const bounce = 0.78;

		const step = () => {
			if (!physicsCanvas) return;
			const w = physicsCanvas.width;
			const h = physicsCanvas.height;

			ctx.fillStyle = '#FFF8E7';
			ctx.fillRect(0, 0, w, h);

			for (let i = 0; i < bodies.length; i++) {
				const b = bodies[i];
				b.vy += gravity;
				b.x += b.vx;
				b.y += b.vy;
				b.rot += b.vrot;

				// Wall collisions
				if (b.x - b.r < 0) {
					b.x = b.r;
					b.vx *= -bounce;
				} else if (b.x + b.r > w) {
					b.x = w - b.r;
					b.vx *= -bounce;
				}

				// Floor & ceiling
				if (b.y + b.r > h) {
					b.y = h - b.r;
					b.vy *= -bounce;
					b.vx *= 0.985;
					b.vrot = b.vx * 0.04;
				} else if (b.y - b.r < 0) {
					b.y = b.r;
					b.vy *= -bounce;
				}

				// Simple circle-circle egg collision
				for (let j = i + 1; j < bodies.length; j++) {
					const o = bodies[j];
					const dx = o.x - b.x;
					const dy = o.y - b.y;
					const dist = Math.hypot(dx, dy);
					const minDist = b.r + o.r;
					if (dist > 0 && dist < minDist) {
						const nx = dx / dist;
						const ny = dy / dist;
						const overlap = (minDist - dist) * 0.5;
						b.x -= nx * overlap;
						b.y -= ny * overlap;
						o.x += nx * overlap;
						o.y += ny * overlap;

						const dvx = b.vx - o.vx;
						const dvy = b.vy - o.vy;
						const dot = dvx * nx + dvy * ny;
						if (dot > 0) {
							b.vx -= dot * nx * bounce;
							b.vy -= dot * ny * bounce;
							o.vx += dot * nx * bounce;
							o.vy += dot * ny * bounce;
						}
					}
				}

				// Draw egg shape
				ctx.save();
				ctx.translate(b.x, b.y);
				ctx.rotate(b.rot);
				ctx.beginPath();
				ctx.ellipse(0, 0, b.r * 0.82, b.r * 1.05, 0, 0, Math.PI * 2);
				ctx.fillStyle = b.color;
				ctx.fill();
				ctx.lineWidth = 3;
				ctx.strokeStyle = '#141414';
				ctx.stroke();

				// Tiny zigzag crack detail
				ctx.beginPath();
				ctx.moveTo(-b.r * 0.55, 0);
				ctx.lineTo(-b.r * 0.2, -3);
				ctx.lineTo(b.r * 0.2, 3);
				ctx.lineTo(b.r * 0.55, 0);
				ctx.lineWidth = 2;
				ctx.stroke();
				ctx.restore();
			}

			rafId = requestAnimationFrame(step);
		};

		rafId = requestAnimationFrame(step);

		return () => {
			cancelAnimationFrame(rafId);
			physicsCanvas?.removeEventListener('click', onCanvasClick);
		};
	});

	const SNIPPETS = {
		wave: `const waveY = Math.sin(time + col * 0.55) * (6 + vel * 0.55);
const pushY = proximity * vel * (y < ptrY ? -1.1 : 1.1);
ctx.rotate(Math.cos(time + col * 0.5) * 0.14);`,
		pattern: `const cells = $derived.by(() => {
  const rand = seededRandom(patternSeed);
  return Array.from({ length: 12 }, (_, i) => ({
    earHeight: 8 + Math.floor(rand() * 8),
    tilt: Math.round((rand() - 0.5) * 14)
  }));
});`,
		physics: `b.vy += gravity;
if (b.y + b.r > height) {
  b.y = height - b.r;
  b.vy *= -restitution;
}`
	};
</script>

<section id="lab" class="lab-section" aria-label="Creative Coding Lab — The Playground">
	<div class="lab-inner">
		<div class="lab-header">
			<span class="nb-badge" style:background-color="var(--cream)">02 // CREATIVE CODING LAB</span>
			<h2 class="lab-title">The Playground</h2>
			<p class="lab-subtitle">
				Three live Canvas &amp; SVG micro-experiments. Move your cursor, shuffle seeds, click to
				drop eggs, and inspect the code snippets.
			</p>
		</div>

		<div class="lab-grid">
			<!-- Experiment 1: Kinetic Wave Typography -->
			<article class="lab-card nb-card">
				<div class="lab-card-head">
					<div>
						<span class="exp-num">EXP // 01</span>
						<h3>Kinetic Wave Type</h3>
					</div>
					<span class="nb-badge" style:background-color="var(--yellow)">
						vel: {waveVelocity}px
					</span>
				</div>

				<div class="canvas-frame">
					<canvas bind:this={waveCanvas} width="320" height="210" class="lab-canvas"></canvas>
				</div>

				<div class="lab-controls">
					<span class="hint-text">Move cursor across canvas</span>
					<button
						type="button"
						class="snippet-btn nb-interactive"
						onclick={() => toggleSnippet('wave')}
					>
						{openSnippets.wave ? 'Hide Snippet' : 'View Snippet'}
					</button>
				</div>

				{#if openSnippets.wave}
					<pre class="code-drawer"><code>{SNIPPETS.wave}</code></pre>
				{/if}
			</article>

			<!-- Experiment 2: Generative Geometric Cat-Pattern Maker -->
			<article class="lab-card nb-card">
				<div class="lab-card-head">
					<div>
						<span class="exp-num">EXP // 02</span>
						<h3>Cat-Pattern Maker</h3>
					</div>
					<span class="nb-badge" style:background-color="var(--cyan)">
						seed: #{patternSeed}
					</span>
				</div>

				<div
					class="canvas-frame"
					style:background-color={PALETTES[paletteIndex].bg}
				>
					<svg viewBox="0 0 280 210" class="lab-svg" aria-label="Generative geometric cat pattern">
						{#each catCells as cell (cell.id)}
							<g transform="translate({cell.x}, {cell.y}) rotate({cell.tilt})">
								<polygon
									points="-18,-8 -14,{-12 - cell.earHeight} -4,-10"
									fill={cell.color}
									stroke="#141414"
									stroke-width="2.5"
									stroke-linejoin="round"
								/>
								<polygon
									points="18,-8 14,{-12 - cell.earHeight} 4,-10"
									fill={cell.color}
									stroke="#141414"
									stroke-width="2.5"
									stroke-linejoin="round"
								/>
								<rect
									x="-20"
									y="-12"
									width="40"
									height="28"
									rx="12"
									fill={cell.color}
									stroke="#141414"
									stroke-width="2.5"
								/>
								<circle cx="-8" cy="2" r="2.4" fill="#141414" />
								<circle cx="8" cy="2" r="2.4" fill="#141414" />
								{#if cell.wideMouth}
									<line x1="-10" y1="7" x2="10" y2="7" stroke="#141414" stroke-width="2.5" stroke-linecap="round" />
								{:else}
									<circle cx="0" cy="7" r="2.2" fill="#FF5E5B" />
								{/if}
							</g>
						{/each}
					</svg>
				</div>

				<div class="lab-controls">
					<div class="btn-group">
						<button
							type="button"
							class="mini-btn nb-interactive"
							onclick={() => (patternSeed = Math.floor(Math.random() * 900) + 100)}
						>
							Shuffle
						</button>
						<button
							type="button"
							class="mini-btn nb-interactive"
							onclick={() => (paletteIndex = (paletteIndex + 1) % PALETTES.length)}
						>
							{PALETTES[paletteIndex].name}
						</button>
					</div>
					<button
						type="button"
						class="snippet-btn nb-interactive"
						onclick={() => toggleSnippet('pattern')}
					>
						{openSnippets.pattern ? 'Hide Snippet' : 'View Snippet'}
					</button>
				</div>

				{#if openSnippets.pattern}
					<pre class="code-drawer"><code>{SNIPPETS.pattern}</code></pre>
				{/if}
			</article>

			<!-- Experiment 3: Mini 2D Physics Bouncing Eggs -->
			<article class="lab-card nb-card">
				<div class="lab-card-head">
					<div>
						<span class="exp-num">EXP // 03</span>
						<h3>Bouncing Egg Physics</h3>
					</div>
					<span class="nb-badge" style:background-color="var(--coral); color: var(--cream)">
						eggs: {eggCount}
					</span>
				</div>

				<div class="canvas-frame">
					<canvas
						bind:this={physicsCanvas}
						width="320"
						height="210"
						class="lab-canvas is-clickable"
						title="Click anywhere to drop a new egg"
					></canvas>
				</div>

				<div class="lab-controls">
					<div class="btn-group">
						<button
							type="button"
							class="mini-btn nb-interactive"
							onclick={() => addEggTrigger?.()}
						>
							+ Egg
						</button>
						<button
							type="button"
							class="mini-btn nb-interactive"
							onclick={() => resetEggsTrigger?.()}
						>
							Reset
						</button>
					</div>
					<button
						type="button"
						class="snippet-btn nb-interactive"
						onclick={() => toggleSnippet('physics')}
					>
						{openSnippets.physics ? 'Hide Snippet' : 'View Snippet'}
					</button>
				</div>

				{#if openSnippets.physics}
					<pre class="code-drawer"><code>{SNIPPETS.physics}</code></pre>
				{/if}
			</article>
		</div>
	</div>
</section>

<style>
	.lab-section {
		padding: 5.5rem 1.5rem;
		background-color: var(--cyan);
		background-image: radial-gradient(rgba(20, 20, 20, 0.18) 1.5px, transparent 1.5px);
		background-size: 22px 22px;
		border-bottom: var(--border-ink);
	}

	.lab-inner {
		max-width: 1180px;
		margin: 0 auto;
		display: flex;
		flex-direction: column;
		gap: 2.75rem;
	}

	.lab-header {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 0.75rem;
	}

	.lab-title {
		margin: 0;
		font-family: var(--font-display);
		font-weight: 700;
		font-size: clamp(2.4rem, 5vw, 3.6rem);
		line-height: 1;
	}

	.lab-subtitle {
		margin: 0;
		max-width: 58ch;
		font-size: 1.06rem;
		font-weight: 600;
		line-height: 1.5;
	}

	.lab-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(310px, 1fr));
		gap: 1.75rem;
		align-items: start;
	}

	.lab-card {
		padding: 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 1rem;
		background-color: var(--cream);
	}

	.lab-card-head {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: 0.5rem;
	}

	.exp-num {
		font-family: var(--font-mono);
		font-weight: 700;
		font-size: 0.72rem;
		color: #555;
	}

	.lab-card-head h3 {
		margin: 0.15rem 0 0;
		font-family: var(--font-display);
		font-size: 1.35rem;
		font-weight: 700;
	}

	.canvas-frame {
		width: 100%;
		border: var(--border-ink);
		border-radius: 12px;
		overflow: hidden;
		background-color: var(--cream);
	}

	.lab-canvas,
	.lab-svg {
		display: block;
		width: 100%;
		height: auto;
	}

	.lab-canvas.is-clickable {
		cursor: crosshair;
	}

	.lab-controls {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.6rem;
		flex-wrap: wrap;
	}

	.btn-group {
		display: flex;
		gap: 0.45rem;
	}

	.hint-text {
		font-family: var(--font-mono);
		font-size: 0.76rem;
		font-weight: 700;
		color: #444;
	}

	.mini-btn,
	.snippet-btn {
		padding: 0.4rem 0.75rem;
		font-family: var(--font-mono);
		font-weight: 700;
		font-size: 0.76rem;
		border-radius: 8px;
		background-color: var(--yellow);
		color: var(--ink);
		box-shadow: 3px 3px 0px var(--ink);
	}

	.snippet-btn {
		background-color: var(--cream);
	}

	.code-drawer {
		margin: 0;
		padding: 0.9rem;
		background-color: var(--ink);
		color: var(--cream);
		border-radius: 10px;
		font-family: var(--font-mono);
		font-size: 0.74rem;
		line-height: 1.5;
		overflow-x: auto;
	}
</style>
