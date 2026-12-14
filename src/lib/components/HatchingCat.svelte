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
	const topLift = new Spring(0, { stiffness: 0.14, damping: 0.44 });
	const topTilt = new Spring(0, { stiffness: 0.14, damping: 0.44 });
	const bottomY = new Spring(0, { stiffness: 0.18, damping: 0.36 });
	const bottomTilt = new Spring(0, { stiffness: 0.18, damping: 0.36 });
	const seamOpacity = new Spring(1, { stiffness: 0.3, damping: 0.7 });

	// Cat starts completely hidden inside the egg
	const catLift = new Spring(30, { stiffness: 0.15, damping: 0.46 });
	const catScale = new Spring(0.65, { stiffness: 0.16, damping: 0.45 });
	const catOpacity = new Spring(0, { stiffness: 0.25, damping: 0.75 });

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

		catLift.set(-9, { instant: false });
		catScale.set(1.07, { instant: false });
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

		// Hide closed seam, lift top shell & tilt -20deg
		seamOpacity.target = 0;
		topTilt.target = -20;
		topLift.target = -42;

		// Grounded bottom shell spring bounce
		bottomY.set(9, { instant: false });
		bottomTilt.set(3.5, { instant: false });
		setTimeout(() => {
			bottomY.target = 0;
			bottomTilt.target = 0;
		}, 115);

		// Cat emerges smoothly from inside the gap
		catOpacity.target = 1;
		catLift.target = -3;
		catScale.target = 1.03;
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
			const centerY = rect.top + rect.height * 0.52;

			const dx = e.clientX - centerX;
			const dy = e.clientY - centerY;
			const dist = Math.hypot(dx, dy) || 1;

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
		<!-- LAYER 1: Bottom Cream Eggshell (#FFF8E7) with 5-peak zigzag top edge -->
		<g
			transform="translate(0, {bottomY.current}) rotate({bottomTilt.current}, 140, 205)"
			class="bottom-shell"
		>
			<path
				d="M 48 164
				   L 66.4 148
				   L 84.8 164
				   L 103.2 148
				   L 121.6 164
				   L 140 148
				   L 158.4 164
				   L 176.8 148
				   L 195.2 164
				   L 213.6 148
				   L 232 164
				   C 232 224, 192 264, 140 264
				   C 88 264, 48 224, 48 164 Z"
				fill="#FFF8E7"
			/>
		</g>

		<!-- LAYER 2: Minimalist #141414 Line-Art Cat (hidden inside until cracked) -->
		<g
			style:opacity={catOpacity.current}
			style:visibility={catOpacity.current < 0.02 ? 'hidden' : 'visible'}
			transform="translate(140, {146 + catLift.current}) scale({catScale.current}) translate(-140, -146)"
			class="cat-layer"
		>
			<!-- Pointed Ears & Curved Forehead -->
			<path
				d="M 96 128 L 103 107 L 120 119 Q 140 113 160 119 L 177 107 L 184 128"
				stroke="#141414"
				stroke-width="6.5"
				stroke-linecap="round"
				stroke-linejoin="round"
			/>

			<!-- Left C-Shaped Side Cheek extending slightly beyond egg contour -->
			<path
				d="M 74 126 C 38 130, 38 166, 74 170"
				stroke="#141414"
				stroke-width="6.5"
				stroke-linecap="round"
			/>

			<!-- Right C-Shaped Side Cheek extending slightly beyond egg contour -->
			<path
				d="M 206 126 C 242 130, 242 166, 206 170"
				stroke="#141414"
				stroke-width="6.5"
				stroke-linecap="round"
			/>

			<!-- Flat Straight Horizontal Mouth Line -->
			<line
				x1="92"
				y1="150"
				x2="188"
				y2="150"
				stroke="#141414"
				stroke-width="6.5"
				stroke-linecap="round"
			/>

			<!-- Two Dot Eyes (track cursor & blink) -->
			<g transform="translate({eyeOffsetX.current}, {eyeOffsetY.current})">
				<ellipse
					cx="77"
					cy="150"
					rx="4.6"
					ry={isBlinking ? 0.8 : 4.6}
					fill="#141414"
					class="cat-eye"
				/>
				<ellipse
					cx="203"
					cy="150"
					rx="4.6"
					ry={isBlinking ? 0.8 : 4.6}
					fill="#141414"
					class="cat-eye"
				/>
			</g>
		</g>

		<!-- LAYER 3: Top Cream Eggshell (#FFF8E7) with matching 5-peak zigzag bottom edge -->
		<g
			transform="translate(0, {topLift.current}) rotate({topTilt.current}, 72, 150)"
			class="top-shell"
		>
			<path
				d="M 48 164
				   C 50 96, 88 56, 140 56
				   C 192 56, 230 96, 232 164
				   L 213.6 148
				   L 195.2 164
				   L 176.8 148
				   L 158.4 164
				   L 140 148
				   L 121.6 164
				   L 103.2 148
				   L 84.8 164
				   L 66.4 148
				   L 48 164 Z"
				fill="#FFF8E7"
			/>
		</g>

		<!-- Subtle #141414 zigzag seam across the middle when closed -->
		<polyline
			points="48,164 66.4,148 84.8,164 103.2,148 121.6,164 140,148 158.4,164 176.8,148 195.2,164 213.6,148 232,164"
			fill="none"
			stroke="#141414"
			stroke-width="2.5"
			stroke-linecap="round"
			stroke-linejoin="round"
			style:opacity={seamOpacity.current * 0.28}
		/>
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
		aspect-ratio: 280 / 300;
		overflow: visible;
		filter: drop-shadow(0px 8px 0px rgba(20, 20, 20, 0.14));
		transition: filter 150ms ease;
	}

	.hatching-cat-btn:hover .hatching-svg {
		filter: drop-shadow(0px 12px 0px rgba(20, 20, 20, 0.18));
	}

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
		position: absolute;
		bottom: -6px;
		left: 50%;
		transform: translateX(-50%);
		white-space: nowrap;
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
		z-index: 5;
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
			transform: translate(-50%, 6px) scale(0.85);
			opacity: 0;
		}
		100% {
			transform: translate(-50%, 0) scale(1);
			opacity: 1;
		}
	}
</style>
