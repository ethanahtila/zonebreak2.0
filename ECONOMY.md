# Current additions — 1.8.2

Trophy Road spacing: 25 through 5,000, then 50 through 10,000, then 100 through
20,000, then 200 through 1,000,000. The road has 5,300 stops. Five Zones at 200
and each +1,000 thereafter. Existing old-road rewards are retained; passed
Zone stops backfill once. Other Zone income is unchanged.

Foundations costs 1,000 Zones per random permanent Super Power. The pool is all
remaining unowned outcomes for Abutment, Brickwork, Cobble and Dovetail (36 in
total), including locked fighters/base abilities. No duplicates, no spending
after completion, no base-unlock bypass. See FOUNDATIONS.md.

---

# Current additions — 1.8.0

Zones: 2 per win for the first five wins per Eastern day, plus 5 for duplicate
lootbox icons. Training, losses and duplicate match submissions pay none.
36 profile icons: four free starters, 32 collectibles priced at 40/75/125/200
Zones, six personalized daily icon offers, permanent ownership and eight free
frame colors. Final Mythic/Legendary icon odds are 2%/4%; select once from all
32 collectibles including owned ones. Existing ability/hypercharge odds stay
5%/8% and 2% Legendary hypercharges, in separate roll intervals.

The three-month, 300-level pass retains its 3,000-coin purchased track (reward
every level, lootbox every 30). The free track rewards every four levels,
replacing the reward at each multiple of 60 with a lootbox. Coin/credit rewards
stay below 50. Free quests grant 100 pass XP alongside their coins. Paid quests
keep their XP. Match XP stays 40 for wins and 20 otherwise. Existing XP, paid
claims and ownership survive migration; free rewards backfill once.

These balances remain browser-local, as before. Only Foundations is now active; other machines remain future features. See README.md for deployment and the full current feature description.
Older sections below are historical and do not supersede current behavior.

---

# Hypercharge economy — 1.2.6

Each fighter's hypercharge costs 2,500 coins and can only be purchased when the
owned fighter reaches base level 20. It is a separate purchase after leveling,
permanent for that fighter, and does not charge again if already owned. It is
not a store color or global account unlock. Older free access is not ownership.

---

# Economy update — 1.2.2

Lootboxes have six clicks with per-click upgrades of 45%, 25%, 12% and 5% for
Rare, Epic, Mythic and Legendary respectively. Five daily win lootboxes remain;
Trophy Road/Pass bonuses are additional. Existing lootboxes retain their current
rarity and clicks. Guaranteed Legendary rewards remain guaranteed Legendary.

Every fighter owns Grey by default. Signature colors preserve each fighter's
previous palette and can be bought in the rotating shop. Purchased colors persist.

The older economy notes below are historical and predate the expanded game.

---

# ZONEBREAK economy — 1.0.5

Coins purchase levels and individual abilities; credits recruit selected fighters. Trophy counters stay individual. Their lifetime combined total advances a personalized road with varied spacing and rewards. No direct fighter rewards remain on the road.

## Recruitment

| Rarity | Credits | Initial roll weight | Complexity |
| --- | --- | --- | --- |
| Common | 100 | 35% | 1/5 |
| Rare | 250 | 28% | 2/5 |
| Epic | 500 | 20% | 3/5 |
| Mythic | 900 | 12% | 4/5 |
| Legendary | 1500 | 5% | 5/5 |

A roll offers three unowned candidates from one rarity (or all remaining if fewer than three). Choose a target before credits are allocated. Progress and offers persist. Surplus carries over; target changes wait until completion. Exhausted rarities are removed and weights normalized. A direct chest unlock refunds credits already allocated to that target. Higher rarity does not apply a universal stat multiplier.

## Example road

This is only an example from seed 42. Actual profiles have their own saved seed and a different road. The road extends as progress increases.

| Trophies | Reward |
| --- | --- |
| 45 | 240 credits |
| 85 | 180 credits |
| 131 | 220 coins |
| 175 | 220 coins |
| 218 | 60 coins |
| 252 | 100 coins |
| 301 | 60 coins |
| 334 | Bonus chest |
| 382 | 180 credits |
| 421 | 60 credits |
| 461 | 90 credits |
| 482 | 350 coins |
| 524 | 220 coins |
| 542 | 60 coins |
| 577 | 60 credits |

## Level prices

| Target level | Coins | Stat power |
| --- | --- | --- |
| 2 | 60 | 66.84% |
| 3 | 80 | 68.68% |
| 4 | 100 | 70.53% |
| 5 | 120 | 72.37% |
| 6 | 140 | 74.21% |
| 7 | 160 | 76.05% |
| 8 | 180 | 77.89% |
| 9 | 200 | 79.74% |
| 10 | 220 | 81.58% |
| 11 | 240 | 83.42% |
| 12 | 260 | 85.26% |
| 13 | 280 | 87.11% |
| 14 | 300 | 88.95% |
| 15 | 320 | 90.79% |
| 16 | 340 | 92.63% |
| 17 | 360 | 94.47% |
| 18 | 380 | 96.32% |
| 19 | 400 | 98.16% |
| 20 | 420 | 100.00% |

## Ability prices

| Choice | Gadget eligibility / coins | Passive eligibility / coins |
| --- | --- | --- |
| 1 | 5 / 150 | 8 / 250 |
| 2 | 10 / 300 | 12 / 450 |
| 3 | 15 / 600 | 16 / 750 |
| 4 | 18 / 1000 | 20 / 1200 |

## Daily chests

Five wins per Eastern-Time day earn five daily chests; bonus road chests do not use daily slots. Six clicks per chest, saved between visits. Upgrade chances are 60% / 40% / 25% / 12%, one tier per success. Legendary has a 25% chance to directly unlock an unowned fighter. Other payouts have a 25% chance to be credits instead of coins: 30 / 70 / 150 / 300 / 500 by rarity. Remaining coin amounts are 60–100 / 120–180 / 240–360 / 500–750 / 1,000–1,500.


## 1.5.1 ability lootboxes

Final Mythic: 5% gadget/passive combined.
Final Legendary: 8% gadget/passive combined, plus 2% hypercharge.
One reward per box. Pick once from one equal-chance pool of ALL level-eligible gadgets and passives
on unlocked fighters, including owned abilities. The chosen ability being owned
pays 1,000 coins, with no reroll. An empty level-eligible pool also pays 1,000 coins.
Hypercharge selects a random owned fighter regardless of level; duplicates pay
2,500 coins. Early ownership persists but remains inactive until level 20.
