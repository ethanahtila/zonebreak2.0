# Super Powers — future feature design

Status: design only. Super Powers, Bling and machines are not enabled in 1.7.7. Fixed quad membership and cosmetic attack motifs are implemented separately; see QUADS.md. Build it only when requested.

## Requested behavior

Bling is a new currency used for a machine with a wheel featuring exactly four fixed fighters. A spin unlocks a fighter-specific Super Power for one gadget, passive or hypercharge. Every gadget and every passive needs its own distinct authored boost; changing a name or color does not count. More possible outcomes make a particular desired boost harder to obtain.

A gadget Super Power adds a brief useful effect when that gadget activates, such as a short slow. A passive Super Power adds a distinct secondary benefit to that passive. A hypercharge Super Power modifies the fighter's main attack only while hypercharge is active; it stops immediately when hypercharge ends. It does not permanently alter the basic attack.

When a fighter owns a Super Power and has hypercharge ready but inactive, use a whitish-purple ready ring. During active hypercharge, use a dark-purple flame instead of the normal purple flame. Keep the ready, aiming and active states visually distinct and readable on phones.

With the current four gadgets, four passives and one hypercharge per fighter, there are nine separately authored powers per fighter: 792 for the current 88-fighter roster. These are ability upgrades, not new fighters. New fighters are reserved for major releases such as 1.x.x to 2.0.0; minor and patch releases do not add fighters.

## Quads and staged machine releases

Release Super Powers in sets, one four-fighter quad and its dedicated machine at a time, rather than releasing the whole roster at once. Each fighter belongs to exactly one quad and exactly one machine. Machine membership is fixed: it never rotates in outside fighters, and no fighter appears in two machines. A machine can only award powers belonging to its four members. Announcing or adding a later machine does not change earlier machines' membership.

Quads are themed groups separate from combat classes. Their members should share a recognizable theme in their basic attacks—such as electric arcs, frost crystals, embers or another distinct motif. Shapes, trails, impact animations or an authored related effect can communicate the family. Keep the existing fighter-color rule readable: use themed shapes and accents without replacing the chosen fighter color. A common theme must not turn four attacks into the same attack or grant an unapproved status effect to every member. Preserve each fighter's distinct mechanics and class identity.

Do not show quad names or membership in the fighter menu. The user explicitly declined that display. Attack motifs identify related fighters in play; future machines may identify their own fixed reward pools. The complete roster assignment is documented in QUADS.md.

At nine powers per fighter, a complete four-fighter machine would contain 36 distinct power outcomes before any eligibility rules. The existing 88 fighters could form 22 quads; that is a planning count, not a commitment to release all machines together. Fixed quad members and themes are now assigned in quads.js. Do not assign machine release dates or enable any Super Power outcomes until those powers have been authored.

Implementation should use a single stable quad registry with four unique fighter IDs per quad. Machine definitions reference that registry. Validation rejects duplicate membership, outsiders in a reward pool and powers whose fighter is not a machine member. Resolve rewards using the selected machine's pool on the authoritative progression path; animation must display the same fixed membership and outcome.

## Proposed implementation

- Stable definitions keyed by fighter ID and ability slot, with authored descriptions, effect handlers and explicit limits. Avoid multiplying one generic effect across the entire roster.
- Profile fields for Bling balance, owned power IDs and equipped choices, migrated without changing levels, trophies or equipment already owned. The final equipment/stacking rule needs a decision before implementation.
- Persist the machine ID, its fixed four fighter IDs and reward pool before showing the animation. Resolve the reward exactly once, deduct Bling once and write a transaction ID so refreshes cannot charge twice or reroll results.
- Compact multiplayer loadout fields for equipped power IDs. Validate fighter identity, ability ownership, eligibility and incompatibilities before accepting them. A client animation must never award an extra combat effect.
- Gadget effects hook into successful activation; passive effects into the specific passive's events; hypercharge effects into basic-attack construction while hypercharge is active. Clear transient effects on death, respawn and hypercharge end as appropriate.
- Replicate only equipped power IDs and active state flags. Render the ring and flame locally from existing hypercharge state, keeping snapshots small and avoiding extra per-frame network traffic.
- Implement and test in small authored batches. Check each power's interaction with healing, ricochets, summons, mechs, mutation rounds, wall destruction and ranked builds.

## Decisions to settle when building

Bling earnings and wheel cost; owned versus unowned fighters in a wheel; whether gadgets/passives must already be owned to receive their power; exact reward odds; duplicate rewards and fallback; whether powers equip automatically or have selection limits; how Mutation Madness assigns donor powers. Do not assume these rules are approved.

The present game stores progress in browser profiles. Account-wide, tamper-resistant Bling and purchase transactions would require server-persisted player profiles; a cosmetic spin animation cannot provide that security.
