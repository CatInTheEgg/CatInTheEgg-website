<script lang="ts">
	import { Spring } from 'svelte/motion';

	const pos = new Spring({ x: -100, y: -100 }, { stiffness: 0.28, damping: 0.65 });
	let visible = $state(false);
	let mode = $state<'default' | 'crack'>('default');
	let isPressed = $state(false);

	$effect(() => {
		if (typeof window === 'undefined') return;
		const isCoarse = window.matchMedia('(pointer: coarse)').matches;
		if (isCoarse) return;

		const onMove = (e: PointerEvent) => {
			visible = true;
			pos.target = { x: e.clientX, y: e.clientY };

			const target = e.target as HTMLElement | null;
			if (target?.closest('[data-cursor="crack"]')) {
				mode = 'crack';
			} else {
				mode = 'default';
			}
		};

		const onDown = () => (isPressed = true);
		const onUp = () => (isPressed = false);
		const onLeave = () => (visible = false);

		window.addEventListener('pointermove', onMove, { passive: true });
		window.addEventListener('pointerdown', onDown, { passive: true });
		window.addEventListener('pointerup', onUp, { passive: true });
		document.addEventListener('mouseleave', onLeave);

		return () => {
			window.removeEventListener('pointermove', onMove);
			window.removeEventListener('pointerdown', onDown);
			window.removeEventListener('pointerup', onUp);
			document.removeEventListener('mouseleave', onLeave);
		};
	});
</script>

{#if visible}
	<div
		class="cursor-follower"
		class:is-crack={mode === 'crack'}
		class:is-pressed={isPressed}
		style:transform="translate3d({pos.current.x}px, {pos.current.y}px, 0)"
		aria-hidden="true"
	>
		{#if mode === 'crack'}
			<span class="crack-label">CRACK!</span>
		{/if}
	</div>
{/if}

<style>
	.cursor-follower {
		position: fixed;
		top: 0;
		left: 0;
		z-index: 9999;
		pointer-events: none;
		width: 24px;
		height: 24px;
		margin-left: -12px;
		margin-top: -12px;
		border-radius: 999px;
		border: 2.5px solid var(--ink);
		background-color: rgba(255, 248, 231, 0.25);
		display: flex;
		align-items: center;
		justify-content: center;
		transition:
			width 140ms cubic-bezier(0.22, 1, 0.36, 1),
			height 140ms cubic-bezier(0.22, 1, 0.36, 1),
			margin 140ms cubic-bezier(0.22, 1, 0.36, 1),
			background-color 140ms ease,
			box-shadow 140ms ease;
	}

	.cursor-follower.is-pressed:not(.is-crack) {
		width: 16px;
		height: 16px;
		margin-left: -8px;
		margin-top: -8px;
		background-color: var(--yellow);
	}

	.cursor-follower.is-crack {
		width: 78px;
		height: 34px;
		margin-left: -39px;
		margin-top: -44px;
		background-color: var(--yellow);
		border: 3px solid var(--ink);
		box-shadow: 4px 4px 0px var(--ink);
		transform-origin: center;
	}

	.crack-label {
		font-family: var(--font-display);
		font-weight: 700;
		font-size: 0.85rem;
		letter-spacing: 0.04em;
		color: var(--ink);
	}

	@media (pointer: coarse) {
		.cursor-follower {
			display: none;
		}
	}
</style>
