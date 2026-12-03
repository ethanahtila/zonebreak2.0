# Map pools — 1.9.6

This release adds three-map pools for 3v3 Wipeout, 5v5 Knockout, 5v5 Soccer
and 5v5 Wipeout (12 new pool entries; 57 total). See PARTY-EVENTS.md for their
names and nine-day mode/map schedule. The original pools below retain five maps
each and their existing staggered rotations.

# Five-map rotation and soccer update — 1.8.3

Each original map family has five named, distinct layouts: 45 layouts including
Training. Solo/Duo Showdown share their five maps, as requested originally;
Mutation variants use their corresponding Knockout/Duel pools. Ranked samples
all five indices in each eligible competitive mode. Staggered daily rotation
continues, and Training now cycles through five layouts too.

| Mode / shared pool | Five maps |
|---|---|
| Zonebreak | Foundry Relay · Canal Junction · Switchyard Core · Reservoir Relay · Crossroads Works |
| Solo / Duo Showdown | Wildwood Expanse · Rustfall Basin · Ember Barrens · Shattered Orchard · Canyon Frontier |
| Hot Zone | Verdant Station · Signal Yard · Copper Commons · Founders Square · Splitwater Hub |
| Knockout / 3v3 Mutation Madness | Midnight Exchange · Glass Canyon · Iron Steps · Broken Aqueduct · Amber Crossing |
| Duels / Duel Mutation Madness | Copper Court · Lantern Pit · Twin Gates · Switchblade Court · Stone Arch |
| Gem Grab | Crystal Quarry · Amethyst Mine · Glimmer Hollow · Sapphire Works · Prospectors Cross |
| Bounty | Outlaw Flats · Starfall Ridge · Hunter’s Ledge · Dustline Outpost · Moonlit Crossfire |
| Soccer | Pitch Point · Riverside Pitch · Stadium Row · Switchback Cup · Corner Court |
| Training | Training Grounds · Cover Course · Canal Practice · Corner Lab · Range Circuit |

All five Zonebreak maps retain the three machinery consoles, two-second
warnings and 20-second terrain states. The complete set of eight terrain
combinations per map is path-tested. Canals and cover differ between layouts.
Showdown keeps its large 3240 × 2160 maps and power-cube boxes. Other maps
remain 1440 × 960. Map geometry is deterministic and generated only when used.
Terrain-buffer caps remain two maps on mobile and five on desktop.

## Soccer goal approaches and rolling

All five pitches have mirrored goal-front cover and routes around the top and
bottom. Standard cover destruction rules still apply, so wall-breaking remains
useful. Goal mouths, kickoff positions and goal respawn areas remain accessible.
Bots path around cover and only aim a clear ball-width lane for a goal shot.

Ball motion uses rolling deceleration (460 game units/s²), light speed-based
drag (0.4/s), lower-energy rebounds (55% normal velocity) and a ten-unit/s stop
threshold. Normal kicks begin at 820 units/s and roll about 500 unobstructed
units before stopping. Movement is subdivided to avoid tunneling through walls.
Carried/kicked ball anchors are clipped against terrain so an offset cannot
place the ball inside a nearby goal blocker. A kick uses its own short cooldown
rather than waiting for the catcher's weapon reload to finish.

## Super power shots — one teammate return only

While carrying, hold/aim/release the existing Super control (Q, right mouse or
mobile SUPER). A full Super is consumed to kick at 1150 units/s, for about 880
unobstructed units. The ball gets a visible orange/gold flame. It does no hit
damage and remains catchable normally; it does not pass through walls or goals.

A → B → C example:

1. A spends a Super and fires a flaming power shot.
2. Teammate B catches it. B has 1.5 seconds to use the normal attack/kick control
   for ONE powered return shot or pass. B needs no Super for that return.
3. C catches the returned shot. The power/flame is gone; C cannot extend it.

The original kicker recatching, an opponent catching, the 1.5-second timer
expiring, a free ball stopping or a goal all remove power. Spending a fresh
full Super can create a new shot and a new one-return allowance. A return does
not reset its allowance. Goal/reset clears every power field before kickoff.

The aimer previews the finite ball range instead of a character attack while
carrying. Super uses the longer preview; a caught live power shot also shows
its longer normal-kick preview. The HUD labels POWER SHOT and the receiver's
remaining return window. Previous mobile drag-to-aim/release-to-attack controls
are preserved. Flame animation is lightweight vector art, with no image assets
or additional network timer. Power ownership/return state is server-authoritative
within a match and synchronized through the existing snapshot protocol.
