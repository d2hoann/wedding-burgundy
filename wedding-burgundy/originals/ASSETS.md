# Demo image assets

Created on 2026-10-19 with the built-in ImageGen tool. All people depicted are fictional adults. Replace these demo photographs with the couple's own photos before sharing a real invitation. Images are optimized to WebP for the website; original generated images remain in the local ImageGen output directory.

- `wedding-portrait.webp`: 1000px-wide editorial wedding portrait, approximately 85KB.
- `wedding-garden.webp`: 1000px-wide garden wedding portrait of the same fictional couple, approximately 175KB.
- `botanical-spray.webp`: 420px-wide transparent botanical decoration, approximately 107KB.
- `paper-grain.svg`: locally authored procedural paper grain; no third-party source assets.
- The original `couple.svg`, `photo-2.svg`, `photo-3.svg` remain available but are not used by the redesigned page.

## Watercolor garden theme (2026-12-24)

The page now uses these files. No third-party assets; nothing here comes from a new AI image run.

In `public/assets/decor/`:

- `branch-*` (cover foliage), `leaf-*`, `bud-*` and `bloom-*` (growing vine; flowers also on the cover), `meadow` (last section), `mask-photo` and `mask-wash` (watercolor edges used as CSS masks): drawn procedurally on canvas for this project.

In `public/assets/photos/` (one file per slot, so some demo files are identical copies):

- `couple`: `wedding-portrait.webp` with only the burgundy flowers recolored.
- `hero`, `album-01`: `wedding-garden.webp` with only the burgundy flowers recolored.
- `album-02`, `album-03`, `album-05`, `album-04`, `album-06`: crops of those two photos.

`wax-seal.webp`, `branch-long.webp`, `branch-short.webp`, `paper.webp` (drawn the same way), `spray-soft.webp` (`botanical-spray.webp` recolored to dusty rose) and `band.webp` (crop) were used by previous designs.

The other files in this `originals/` folder are kept as originals and are not published with the site.

## Background music

`public/assets/music.mp3`: Pachelbel, Canon in D (arr. Frank Hudson), United States Air Force Band, Strolling Strings, 2004. Public domain, no attribution required. Source: https://commons.wikimedia.org/wiki/File:Canon_(2004)_-_Strolling_Strings_-_United_States_Air_Force_Band.mp3 . Trimmed, softened, faded in and out, re-encoded to 96 kbps.

## Final prompts

### Wedding portrait — generate

Use case: photorealistic-natural. Asset type: portrait wedding invitation website photo, vertical 2:3 composition. Primary request: an elegant editorial wedding photograph of a fictional adult Vietnamese couple in their late twenties, bride wearing a simple ivory satin wedding dress and a fine translucent veil, groom in a classic black tuxedo and white shirt. They stand close, gently smiling at one another, bride holding a small bouquet of deep burgundy flowers and cream roses. Three-quarter body framing with breathing room above their heads. Soft warm window light, cream Parisian studio wall with subtle molding, analog film grain, restrained warm ivory and burgundy colors. Natural realistic faces and hands, luxury wedding editorial. No text, no watermark, no collage, no border. This is fictional demo imagery.

### Botanical decoration — generate with transparent background

Use case: illustration-story. Asset type: transparent botanical corner decoration for a burgundy and ivory wedding invitation website. A single elegant asymmetric botanical spray, burgundy garden roses, small cream cosmos and ivory roses, delicate olive leaves, thin brown stems and tiny burgundy berries. Hand-painted antique botanical watercolor, natural finely detailed translucent petals, understated vintage wedding stationery mood. Arrangement curves diagonally from lower left toward upper right, tall narrow composition, plenty of transparent negative space. The entire bouquet fully contained, no cut-off leaves. No text, no frame, no vase, no shadow, no background, genuinely transparent background.

### Garden photograph — edit, using the wedding portrait as reference

Use case: identity-preserve. Asset type: wedding album photograph for a demo website. Use the attached wedding photo as identity and wardrobe reference. Preserve the same fictional adult Vietnamese bride and groom, their faces, black tuxedo and ivory satin dress. Create a different natural wedding editorial photograph: the couple walking hand in hand through a sunlit European-style garden courtyard, bride smiling gently at groom, white flowers and pale stone architecture, full-length portrait, warm ivory colors, soft romantic afternoon light, fine film grain. This is a single photograph, no collage, no frames, no text, no watermark.
