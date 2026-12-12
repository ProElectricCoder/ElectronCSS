export interface CubicGradientOptions {
	/** CSS gradient direction, e.g. "to bottom" or "135deg". Default "to right". */
	direction?: string;
	/** Starting color: hex (3/4/6/8 digit), rgb()/rgba(), hsl()/hsla(), or in a browser a CSS color name. Default "#000044". */
	start?: string;
	/** Ending color, same formats as `start`. Default "#00000000". */
	end?: string;
	/** Minimum number of stops (rounded, at least 2 in the output). Default 32. */
	steps?: number;
	/** Easing exponent: 1 is linear, above 1 starts slow, below 1 starts fast. Default 3. */
	power?: number;
}

export interface CubicGradientStop {
	/** Position along the gradient, 0 to 1. */
	t: number;
	/** Red, green, blue and alpha, each 0 to 255. */
	r: number;
	g: number;
	b: number;
	a: number;
}

export interface CubicGradientResult {
	/** The optimized stops. */
	stops: CubicGradientStop[];
	/** How many sample points were considered before pruning. */
	totalCandidates: number;
	/** The full `linear-gradient(...)` string. */
	css: string;
	/** Returns `css`, so the object can be used anywhere a string is expected. */
	toString(): string;
}

/**
 * Builds an eased `linear-gradient()` with the fewest stops that follow the curve.
 * Throws if a color or `power` is not supported.
 */
export function cubicGradient(options?: CubicGradientOptions): CubicGradientResult;
