import { cubicInOut } from 'svelte/easing';
import type { TransitionConfig } from 'svelte/transition';

export interface EggCrackParams {
	duration?: number;
	delay?: number;
	easing?: (t: number) => number;
}

/**
 * Custom Svelte transition that reveals or hides an element using a 5-peak
 * zigzag split from the horizontal center, evoking a cracking eggshell.
 */
export function eggCrackWipe(
	_node: Element,
	{ duration = 420, delay = 0, easing = cubicInOut }: EggCrackParams = {}
): TransitionConfig {
	return {
		duration,
		delay,
		easing,
		css: (t) => {
			// Gap expands from 50% (closed) to 0%/100% (open)
			const topY = 50 * (1 - t);
			const botY = 50 + 50 * t;
			const tooth = 4 * (1 - t);

			return `
				clip-path: polygon(
					0% ${topY}%,
					10% ${Math.max(0, topY - tooth)}%,
					20% ${topY}%,
					30% ${Math.max(0, topY - tooth)}%,
					40% ${topY}%,
					50% ${Math.max(0, topY - tooth)}%,
					60% ${topY}%,
					70% ${Math.max(0, topY - tooth)}%,
					80% ${topY}%,
					90% ${Math.max(0, topY - tooth)}%,
					100% ${topY}%,
					100% ${botY}%,
					90% ${Math.min(100, botY + tooth)}%,
					80% ${botY}%,
					70% ${Math.min(100, botY + tooth)}%,
					60% ${botY}%,
					50% ${Math.min(100, botY + tooth)}%,
					40% ${botY}%,
					30% ${Math.min(100, botY + tooth)}%,
					20% ${botY}%,
					10% ${Math.min(100, botY + tooth)}%,
					0% ${botY}%
				);
				transform: scale(${0.94 + 0.06 * t});
				opacity: ${Math.min(1, t * 1.4)};
			`;
		}
	};
}
