# ZONEBREAK 1.7.0 — Distinct roster and phone controls

The active roster is now **88 fighters: eight per class**. Repeated prefix variants are no longer selectable. Every fighter has a unique one-word name. Existing shared simulation primitives are reused, while the selected designs have different attack rules and complete kits. `identities.js` is the explicit active roster; `FIGHTERS.md` describes every kit.

Examples include remote detonation, recall-on-command blades, attack lunges, recoil, companion-origin attacks, structure-powered beams and healing/shield cones. The attack planner is shared by simulation and the white preview for the new strike mechanics.

## Run or deploy

Requires Node.js 24. No external npm dependencies are needed; WebSockets are vendored.

- Build command: `npm ci --omit=dev`
- Start command: `npm start`
- Health check path: `/health`
- Local address: `http://localhost:3000`
- Verification: `npm test`

Upload **all contents of this folder** to the repository root, including the new `identities.js` and `touch.js`. There is no public folder. Keep the existing Render service. The provided `render.yaml` keeps its existing Node configuration. Do not enter shell commands into Docker context or Root Directory fields.

`node build.cjs` regenerates `PLAY.html`, the self-contained offline practice build. Multiplayer needs the running Node server.

## Phone controls

Phone controls appear automatically on devices with a coarse pointer. Landscape is recommended. Left stick: move. Right stick: drag to aim and shoot; release to stop. The Super stick: hold/drag to aim, release to cast. Gadget and Hypercharge use separate buttons. Pilots have Repair and Board/Exit; Zonebreak has held Break and Preview buttons. Summoner orders are tappable. The match menu and Training exit remain accessible.

Touch input is independent of mouse capture and supports simultaneous fingers. Cancellation, focus loss and pausing clear held input. Touch uses the same authoritative input format as desktop multiplayer. Desktop bindings are unchanged.

## Existing saves

Existing saves migrate once. Retired fighters map to an active fighter in their class. Unlocks and equipment merge, the highest level is kept, and fighter trophies combine. Original retired records remain in `retiredFighters` in the saved profile. Currency balances and existing season ownership are retained. A saved Duel lineup that maps to fewer than three distinct fighters must be selected again. Progress is still stored in this browser; this update does not introduce paid products or server accounts.

## Roster policy

Prioritize distinct, tested designs. Add approximately one or two new fighters per ten future updates, rather than generating hundreds of variants. The old generation definitions remain as migration compatibility data; only `identities.js` controls what can be selected or recruited.

## Verification

`npm test` runs the current roster, migration, touch, Duel, Mutation Madness, aim, Summoner charging, Hypercharge, lootbox, Zonebreak and live WebSocket/Render regressions. Superseded tests that required retired fighters and old roster counts have been replaced by the current roster checks.

Touch gestures are covered with DOM/pointer-event simulation. A physical Android/iPhone device test is recommended before publishing to an app store.
