<script lang="ts">
	import { Spring } from 'svelte/motion';

	interface Props {
		size?: number;
		hatched?: boolean;
		onhatch?: (isHatched: boolean) => void;
	}

	let { size = 260, hatched = $bindable(false), onhatch }: Props = $props();

	let svgEl: SVGSVGElement | undefined = $state();
	let isBlinking = $state(false);
	let purrCount = $state(0);

	// Whole unbroken egg visible before cracking
	const wholeEggOpacity = new Spring(1, { stiffness: 0.45, damping: 0.85 });

	// Cracked egg.svg shells & cat (hidden until cracked, then spring into exact egg.svg pose)
	const shellsOpacity = new Spring(0, { stiffness: 0.45, damping: 0.85 });
	const topY = new Spring(95, { stiffness: 0.14, damping: 0.44 });
	const topTilt = new Spring(0, { stiffness: 0.16, damping: 0.44 });
	const bottomY = new Spring(-20, { stiffness: 0.18, damping: 0.38 });

	const catY = new Spring(38, { stiffness: 0.15, damping: 0.46 });
	const catScale = new Spring(0.62, { stiffness: 0.16, damping: 0.45 });
	const catOpacity = new Spring(0, { stiffness: 0.25, damping: 0.75 });

	// Eye tracking springs (bounded to 5px radius in 345px viewBox)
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

		catY.set(-12, { instant: false });
		catScale.set(1.06, { instant: false });
		bottomY.set(10, { instant: false });
		topY.set(-10, { instant: false });

		setTimeout(() => {
			catY.target = 0;
			catScale.target = 1;
			bottomY.target = 0;
			topY.target = 0;
		}, 120);
	}

	function crackOpen() {
		hatched = true;
		onhatch?.(true);

		// Swap unbroken egg for the split egg.svg shells
		wholeEggOpacity.set(0, { instant: true });
		shellsOpacity.set(1, { instant: true });

		// Top shell springs up with a brief tilt kick, then settles into egg.svg pose
		topTilt.set(-16, { instant: false });
		topY.target = -14;
		setTimeout(() => {
			topTilt.target = 0;
			topY.target = 0;
		}, 170);

		// Bottom shell bounces down then settles to 0
		bottomY.set(12, { instant: false });
		setTimeout(() => {
			bottomY.target = 0;
		}, 120);

		// Cat pops out from inside into exact egg.svg position
		catOpacity.target = 1;
		catY.target = -6;
		catScale.target = 1.04;
		setTimeout(() => {
			catY.target = 0;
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
			const centerY = rect.top + rect.height * 0.5;

			const dx = e.clientX - centerX;
			const dy = e.clientY - centerY;
			const dist = Math.hypot(dx, dy) || 1;

			const maxRadius = 5;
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
		viewBox="0 0 345 338"
		width={size}
		height={(size * 338) / 345}
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
		class="hatching-svg"
	>
		<!-- CLOSED STATE: Smooth whole egg (slightly slimmer than full width) -->
		<path
			d="M 174.75,0 C 250,0, 317,112, 317,212 C 317,288, 252,337.21, 174.75,337.21 C 97,337.21, 32,288, 32,212 C 32,112, 99,0, 174.75,0 Z"
			fill="#fffce4"
			style:opacity={wholeEggOpacity.current}
			style:visibility={wholeEggOpacity.current < 0.02 ? 'hidden' : 'visible'}
		/>

		<!-- OPEN STATE: Exact static/egg.svg layers -->
		<g
			style:opacity={shellsOpacity.current}
			style:visibility={shellsOpacity.current < 0.02 ? 'hidden' : 'visible'}
		>
			<!-- LAYER 1: Bottom Cream Eggshell (#fffce4 from egg.svg) -->
			<g transform="translate(0, {bottomY.current})">
				<path
					d="M16.73,211.92c11.22,36.4,32.11,67.57,60.47,90.21,28.75,22.95,62.6,35.08,97.89,35.08s68.93-12.05,97.62-34.86c28.27-22.47,49.15-53.41,60.47-89.57l-38.49,27.71-39.72-28.59-39.71,28.59-39.72-28.59-39.71,28.59-39.72-28.59-39.71,28.59-39.69-28.57Z"
					fill="#fffce4"
				/>
			</g>

			<!-- LAYER 2: Minimalist #1a1a1a Line-Art Cat (exact paths from egg.svg) -->
			<g
				style:opacity={catOpacity.current}
				style:visibility={catOpacity.current < 0.02 ? 'hidden' : 'visible'}
				transform="translate(172.5, {150 + catY.current}) scale({catScale.current}) translate(-172.5, -150)"
			>
				<!-- Ears & Forehead -->
				<path
					d="M85.15,117.66l10.56-27.44,34.02,23.22c8.9-2.86,22.24-6.09,38.72-6.33,20.15-.29,36.13,4.03,45.76,7.39,8.8-8.09,17.59-16.18,26.39-24.28,6.94,8.3,13.88,16.61,20.82,24.91"
					stroke="#1a1a1a"
					stroke-width="13"
					stroke-linecap="round"
					stroke-linejoin="round"
				/>

				<!-- Left & Right C-Shaped Side Cheeks -->
				<path
					d="M56.52,126.15c-29.21-3.82-50.85,17.82-50,36,.72,15.35,17.64,31.8,41,33"
					stroke="#1a1a1a"
					stroke-width="13"
					stroke-linecap="round"
					stroke-linejoin="round"
				/>
				<path
					d="M288.47,126.53c29.21-3.82,50.85,17.82,50,36-.72,15.35-17.64,31.8-41,33"
					stroke="#1a1a1a"
					stroke-width="13"
					stroke-linecap="round"
					stroke-linejoin="round"
				/>

				<!-- Horizontal Mouth Line -->
				<line
					x1="81.6"
					y1="173.18"
					x2="256.03"
					y2="173.18"
					stroke="#1a1a1a"
					stroke-width="13"
					stroke-linecap="round"
				/>

				<!-- Two Dot Eyes (track cursor & blink) -->
				<g transform="translate({eyeOffsetX.current}, {eyeOffsetY.current})">
					<ellipse
						cx="59.91"
						cy="171.76"
						rx="7.39"
						ry={isBlinking ? 1.2 : 7.39}
						fill="#1a1a1a"
						class="cat-eye"
					/>
					<ellipse
						cx="279.52"
						cy="172.18"
						rx="7.39"
						ry={isBlinking ? 1.2 : 7.39}
						fill="#1a1a1a"
						class="cat-eye"
					/>
				</g>
			</g>

			<!-- LAYER 3: Top Cream Eggshell (#fffce4 from egg.svg) -->
			<g transform="translate(174.6, {topY.current}) rotate({topTilt.current}, 0, 50) translate(-174.6, 0)">
				<path
					d="M307.36,74.47l-41.55-22.52-46.53,18.08h-.02s-44.62-20.63-44.62-20.63l-44.98,20.6-46.86-18.09-40.95,22.04C63,29.67,115.85,0,174.75,0c55.29,0,106.18,28.75,132.61,74.47Z"
					fill="#fffce4"
				/>
			</g>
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
		width: var(--logo-size, 260px);
		height: auto;
		aspect-ratio: 345 / 338;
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
		bottom: -14px;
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
