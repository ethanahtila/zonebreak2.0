# ZONEBREAK 1.9.6 interface

The requested reference uses a central selected fighter, side navigation, progression shortcuts and an event selector beside the main Play action. This update adopts that arrangement with ZONEBREAK's existing vector art, original colors and existing game rules. It does not include Brawl Stars assets or import its economy, unlock requirements or matchmaking rules.

| Reference function | ZONEBREAK destination |
|---|---|
| Profile/trophy entry | Player name, collectible icon/frame, match record and My Rank link; Trophy Road remains directly accessible |
| Top resource counters | Coins open the color store; credits open recruitment; Zones open icon offers; full values are in tooltips and counters compact on phones |
| Shop | Existing personalized daily color store |
| Fighter collection | Class sections or combined power, trophy and rarity sorting; global search and filters |
| Selected fighter/build | Power level, stats, gadgets, passives, gears, colors and hypercharge purchase |
| Events/mode selector | Existing modes, daily map rotation coins, practice, online, friends and Ranked |
| Team/friends entry | Existing room-code creation and joining; no new account-based friends system is implied |
| Pass/quests | Free + coin-purchased pass tracks and six daily quests |
| Ranked entry | Existing rank and Ranked Road progression, eligibility checks, bans and draft |
| Settings/help | Sound, profile preferences and existing control instructions |
| Play | Existing practice start, online queue, ranked queue or room creation for the selected play type |

No decorative buttons are added for unimplemented clubs, chat, machines or news feeds. Quad names and membership stay out of the fighter menu. Zones buy player icons and Foundations powers. Shop has a SUPER POWERS tab.

## Phone behavior

Portrait has two bottom rows: pass/quests and event/Play. Landscape uses a single bottom dock. Side rails scroll on very short screens; major actions use at least 44px touch targets. Long fighter names shrink to fit the center area. The collection and mode screens scroll independently of the home screen. The game retains the existing two-stick combat controls and action buttons.

The central canvas only redraws when selected-fighter or menu data changes; the idle float uses CSS with reduced-motion support. It does not add image downloads, large sprites, new network packets or background multiplayer work.

## Reference research

Official Supercell Support pages checked for button functions:

- Quests: https://support.supercell.com/brawl-stars/en/articles/quests-3.html — main-screen quest entry, pass progression and quest categories.
- Teams and Friendly Battles: https://support.supercell.com/brawl-stars/en/articles/friendly-games-4.html — team entry, shared codes and friendly mode selection.
- Friends: https://support.supercell.com/brawl-stars/en/articles/friends-4.html — main-screen friends entry. ZONEBREAK maps this to existing rooms instead of introducing an account system.
- Gameplay index: https://support.supercell.com/brawl-stars/en/game/index.html — collection, progression, Ranked, shop and settings-related feature groups.

These references informed navigation only. The supplied screenshot informed placement and hierarchy.


## Added presentation

The pass presents purchased rewards above and free rewards below a level rail,
20 levels per page, with swipe scrolling, next/previous and My Progress controls.
Rewards retain names and amounts alongside shared currency art. The icon store
and collection are reached from Zones and Profile respectively; icon/frame
choices save immediately. The queue card animates the selected fighter locally
at 15fps and stops when closed, with reduced-motion support. The top wallet row
wraps below the profile on narrow portrait phones.

Additional official references: Battle Cards
(https://support.supercell.com/brawl-stars/en/articles/battle-cards-7.html) and
Brawl Pass (https://support.supercell.com/brawl-stars/en/articles/brawl-pass-quests-7.html).
Artwork and animation are original ZONEBREAK presentations.


## Mobile attack stick — 1.8.1

The white attack guide is visible only while the attack stick is held. Holding
or dragging does not fire; releasing queues one attack, then hides the guide.
Super previews remain visible while aiming Super. Cancellation/blur/menu resets
never count as releases. Artillery distance control and the two-stick layout
remain. Desktop aiming and firing are unchanged.


## Foundations machine

Shop → SUPER POWERS shows the four fixed fighters, remaining outcome odds, all
36 effects and ownership. A labeled 1,000-Zone spin saves before revealing the
actual result. Fighter builds show matching owned powers without quad labels.


## Soccer and map rotation — 1.8.3

Five maps per family participate in daily mode rotation and Ranked selection.
Training also rotates five layouts. Shared Showdown/Mutation pools are retained.
While carrying the ball, the white/yellow aimer shows finite kick range instead
of the fighter weapon. Super becomes POWER SHOT, costs a full Super and adds a
flame. One teammate return remains powered for 1.5 seconds; the next catch ends
power. The catcher's countdown appears in Super status. The existing mobile
hold/drag/release controls are retained.


## Ranked eligibility — 1.9.6

PLAY RANKED requires an owned selected fighter at level 16 or higher, plus the
existing Trophy Road/rank requirements. The draft lists only eligible owned
fighters and explains the level-16 minimum. Under-level highlighted selections,
forged picks and invalid build changes are rejected. Bot fill and replacement
levels are independently randomized from 17 through 20. Other-mode collection,
upgrading, matchmaking and bot scaling remain unchanged.

1.9.6: Online parties
FRIENDS opens mode selection. CREATE ONLINE PARTY uses the selected team mode;
JOIN PARTY accepts an invitation code or full link. The party screen displays
all members’ actual fighter artwork, names, levels and trophies together. Copy
the invitation or share the code. Only the leader can choose modes and search.
The search locks builds; cancel returns everyone. Parties occupy a single team.
The daily event card shows today’s 5v5 mode and its current map. 3v3 Wipeout
remains separate; in-match HUD displays the elimination target.
