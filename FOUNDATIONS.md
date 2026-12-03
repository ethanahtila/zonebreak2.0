# Foundations — first released Super Powers machine (1.8.2)

Shop → Super Powers opens Foundations. It contains exactly Abutment, Brickwork,
Cobble and Dovetail: 36 outcomes, one for each of their four gadgets, four
passives and hypercharge basic-attack upgrade. The other 21 machines are closed.
This follows the requested reverse projected-rank order, from quad 22 toward 1.

Each spin costs 1,000 Zones and selects uniformly from the remaining unowned
powers. No duplicates; after 36 purchases the button is disabled without a cost.
The four fighter percentages reflect their remaining outcome counts, rather
than pretending every fighter stays at 25% after powers are removed.

All 36 outcomes are in the pool even if their fighter/base ability is locked.
Ownership is permanent in the existing browser profile. An owned power becomes
usable only with its required fighter, purchased level-eligible base ability
and matching equipped gadget or passive. The H power requires purchased
hypercharge at base level 20 and only adds damage during active hypercharge.
The effect follows the player's own loadout in Ranked and teammate swaps.
Mutation Madness has no Super Power effects in this release.

Only the matching equipped gadget and passive upgrades operate, plus H during
hypercharge. Other owned upgrades wait for their base ability to be equipped.
The fighter build shows owned upgrades without displaying quad membership.
Machine pages show the fixed pool, precise effects, ownership and last unlock.

Unlock and deduction are saved synchronously before the reveal. Transactions
are idempotent; save failure rolls back both balance and ownership. This is
still the game's browser-local progression model, not a new secure account
service. Keep the same site origin/browser storage to retain progress.

# Implementation boundaries

powers.js contains just the 36 released definitions and their runtime hooks.
The entire 792-power future catalog is not loaded into the browser. Server
loadouts sanitize IDs to the selected fighter. Ranked sends a nine-bit mask.
Snapshots omit per-attack power budget history; there is no new network timer.

Follow-up damage shares a 25%-of-base-attack budget per enemy and activation.
It cannot trigger charge, lifesteal, reflection, kill-ammo or more power damage.
Added healing is at most 150 per recipient/trigger; ammo at most 0.25 per
activation. Numeric shields refresh to the larger amount, never stack. Short
follow-ups remain finite. New slows/speeds do not add to stronger base effects.
Death/respawn clears transient buffs and shields, retaining permanent ownership.
H follow-ups stop damaging when hypercharge expires. Construction collision,
placement clearance, route safety and warnings remain enforced.

Brickwork G1 uses 8% shorter next-course recovery instead of shortening impact
warnings, preserving the catalog's warning safeguard. Other authored effects
follow the Foundations definitions in powers.js. Dovetail's forward/backward
rakes now also alternate when an explicit guide angle is transmitted; the old
guide override had prevented the backward phase.

# Trophy Road changes in the same update

Through 5,000: 25 trophies per stop. After 5,000: 50. After 10,000: 100.
After 20,000: 200, through the existing 1,000,000 end (5,300 stops total).
Zones pay 50 at 200, 1,200, 2,200 and each subsequent +1,000 milestone.
Mode/common-starter unlocks, Ranked at 1,000 and Legendary lootboxes at each
later 1,000 remain. Other rewards keep their seeded identity at retained stops.

Old profiles convert their claimed reward count through the old trophy position
into the new count. Existing coins, credits, fighters and lootboxes are retained.
Previously passed Zone stops backfill once; other claimed rewards do not repeat.
The roadEdition field prevents migration or backfill from repeating on reload.
