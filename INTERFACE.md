# ZONEBREAK 1.7.9 interface

The requested reference uses a central selected fighter, side navigation, progression shortcuts and an event selector beside the main Play action. This update adopts that arrangement with ZONEBREAK's existing vector art, original colors and existing game rules. It does not include Brawl Stars assets or import its economy, unlock requirements or matchmaking rules.

| Reference function | ZONEBREAK destination |
|---|---|
| Profile/trophy entry | Player name, match record and My Rank link; Trophy Road remains directly accessible |
| Top resource counters | Coins open the color store; credits open recruitment; full values are in tooltips and counters compact on phones |
| Shop | Existing personalized daily color store |
| Fighter collection | Class sections or combined power, trophy and rarity sorting; global search and filters |
| Selected fighter/build | Power level, stats, gadgets, passives, gears, colors and hypercharge purchase |
| Events/mode selector | Existing modes, daily map rotation coins, practice, online, friends and Ranked |
| Team/friends entry | Existing room-code creation and joining; no new account-based friends system is implied |
| Pass/quests | Existing coin-purchased pass and six daily quests |
| Ranked entry | Existing rank and Ranked Road progression, eligibility checks, bans and draft |
| Settings/help | Sound, profile preferences and existing control instructions |
| Play | Existing practice start, online queue, ranked queue or room creation for the selected play type |

No decorative buttons are added for unimplemented clubs, chat, machines or news feeds. Quad names and membership stay out of the fighter menu. Zones and Super Powers machines remain future features.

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
