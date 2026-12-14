<script lang="ts">
	import { Spring } from 'svelte/motion';

	interface Props {
		size?: number;
		hatched?: boolean;
		onhatch?: (isHatched: boolean) => void;
	}

	let { size = 280, hatched = $bindable(false), onhatch }: Props = $props();

	let svgEl: SVGSVGElement | undefined = $state();
	let isBlinking = $state(false);
	let purrCount = $state(0);

	// Spring physics for the hatching eggshell & cat reveal
	const topLift = new Spring(0, { stiffness: 0.14, damping: 0.42 });
	const topTilt = new Spring(0, { stiffness: 0.14, damping: 0.42 });
	const bottomY = new Spring(0, { stiffness: 0.18, damping: 0.36 });
	const bottomTilt = new Spring(0, { stiffness: 0.18, damping: 0.36 });
	const catLift = new Spring(28, { stiffness: 0.15, damping: 0.45 });
	const catScale = new Spring(0.7, { stiffness: 0.16, damping: 0.44 });
	const catOpacity = new Spring(0, { stiffness: 0.25, damping: 0.7 });

	// Eye tracking springs (bounded to 4px radius)
	const eyeOffsetX = new Spring(0, { stiffness: 0.22, damping: 0.55 });
	const eyeOffsetY = new Spring(0, { stiffness: 0.22, damping: 0.55 });

	function triggerBlink(duration = 150) {
		isBlinking = true;
		setTimeout(() => {
			isBlinking = false;
		}, duration);
	}

	function triggerPurrBounce() {
		purrCount += 1;
		triggerBlink(160);

		// Playful bounce on the cat and bottom shell
		catLift.set(-10, { instant: false });
		catScale.set(1.08, { instant: false });
		bottomY.set(6, { instant: false });

		setTimeout(() => {
			catLift.target = 0;
			catScale.target = 1;
			bottomY.target = 0;
		}, 120);
	}

	function crackOpen() {
		hatched = true;
		onhatch?.(true);

		// Top shell tilts -22deg and lifts upward
		topTilt.target = -22;
		topLift.target = -34;

		// Bottom shell bounces down then settles
		bottomY.set(10, { instant: false });
		bottomTilt.set(4, { instant: false });
		setTimeout(() => {
			bottomY.target = 0;
			bottomTilt.target = 0;
		}, 110);

		// Cat springs out from the gap
		catOpacity.target = 1;
		catLift.target = -4;
		catScale.target = 1.04;
		setTimeout(() => {
			catLift.target = 0;
			catScale.target = 1;
		}, 180);

		setTimeout(() => triggerBlink(140), 380);
	}

	function handleClick() {
		if (!hatched) {
			crackOpen();
		} else {
			triggerPurrBounce();
		}
	}

	// Track cursor for eye movement once hatched
	$effect(() => {
		if (typeof window === 'undefined') return;

		function onPointerMove(e: PointerEvent) {
			if (!hatched || !svgEl) return;

			const rect = svgEl.getBoundingClientRect();
			const centerX = rect.left + rect.width / 2;
			const centerY = rect.top + rect.height * 0.54;

			const dx = e.clientX - centerX;
			const dy = e.clientY - centerY;
			const dist = Math.hypot(dx, dy) || 1;

			// Clamp within 4px bounding radius
			const maxRadius = 4;
			const strength = Math.min(dist / 160, 1) * maxRadius;

			eyeOffsetX.target = (dx / dist) * strength;
			eyeOffsetY.target = (dy / dist) * strength;
		}

		window.addEventListener('pointermove', onPointerMove, { passive: true });
		return () => window.removeEventListener('pointermove', onPointerMove);
	});

	// Periodic natural blinking when hatched
	$effect(() => {
		if (!hatched) return;

		const interval = setInterval(() => {
			if (Math.random() > 0.25) {
				triggerBlink(140);
			}
		}, 3400);

		return () => clearInterval(interval);
	});
</script>

<button
	type="button"
	class="hatching-cat-btn"
	class:is-idle={!hatched}
	class:is-hatched={hatched}
	data-cursor={hatched ? undefined : 'crack'}
	onclick={handleClick}
	aria-label={hatched
		? 'Pet the hatched cat for a purr bounce'
		: 'Click to crack open the Cat in the Egg'}
	style:--logo-size="{size}px"
>
	<svg
		bind:this={svgEl}
		viewBox="0 0 280 300"
		width={size}
		height={(size * 300) / 280}
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
		class="hatching-svg"
	>
		<!-- Clip path so cat stays inside egg bounds when closed -->
		<defs>
			<clipPath id="egg-interior-clip">
				<path
					d="M 42 40 L 238 40 L 238 162 L 216 146 L 197 162 L 178 146 L 159 162 L 140 146 L 121 162 L 102 146 L 83 162 L 64 146 L 42 162 Z"
				/>
			</clipPath>
		</defs>

		<!-- LAYER 1: Bottom Cream Eggshell (#FFF8E7) with 5-peak zigzag top edge -->
		<g
			transform="translate(0, {bottomY.current}) rotate({bottomTilt.current}, 140, 200)"
			class="bottom-shell"
		>
			<path
				d="M 45 162
				   L 64 146
				   L 83 162
				   L 102 146
				   L 121 162
				   L 140 146
				   L 159 162
				   L 178 146
				   L 197 162
				   L 216 146
				   L 235 162
				   C 235 224, 194 264, 140 264
				   C 86 264, 45 224, 45 162 Z"
				fill="#FFF8E7"
			/>
		</g>

		<!-- LAYER 2: Minimalist #141414 Line-Art Cat -->
		<g
			style:opacity={catOpacity.current}
			transform="translate(140, {158 + catLift.current}) scale({catScale.current}) translate(-140, -158)"
			class="cat-layer"
		>
			<!-- Pointed Ears & Forehead -->
			<path
				d="M 101 139 L 107 120 L 122 131 Q 140 125 158 131 L 173 120 L 179 139"
				stroke="#141414"
				stroke-width="6.5"
				stroke-linecap="round"
				stroke-linejoin="round"
			/>

			<!-- Left Curved Side Cheek -->
			<path
				d="M 88 142 C 65 145, 65 175, 88 178"
				stroke="#141414"
				stroke-width="6.5"
				stroke-linecap="round"
			/>

			<!-- Right Curved Side Cheek -->
			<path
				d="M 192 142 C 215 145, 215 175, 192 178"
				stroke="#141414"
				stroke-width="6.5"
				stroke-linecap="round"
			/>

			<!-- Horizontal Mouth Line -->
			<line
				x1="104"
				y1="160"
				x2="176"
				y2="160"
				stroke="#141414"
				stroke-width="6.5"
				stroke-linecap="round"
			/>

			<!-- Two Dot Eyes (follow cursor & blink) -->
			<g transform="translate({eyeOffsetX.current}, {eyeOffsetY.current})">
				<ellipse
					cx="91"
					cy="160"
					rx="4.6"
					ry={isBlinking ? 0.8 : 4.6}
					fill="#141414"
					class="cat-eye"
				/>
				<ellipse
					cx="189"
					cy="160"
					rx="4.6"
					ry={isBlinking ? 0.8 : 4.6}
					fill="#141414"
					class="cat-eye"
				/>
			</g>
		</g>

		<!-- LAYER 3: Top Cream Eggshell (#FFF8E7) with matching 5-peak zigzag bottom edge -->
		<g
			transform="translate(0, {topLift.current}) rotate({topTilt.current}, 70, 150)"
			class="top-shell"
		>
			<path
				d="M 45 162
				   C 47 94, 88 54, 140 54
				   C 192 54, 233 94, 235 162
				   L 216 146
				   L 197 162
				   L 178 146
				   L 159 162
				   L 140 146
				   L 121 162
				   L 102 146
				   L 83 162
				   L 64 146
				   L 45 162 Z"
				fill="#FFF8E7"
			/>
		</g>
	</svg>

	{#if !hatched}
		<span class="tap-hint" aria-hidden="true">tap to crack!</span>
	{:else if purrCount > 0}
		<span class="purr-hint" aria-hidden="true">purr ~</span>
	{/if}
</button>

<style>
	.hatching-cat-btn {
		position: relative;
		display: inline-flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		background: transparent;
		border: none;
		padding: 0;
		cursor: pointer;
		user-select: none;
		-webkit-tap-highlight-color: transparent;
		outline: none;
	}

	.hatching-cat-btn:focus-visible .hatching-svg {
		outline: 3px dashed var(--ink);
		outline-offset: 8px;
		border-radius: 24px;
	}

	.hatching-svg {
		display: block;
		width: var(--logo-size, 280px);
		height: auto;
		overflow: visible;
		filter: drop-shadow(0px 8px 0px rgba(20, 20, 20, 0.14));
		transition: filter 150ms ease;
	}

	.hatching-cat-btn:hover .hatching-svg {
		filter: drop-shadow(0px 12px 0px rgba(20, 20, 20, 0.18));
	}

	/* Gentle idle wobble to invite interaction before hatching */
	.is-idle .hatching-svg {
		animation: egg-wobble 2.8s ease-in-out infinite;
		transform-origin: 50% 72%;
	}

	.is-idle:hover .hatching-svg {
		animation: egg-wobble-eager 0.65s ease-in-out infinite;
	}

	.cat-eye {
		transition: ry 75ms ease-out;
	}

	.tap-hint,
	.purr-hint {
		margin-top: -8px;
		padding: 0.28rem 0.75rem;
		font-family: var(--font-mono);
		font-weight: 700;
		font-size: 0.75rem;
		letter-spacing: 0.04em;
		color: var(--ink);
		background-color: var(--yellow);
		border: 2.5px solid var(--ink);
		box-shadow: 3px 3px 0px var(--ink);
		border-radius: 999px;
		pointer-events: none;
	}

	.purr-hint {
		background-color: var(--coral);
		color: var(--cream);
		animation: pop-up 320ms cubic-bezier(0.22, 1, 0.36, 1);
	}

	@keyframes egg-wobble {
		0%,
		65%,
		100% {
			transform: rotate(0deg);
		}
		72% {
			transform: rotate(-3.5deg);
		}
		79% {
			transform: rotate(3.2deg);
		}
		86% {
			transform: rotate(-2deg);
		}
		93% {
			transform: rotate(1.2deg);
		}
	}

	@keyframes egg-wobble-eager {
		0%,
		100% {
			transform: rotate(0deg) scale(1.02);
		}
		25% {
			transform: rotate(-4.5deg) scale(1.02);
		}
		75% {
			transform: rotate(4.5deg) scale(1.02);
		}
	}

	@keyframes pop-up {
		0% {
			transform: translateY(6px) scale(0.85);
			opacity: 0;
		}
		100% {
			transform: translateY(0) scale(1);
			opacity: 1;
		}
	}
</style>
