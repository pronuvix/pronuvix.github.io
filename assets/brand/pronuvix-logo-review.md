# Pronuvix logo concepts for review

This draft compares three company marks with the same Pronuvix lettering. The homepage mockups place Pronuvix in the company header and Zelunvo in the product hero. Explicit approval is required before adopting any concept or publishing a social asset.

![Three Pronuvix logo concepts with light, dark and monochrome samples, 16–32 px symbols, browser tabs, desktop and mobile homepage headers, and social cards.](pronuvix-logo-comparison.svg)

| Concept | Design | Lockup | Square symbol |
| --- | --- | --- | --- |
| Ascender | Refines the [previous proposal](pronuvix-logo-proposal.svg) with a wider P counter, a rising stroke inset from the canvas edge and a heavier wordmark. | [Ascender logo](pronuvix-ascender-logo.svg) | [Ascender symbol](pronuvix-ascender-symbol.svg) |
| Fold | Forms an angular X from a folded ribbon and a detached leg. | [Fold logo](pronuvix-fold-logo.svg) | [Fold symbol](pronuvix-fold-symbol.svg) |
| Aperture | Uses a round silhouette with a wide opening around a detached square. | [Aperture logo](pronuvix-aperture-logo.svg) | [Aperture symbol](pronuvix-aperture-symbol.svg) |

All assets are in `assets/brand/`. The standalone SVGs use the light palette. Their root `color` sets the primary shape and lettering, and root `fill` sets the accent.

## Context and accessibility

- View the [comparison sheet](pronuvix-logo-comparison.svg) at its native 1200 px width for the 1× samples. It shows the full lockup, light and dark 16 px browser tabs, desktop and 320 px homepage header mockups, and a social card at the 1200 × 630 aspect ratio.
- The standalone SVGs have an accessible title and description. In a future homepage implementation, use `alt=""` for a symbol next to the visible Pronuvix heading, or `alt="Pronuvix"` when the lockup alone carries the name. The favicon is supplementary to the browser tab title.
- Each symbol preserves its two shapes in one color. The lockup samples cover 24 and 32 px canvas heights, and the square symbol covers 16, 24 and 32 px.

| Palette | Primary | Accent | Background | Primary contrast | Accent contrast |
| --- | --- | --- | --- | ---: | ---: |
| Light | `#14284A` | `#007D73` | `#F6FAFF` | 13.99:1 | 4.79:1 |
| Dark | `#F6FAFF` | `#69DDC5` | `#14284A` | 13.99:1 | 8.90:1 |
| Monochrome | `#172033` | `#172033` | `#FFFFFF` | 16.27:1 | 16.27:1 |

## Small-size evidence

Raster checks with librsvg and Cairo covered 45 samples across the three palettes. All 27 symbol samples preserved two separate shapes at a 50% opacity threshold, with clear outside rows and columns. At 16 px the smaller shape retained 18 pixels for Ascender, 15 for Fold and 12 for Aperture. The 18 lockup samples preserved separate letter shapes and the dot above the i at 24 and 32 px. The rendered comparison sheet was visually reviewed at its native size. The homepage and social examples are design mockups.
