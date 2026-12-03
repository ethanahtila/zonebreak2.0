# ZONEBREAK 1.9.6 — Parties and team events

**1.9.6:** Online parties join through invitation links or codes, display their
fighters together, and search casual online queues as one team. Use FRIENDS →
CREATE ONLINE PARTY, invite friends, then FIND ONLINE MATCH. This is separate
from private friends rooms with bots. Parties use the leader’s fighter trophy
count to find opponents; full human matches are required. There is no saved
friend list or new account requirement. Returning after a match keeps the party;
leaving the room or disconnecting leaves it.

Zones now pay **20 per first-five daily wins**, and **50 per Zones Trophy Road
milestone**. Foundations remains **1,000 Zones**. Existing claimed rewards and
balances stay saved; the higher payouts apply to newly earned rewards.

**3v3 Wipeout:** first to 10 enemy fighter eliminations, respawns, no stars.
**Daily 5v5:** Knockout → Soccer → Wipeout. First to two round wins / two goals /
20 eliminations respectively. All these modes are outside Ranked. Three maps
per new mode; each returning 5v5 mode advances its map, covering nine combinations
in nine days. The event changes at midnight America/New_York (Cedarville), with
DST handling. See PARTY-EVENTS.md for maps and access rules.

**1.8.4 retained:** Ranked requires owned fighters at base level 16 or higher. This is
checked at menu/queue entry, draft selection, automatic confirmation, build
edits and swaps. Ranked bots receive random levels 17–20 for each fighter in
their draft pool, independent of trophies. Draft replacements and in-match
Ranked disconnect takeovers obey that range too. Live replacements retain
health percentage and ownership restrictions; saved profiles are not leveled
or downgraded. Non-Ranked bot scaling and match rules are unchanged.


**1.8.3:** Five distinct layouts for every map family, tougher soccer goal
approaches, natural ball slowdown and flaming Super power shots. A teammate
can return a power shot ONCE within 1.5 seconds; the next catch ends its power.
See MAPS.md for all 45 map names, shared pools, physics and controls.


**1.8.2 progression retained:** Trophy Road now grants 50 Zones at 200 and every +1,000
trophies, with 50-trophy stops after 5,000, 100 after 10,000 and 200 after
20,000. Old claimed rewards are retained and passed Zone stops backfill once.
Shop → Super Powers opens **Foundations**, the first 36-power machine, at
1,000 Zones per permanent nonduplicate unlock. See FOUNDATIONS.md for effects,
activation requirements, save migration and implementation details. Only this
machine is released; the remaining 756 proposed powers are not active.


The active roster is now **88 fighters: eight per class**. Repeated prefix variants are no longer selectable. Every fighter has a unique one-word name. Existing shared simulation primitives are reused, while the selected designs have different attack rules and complete kits. `identities.js` is the explicit active roster; `FIGHTERS.md` describes every kit.

Examples include remote detonation, recall-on-command blades, attack lunges, recoil, companion-origin attacks, structure-powered beams and healing/shield cones. The attack planner is shared by simulation and the white preview for the new strike mechanics.

## Run or deploy

Requires Node.js 24. No external npm dependencies are needed; WebSockets are vendored.

- Build command: `npm ci --omit=dev`
- Start command: `npm start`
- Health check path: `/health`
- Local address: `http://localhost:3000`
- Verification: `npm test`

Upload **all contents of this folder** to the repository root, including `powers.js`, `icons.js`, `currency-art.js`, `identities.js` and `touch.js`. There is no public folder. Keep the existing Render service. The provided `render.yaml` keeps its existing Node configuration. Do not enter shell commands into Docker context or Root Directory fields.

`node build.cjs` regenerates `PLAY.html`, the self-contained offline practice build. Multiplayer needs the running Node server.

## Phone controls

Phone controls appear automatically on devices with a coarse pointer. Landscape is recommended. Left stick: move. Right stick: hold/drag to aim; release to attack once. The white guide is hidden when not aiming. The Super stick: hold/drag to aim, release to cast. Gadget and Hypercharge use separate buttons. Pilots have Repair and Board/Exit; Zonebreak has held Break and Preview buttons. Summoner orders are tappable. The match menu and Training exit remain accessible.

Touch input is independent of mouse capture and supports simultaneous fingers. Cancellation, focus loss and pausing clear held input. Touch uses the same authoritative input format as desktop multiplayer. Desktop bindings are unchanged.

## Existing saves

Existing saves migrate once. Retired fighters map to an active fighter in their class. Unlocks and equipment merge, the highest level is kept, and fighter trophies combine. Original retired records remain in `retiredFighters` in the saved profile. Currency balances and existing season ownership are retained. A saved Duel lineup that maps to fewer than three distinct fighters must be selected again. Progress is still stored in this browser; this update does not introduce paid products or server accounts.

## Roster policy

Prioritize distinct, tested designs. Add approximately one or two new fighters only at major releases such as 1.x.x to 2.0.0. Minor and patch changes do not add fighters. The old generation definitions remain as migration compatibility data; only `identities.js` controls what can be selected or recruited.

## Verification

`npm test` runs the current roster, migration, touch, Duel, Mutation Madness, aim, Summoner charging, Hypercharge, lootbox, Zonebreak and live WebSocket/Render regressions. Superseded tests that required retired fighters and old roster counts have been replaced by the current roster checks.

Touch gestures are covered with DOM/pointer-event simulation. A physical Android/iPhone device test is recommended before publishing to an app store.

## 1.7.9 Ranked flow

Ranked requires 1,000 road trophies and an owned fighter at base level 16 or higher for entry. Six seats form two teams of three. Bots may fill after 2:30. All players see shared mode/map wheels and a full-map preview before selecting.

Diamond and above have one confirmed ban per student before fighter selection. Diamond and Mythic share a 20-second ban clock; Platinum and above alternate teams with 20 seconds per ban and no duplicate bans. Highlight then confirm to ban; unconfirmed human bans expire without applying. Confirmed bans exclude a fighter for both teams for the match. A ban cannot strand the room without a valid owned lineup.

Below Mythic, fighter selection has one shared **20-second** timer. Teammates see highlighted choices; opposing choices stay hidden during selection. Teammates must confirm different fighters. At Mythic and above, a coin flip chooses the starting side. The team sequence is one starting-side pick, two other-side picks, then one starting, one other, and one starting. **Each pick gets 20 seconds**; all six fighters must differ. Unpicked teammates can exchange their order slots by request and acceptance. This never resets the current pick timer.

A highlighted, valid fighter auto-confirms at timeout. Without one, the game randomly chooses an available, owned fighter at **level 16 or above**. It never assigns an unowned or under-level fighter to a human. If no eligible fallback exists, that player returns to the menu and their seat becomes a bot. No purchases or upgrades are granted by this fallback.

Confirmation reserves a fighter. It does not freeze the build. The left sidebar displays your selected fighter and your purchased, level-eligible gadgets and passives. You may edit these while others select and throughout the final review, until the match launches. Preferences are saved locally. Build ownership/levels are snapshotted for the draft; editing a slot cannot grant a new purchase or level.

When all six fighters are confirmed, selection ends early and a **10-second final lineup review** begins. Your team is on the left; the opponents are on the right, with both lineups revealed. Players can mark ready to launch sooner, keep editing builds, or request a teammate fighter swap. Both players must consent and each must own the fighter they receive at level 16 or higher. Each receives **their own level, purchased options, build and cosmetic**, never the teammate’s copy. For example, a level-20 Sprig player trading with a level-16 Flint player can both finish on level-20 fighters if each owns the received fighter at level 20. Editing a ready build or accepting a fighter swap clears the affected readiness.

Swap requests expire and are invalidated by changed picks or completed swaps. Cross-team swaps, unowned abilities, low-level received fighters and late responses are rejected on the server. Queued build metadata is compact and sent once, outside gameplay snapshots.

MY RANK remains a dedicated menu tab showing rank, division, points, a progress bar and the next division or rank.

## 1.7.9 Mobile performance

- Phone canvas density is capped at one physical pixel per CSS pixel instead of up to two in each dimension.
- Phone terrain buffers use half resolution in each dimension and retain at most two maps.
- Repeated HUD rebuilding is throttled, and hidden mobile teammate rows are not rebuilt. Critical state changes update immediately.
- Mobile local bots refresh decisions at 10 Hz while movement and combat remain at 30 Hz.
- Online clients negotiate delta snapshots, with full resynchronization every two seconds and on request. A 20-second six-bot test reduced snapshot payload bytes by approximately 73%; results vary with combat activity. The reconstructed state is checked against full snapshots.
- Server snapshots are shared per team, and congested sockets skip obsolete state updates rather than accumulating a long queue.

These reduce client and network work. Physical-phone testing and live connection latency remain separate from the automated checks.

## Visible Ranked Road

Open **RANKED ROAD** in the menu, use the link in **MY RANK**, or follow **VIEW RANKED ROAD** from a Ranked result. The road shows an actual connected reward timeline: collected rewards, your next reward, locked future milestones, total XP and progress to the next milestone. Browse earlier/later milestones or press MY PROGRESS to return to your current position. Only 20 milestone cards render at a time, including on phones.

The existing reward rules are retained: each Ranked win earns 100 Ranked XP, every 300 XP awards a milestone, and coins, credits and starting-Epic lootboxes appear along the road. Ranked losses and ordinary matches do not add Ranked Road XP. Rewards are credited automatically. Existing Ranked XP and collected milestones are preserved; opening the road reconciles any earned, uncredited milestones once. Reopening, paging and reloading cannot duplicate rewards.

Rank points and the existing division display remain available in MY RANK. This update does not add a paid pass or reset saved progression.

## Roster views and fighter releases

Class sorting groups the complete roster into labeled class sections. Class buttons jump to a section. Power level, trophies and rarity show one combined roster across all classes, with global search and rarity filtering. Paging keeps the menu lightweight. Saved sort preferences persist.

Fighter additions happen only at major releases such as 1.x.x to 2.0.0. Future major releases may add one or two carefully distinct fighters. This patch adds none.

## Map rewards and rank requirements

Claiming an eligible new map rotation gives 25 coins once per rotation, with no fighter trophies or Trophy Road progress. Existing trophies are retained. Solo and Duo Showdown still share their map-rotation claim.

Diamond requires three owned level-20 fighters; Mythic six; Platinum nine; Legendary, Masters and Pro twelve. Requirements apply to entering the rank and queueing there, without changing the selected fighter’s own eligibility rules. A win that would cross a locked threshold stops one point below it; Ranked XP and other match rewards still apply. Once the requirement is met, a later win can promote normally. Existing ranks and fighter levels are retained. These checks use the game’s existing browser profile and its compact server roster snapshot, not server-authenticated accounts.

Super Powers are a future design only: see SUPER-POWERS-DESIGN.md. Foundations now supplies its first Super Power upgrades. Zones also remain active for profile icons.

## Quads

The existing 88 fighters now belong to 22 fixed quads, recorded in quads.js and QUADS.md. Quad members share a lightweight vector attack motif while keeping their distinct mechanics, stats, colors and class. Main projectile and lob art retains its own shape; a small thematic trail mark ties the quad together. Instant and close attacks also display the motif at the weapon. Quad names and membership are deliberately absent from the fighter menu. Foundations is the first released machine; the remaining machines are future features. Zones buy icons and machine unlocks. Upload quads.js with the other updated files.

## Authored future Super Powers

SUPER-POWERS-CATALOG.md and its matching JSON contain all 792 proposed powers, with one unique effect for every gadget/passive slot and one hypercharge basic upgrade per fighter. QUAD-RANKING.md ranks projected quad strength using those designs. These are inactive design files; 36 Foundations powers are active in 1.8.2; the other 756 remain proposals.

## Damage numbers and match statistics

Landed hits show floating damage numbers to their attacker, including damage from their companions, damage-over-time and deployables. Figures use health actually removed after mitigation and overkill clamping, not the attack's advertised damage. Hits within a short burst can combine for readability. Popups are client-only animations of authoritative hit events, deduplicated across snapshots and bounded to 40 on screen. They expire after 0.7 seconds. No predicted hits or zero-damage immunity numbers are shown.

The results table shows knockouts, deaths, K/D, damage and healing for every player. K/D divides knockouts by max(1, deaths), shown to two decimal places. The wider table scrolls horizontally on narrow phones. Super Powers and Zones machines remain inactive.

## Fighter-first interface

The home screen now centers a large preview of the selected fighter, with their name, class, power level and fighter trophies. Collection, builds, mode selection, profile and settings use dedicated screens instead of one scrolling page. Store, recruitment, lootboxes, Trophy Road, Ranked Road, My Rank, quests and the pass remain connected to the existing systems. The event card beside Play opens the mode and connection-type selector. Friends opens the room creation/join controls; Training opens fighter selection with max-level training prepared.

The home screen has portrait and landscape phone layouts, safe-area spacing, large touch buttons, compact resource counters and independently scrolling short-screen rails. The selected-fighter artwork is rendered only when menu data changes; the menu no longer redraws terrain every animation frame. No combat, currency, matchmaking or progression rules are changed. There are still 88 fighters, and Super Powers/ Zones machines remain inactive.

See INTERFACE.md for navigation mapping and reference research. Render settings remain unchanged. Upload every updated file.


## 1.8.0 profile icons and currencies

Open Profile → Player Icons to choose from 36 original icons (four starters,
32 collectibles) and eight free frame colors. Your choice appears on the home
screen, matchmaking card, friends-room list and match results. It is cosmetic.

Earn **2 Zones for each of your first five wins per day** (up to ten/day), in
practice, online, friends or Ranked; Training earns none. The day resets at
midnight America/New_York, including daylight saving time. The icon store has
six personalized offers per day, separate from the six existing fighter colors.
Prices are 40, 75, 125 or 200 Zones. Icons remain owned after the offers rotate.
Final Mythic lootboxes have a 2% icon chance and Legendary 4%, in addition to
the existing disjoint ability/hypercharge intervals. One collectible icon is
selected from all 32, including owned icons; a duplicate pays 5 Zones with no
reroll. Existing rarity upgrades and other special odds are retained.

Coins, Credits and Zones have original transparent reward artwork, reused in
wallets, both pass tracks, Trophy Road, Ranked Road, quests, recruitment, store
prices, upgrades and lootbox/result reveals. Optimized WebP images are embedded
in currency-art.js; do not omit that file. There are no separate sprite uploads.

## 1.8.0 battle pass and queue preview

The same three-month, 300-level pass now has **free and purchased tracks**.
The purchased track still costs 3,000 coins, grants a reward every level and a
lootbox every 30 levels. Free rewards occur every four levels, with a lootbox
at 60, 120, 180, 240 and 300. No fighters are in either track. Rewards are still
automatic. Existing purchased rewards/XP remain intact; newly available free
rewards are backfilled once. Purchasing later also grants prior paid rewards.
Free coin quests now contribute 100 pass XP; paid quests keep their XP rewards.
The pass uses swipeable cards, progress/page controls and separate reward rows.

While searching, your selected fighter walks across a compact local canvas.
The queue still shows actual server counts and supports cancellation. The
preview runs at at most 15fps only while searching; reduced-motion users get
a static preview. It does not simulate a match or send extra network packets.

Profiles, currencies and ownership use the existing browser-local save. They
are not newly server-authenticated or cross-device accounts. Keep the same site
origin and browser storage to retain them. Foundations is released at 1,000 Zones per power; later machines retain
the planned release order 22 → 1.
There are no new fighters in this release.


## 1.8.1 mobile aiming

Hold/drag the attack stick to show the white guide and aim without shooting.
Release to fire one normal attack in the release direction, then hide the guide.
Artillery still lets you choose any distance inside its range. Releasing uses
the final finger position. Normal weapon ammo, cooldown and burst rules apply.
A quick tap fires in the current direction; this update adds no auto-targeting.

Movement remains independent. Cancellation, lost pointer capture, blur and
opening the match menu do not fire. A pending release is cleared on reset.
Super keeps its existing drag-to-aim/release-to-cast behavior. Desktop retains
its visible guide and hold-to-fire behavior. Mobile release commands are
retained for one server tick so a following idle packet cannot erase them.
No continuous packets or higher network update rates were added.
