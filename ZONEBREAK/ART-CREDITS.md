# Original ZONEBREAK currency and icon art — 1.8.0

Coins, Credits and Zones reward art was generated for this update with the
built-in image-generation tool, then resized to at most 384 × 384 pixels and
encoded as transparent WebP at quality 85. currency-art.js embeds all three
images (about 91 KB combined binary / 121 KB JavaScript). The standalone build
embeds that module as well. No network image host or sprite folder is required.

Art direction: original polished cartoon arena-game currency piles, 2.5D
hand-painted shading, dark blue outlines, bright readable silhouettes,
transparent background, no text, logos or watermark. Coins use warm gold and
a lightning emblem; Credits are cyan ticket stacks with diamond emblems;
Zones are violet open-center hexagonal tokens. These are original currency
designs and do not use Brawl Stars assets.

The 36 profile icons and eight frame variants are authored vector SVG in
icons.js. Each icon has its own drawn glyph and color palette. SVG is generated
from the fixed catalog, with no player-controlled markup or external resources.
Only short catalog IDs and frame IDs travel in multiplayer loadouts.

The selected-fighter queue preview reuses the existing original ArenaArt vector
renderer; no frame sequences or sprite downloads are added. Only an active
queue is animated, at no more than 15fps. Reduced motion uses one static frame.
