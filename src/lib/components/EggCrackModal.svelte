<script lang="ts">
	import { Spring } from 'svelte/motion';
	import type { Snippet } from 'svelte';
	import { eggCrackWipe } from '../transitions/eggCrack';

	interface Props {
		open: boolean;
		onclose: () => void;
		title?: string;
		children: Snippet;
	}

	let { open = $bindable(false), onclose, title = 'Case Study', children }: Props = $props();

	// Two #FFF8E7 zigzag panels that snap shut from top & bottom, then crack open
	let showContent = $state(false);
	const topPanelY = new Spring(-110, { stiffness: 0.22, damping: 0.68 });
	const bottomPanelY = new Spring(110, { stiffness: 0.22, damping: 0.68 });

	$effect(() => {
		if (!open) {
			showContent = false;
			topPanelY.set(-110, { instant: true });
			bottomPanelY.set(110, { instant: true });
			return;
		}

		// Step 1: Snap shut from top & bottom
		topPanelY.target = 0;
		bottomPanelY.target = 0;

		// Step 2: Reveal content & crack open
		const t1 = setTimeout(() => {
			showContent = true;
			topPanelY.target = -110;
			bottomPanelY.target = 110;
		}, 240);

		return () => clearTimeout(t1);
	});

	function handleKeydown(e: KeyboardEvent) {
		if (open && e.key === 'Escape') {
			onclose();
		}
	}
</script>

<svelte:window onkeydown={handleKeydown} />

{#if open}
	<div
		class="egg-modal-backdrop"
		role="dialog"
		aria-modal="true"
		aria-label={title}
	>
		<!-- Clickable backdrop -->
		<button
			type="button"
			class="backdrop-hit"
			onclick={onclose}
			aria-label="Close modal"
		></button>

		<!-- Modal Container -->
		{#if showContent}
			<div class="egg-modal-card nb-card" transition:eggCrackWipe={{ duration: 360 }}>
				<button
					type="button"
					class="modal-close nb-interactive"
					onclick={onclose}
					aria-label="Close case study"
				>
					✕
				</button>
				<div class="egg-modal-body">
					{@render children()}
				</div>
			</div>
		{/if}

		<!-- Two Warm Cream (#FFF8E7) 5-Peak Zigzag Wipe Panels -->
		<div class="wipe-overlay" aria-hidden="true">
			<!-- Top Panel -->
			<div
				class="wipe-panel wipe-top"
				style:transform="translateY({topPanelY.current}%)"
			>
				<svg viewBox="0 0 1000 80" preserveAspectRatio="none" class="zigzag-edge zigzag-bottom">
					<path
						d="M0,0 L1000,0 L1000,20 L900,72 L800,20 L700,72 L600,20 L500,72 L400,20 L300,72 L200,20 L100,72 L0,20 Z"
						fill="#FFF8E7"
					/>
					<polyline
						points="0,20 100,72 200,20 300,72 400,20 500,72 600,20 700,72 800,20 900,72 1000,20"
						fill="none"
						stroke="#141414"
						stroke-width="6"
						stroke-linejoin="miter"
					/>
				</svg>
			</div>

			<!-- Bottom Panel -->
			<div
				class="wipe-panel wipe-bottom"
				style:transform="translateY({bottomPanelY.current}%)"
			>
				<svg viewBox="0 0 1000 80" preserveAspectRatio="none" class="zigzag-edge zigzag-top">
					<path
						d="M0,80 L0,20 L100,72 L200,20 L300,72 L400,20 L500,72 L600,20 L700,72 L800,20 L900,72 L1000,20 L1000,80 Z"
						fill="#FFF8E7"
					/>
					<polyline
						points="0,20 100,72 200,20 300,72 400,20 500,72 600,20 700,72 800,20 900,72 1000,20"
						fill="none"
						stroke="#141414"
						stroke-width="6"
						stroke-linejoin="miter"
					/>
				</svg>
			</div>
		</div>
	</div>
{/if}

<style>
	.egg-modal-backdrop {
		position: fixed;
		inset: 0;
		z-index: 100;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 1.5rem;
		background-color: rgba(20, 20, 20, 0.55);
		backdrop-filter: blur(3px);
	}

	.backdrop-hit {
		position: absolute;
		inset: 0;
		background: transparent;
		border: none;
		cursor: pointer;
	}

	.egg-modal-card {
		position: relative;
		z-index: 102;
		width: 100%;
		max-width: 780px;
		max-height: 88dvh;
		overflow-y: auto;
		scrollbar-width: none;
		-ms-overflow-style: none;
		background-color: var(--cream);
		padding: 2rem;
	}

	.egg-modal-card::-webkit-scrollbar {
		display: none;
	}

	.modal-close {
		position: sticky;
		top: 0;
		float: right;
		z-index: 10;
		width: 42px;
		height: 42px;
		border-radius: 50%;
		background-color: var(--coral);
		color: var(--cream);
		font-family: var(--font-mono);
		font-weight: 700;
		font-size: 1.1rem;
		display: inline-flex;
		align-items: center;
		justify-content: center;
	}

	.egg-modal-body {
		clear: both;
	}

	/* Zigzag Wipe Overlay */
	.wipe-overlay {
		position: fixed;
		inset: 0;
		z-index: 110;
		pointer-events: none;
		overflow: hidden;
	}

	.wipe-panel {
		position: absolute;
		left: 0;
		right: 0;
		height: 54vh;
		background-color: var(--cream);
		will-change: transform;
	}

	.wipe-top {
		top: 0;
	}

	.wipe-bottom {
		bottom: 0;
	}

	.zigzag-edge {
		position: absolute;
		left: 0;
		width: 100%;
		height: 64px;
		display: block;
	}

	.zigzag-bottom {
		bottom: -58px;
	}

	.zigzag-top {
		top: -58px;
	}
</style>
