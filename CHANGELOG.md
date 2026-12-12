# Changelog

## 1.0.0

First npm release. Includes CubicGradient 6.1.1 and FireStorm 7.0.1.

- Minified builds, TypeScript types and an `exports` map.
- MIT license.

### CubicGradient 6.1

- Colors can be hex, `rgb()`/`rgba()`, `hsl()`/`hsla()` or, in a browser, a CSS color name. Anything else throws an error that names the option, instead of producing `#NaN`.
- `currentcolor` and a non-numeric `power` throw.
- Linear gradients (and two identical colors) now get evenly spaced stops, with no repeated stops at 0%.

### FireStorm 7

- Rewritten: one SVG of polygons with a single CSS blur, instead of one blurred layer per strip.
- Accepts any CSS color, including `var(--x)` and `oklch()`.
- `target: 'body'` now works when called more than once.
- The outer strips extend past the edges, so a steep tilt cannot leave a gap.
