export interface FireStormOptions {
	/** Which way the colors progress, e.g. "to right", "to bottom", "135deg". Default "to right". */
	direction?: string;
	/** Edge color. Any CSS color, including `var(--x)`, oklch() and alpha. Default "#ff0". */
	from?: string;
	/** Center color. Any CSS color. Default "#f00". */
	to?: string;
	/** Aliases for `from` and `to`, used when those are not given. */
	start?: string;
	end?: string;
	/** Number of strips (rounded, at least 1). Default 8. */
	steps?: number;
	/** How irregular the strips are: 0 is even and upright, 1 is wildly tilted. Default 0.6. */
	chaos?: number;
	/** Any string or number. The same seed always gives the same layout. Default: random each call. */
	seed?: string | number;
	/** An element, a CSS selector, or "body" for a fixed full-page background. Default "body". */
	target?: string | Element;
	/** Blur radius in px. Default 12. */
	smoothing?: number;
}

/**
 * Paints a seeded, blurred flame backdrop behind the target's content.
 * Returns a function that removes it and restores the target's styles.
 * Calling it again on the same target replaces the earlier background.
 * Throws on an invalid color or a missing target.
 */
export function fireStorm(options?: FireStormOptions): () => void;
