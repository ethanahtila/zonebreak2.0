> 1.8.2 status: Foundations is released with 36 powers. The other 756 remain
> proposals. The full catalog below records original designs; powers.js is the
> active source. Brickwork G1 uses shorter recovery instead of shorter warnings.
> See FOUNDATIONS.md for current eligibility, no-duplicate draws and migration.

# ZONEBREAK — individual Super Power designs

These are authored proposals, not active game features. All 88 fighters have four gadget powers, four passive powers and one hypercharge power: 792 total, 36 in each fixed quad machine. No fighters are added. Quad names and members remain absent from the fighter menu.

For this design and ranking, a power follows the one equipped gadget and one equipped passive; owning four of each does not make all eight run together. The hypercharge upgrade is active only during hypercharge and changes basic attacks, not the super. Power ownership does not bypass the base gadget/passive unlock or purchase requirement. This is the proposed loadout model for a future implementation.

Balance rules applying to every entry:

- All listed percentages use the relevant original attack, heal or maximum health before Super Power bonuses. An attack means one ammo activation, including its entire burst, spread, split, return and children. A multi-hit line must not receive the full bonus on every pellet.
- New damage from all Super Power follow-ups together is capped at 25% of that basic attack's original total damage per enemy. Children never create further children. A longer path, bank or echo still respects its explicitly assigned finite range; short follow-ups default to 60 units.
- Unless an entry gives a stricter limit, a passive reward triggers at most once per 3 seconds; an attack-triggered reward at most once per ammo activation; a gadget bonus once per completed activation. Takedown rewards require a real enemy fighter, never a summon, turret, clone or box.
- New non-damage rewards cannot loop: power-created damage does not trigger charge, lifesteal, reflection, kill-ammo, another power or itself. Direct charge rewards are capped at 6 points per activation and cannot fill hypercharge. Upgrades do not reset supers or hypercharge.
- Temporary shields do not stack; refresh only to the larger value. Unspecified shield duration is 2 seconds. Additional power healing is capped at 150 per recipient per trigger. Ammo refunds cannot exceed 0.25 cells per activation. Normal ammo and health limits still apply.
- A next-attack bonus expires after 3 seconds if unused. A next-reload bonus affects one reload only. Visual decoys do not attack, block movement or occupy objectives; a health value only allows enemies to break that decoy. A directional barrier only intercepts shots on its stated front side, never terrain or melee damage.
- Never remove hostile attack warnings or shrink the white aimer to hide real range. Early impacts keep the full warning duration by shortening flight or recovery instead; if neither can shorten safely, that timing bonus is suppressed. No new displacement crosses terrain, moves an objective illegally or pushes a fighter outside the map. No new wall destruction is granted to marksmen or assassins.
- New slow, resistance and speed effects use the strongest eligible effect rather than adding all percentages together. Reveals apply only after the stated detection or hit and expire as specified; they never expose all concealed enemies globally.
- A summoner uses one shared proc budget across all pets. Pets cannot generate additional pets from these powers. A Pilot's upgrade follows the current basic weapon and the explicit form note; it does not copy or buff the mech super. Architects retain placement, life, capacity and no-trapping safeguards.
- Mutation Madness donor-power rules, Zones earnings, final wheel odds and duplicate compensation still need a decision before implementation. This catalog does not award or charge anything.

Ready hypercharge on a fighter owning a Super Power will use a whitish-purple ring; active hypercharge will use dark-purple flames. Fighter colors and normal attack tells remain readable.


## Catalog

### Storm Circuit

#### Jolt

Basic: Three sparks fan across a short cone.

Super: Fire a powerful piercing energy shot. Walls still block it.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Cobalt Reload | Next burst links its outer sparks for 10% damage between them. |
| G2 | Quiet Sprint | Haste leaves three harmless decoy sparks hiding your departure direction for 1s. |
| G3 | Copper Battery | Next empowered burst restores 0.1 ammo for each distinct enemy hit. |
| G4 | Velvet Overdrive | Healing pulse gives allies one 12% projectile block lasting 2s. |
| P1 | Silver Cycle | First shot after reloading a full cell widens outer sparks by 8%. |
| P2 | Moss Opener | Full-ammo hits mark a target; next ally hit removes mark for 8% bonus damage. |
| P3 | Static Finisher | Executing a low-health enemy releases a 12% side spark toward the nearest enemy. |
| P4 | Lunar Stride | Above 70% health, first strafing reversal grants 15% slow resistance for 1s. |
| H | Hypercharge basic-attack upgrade | Each burst's center spark chains once within 55 units for 15% damage. |

#### Volt

Basic: Lunge sideways relative to your aim, then strike three parallel lightning cuts.

Super: Dash toward your aim, deal 900 area damage and leave a 2.5-second slowing storm.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Crimson Fade | First lightning cut after cloak refunds 0.15 ammo if it hits from behind. |
| G2 | Tidal Lunge | Dash leaves a 1s tether to departure point; touching enemies lose 12% speed. |
| G3 | Feral Overdrive | Empowered cuts against one target from two lanes grant a 150 shield. |
| G4 | Iron Phase | Untouchable dash can cross enemy bodies without losing remaining distance. |
| P1 | Ashen Brawl | Alternating close hits on two targets adds 8% lifesteal to the second. |
| P2 | Copper Bloom | First hit after regeneration begins extends that regeneration through 0.5s of damage. |
| P3 | Frost Finisher | Hits on enemies below 35% health expose their direction to you for 2s. |
| P4 | Moss Feast | Takedown reload also cancels 0.2s of your attack recovery. |
| H | Hypercharge basic-attack upgrade | Lateral lunge leaves a delayed fourth cut at departure for 20% damage. |

#### Tempest

Basic: Three storm pods make a broad chevron.

Super: Sweep six staggered explosions across the aimed position.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Thunder Scorch | Burning field's center briefly reveals concealed enemies every 1s. |
| G2 | Ivory Fade | Leaving cloak grants 10% faster bomb travel for the next throw. |
| G3 | Ember Tether | Pulled enemies acquire a visible landing prediction marker for 1.5s. |
| G4 | Golden Phase | After immunity ends, nearest storm pod creates a 0.6s static snare. |
| P1 | Wild Scavenge | Takedown ammo overflows into a 10% radius boost on your next pod. |
| P2 | Onyx Cycle | Respawn shield absorbs one hit to grant 8% movement for 1s. |
| P3 | Quiet Deadeye | Long-range takedown reduces your next throw recovery by 0.1s. |
| P4 | Copper Opener | Full-ammo chevron's middle pod gains a 12-unit wider warning footprint and blast. |
| H | Hypercharge basic-attack upgrade | Every third chevron leaves connecting static lanes for 0.6s at 10% damage. |

#### Dash

Basic: Send four timed sparks along the floor.

Super: Summon your Dash mech. E boards or exits; hold R outside to repair. Mech super: Towline.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Dash · Opening | Boarding creates a 45-unit tow zone slowing enemies by 12% for 1s. |
| G2 | Dash · Pivot | Exiting launches a harmless spark decoy moving forward for 0.8s. |
| G3 | Dash · Answer | Entering near an ally grants that ally 150 temporary shield. |
| G4 | Dash · Clutch | Exiting pushes only your nearest pursuer 35 additional units. |
| P1 | Dash · Discipline | Close mech hits build three tread stacks; next unpiloted step gets 12% speed. |
| P2 | Dash · Instinct | A slowed enemy hit by a floor spark refunds 0.1 ammo. |
| P3 | Dash · Method | Repairing within 100 units of an ally repairs 5% faster. |
| P4 | Dash · Masterwork | Reflecting damage charges a 120 shield on your parked mech, once per 8s. |
| H | Hypercharge basic-attack upgrade | Floor sparks repeat as 20%-damage tread pulses from your current position. While piloted, current mech basic instead leaves two short 10%-damage tread sparks; no extra Towline is cast. |

### Furnace Crew

#### Kiln

Basic: Furnace Breath

Super: Fire six piercing flames in a short cone for up to 2,400 damage. Breaks walls on impact.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Ember Lunge | Dash deposits two short ember walls, each lasting 0.7s at 8% damage. |
| G2 | Golden Tether | Pulled targets hit by furnace breath grant 0.15 ammo each. |
| G3 | Prism Plating | Shield expiration vents a 60-unit heat pulse for 12% damage. |
| G4 | Hollow Patch | Self-heal leaves a 1.5s warm patch giving allies 8% slow resistance. |
| P1 | Crimson Frame | Taking 600 enemy damage makes your next breath 10% wider. |
| P2 | Storm Brawl | Consecutive close hits add a 6% shield for 0.6s, once per 3s. |
| P3 | Cobalt Formation | Lifesteal against enemies near allies also heals that ally for 50. |
| P4 | Iron Drag | Slowing two enemies with one breath reduces your next reload by 0.15s. |
| H | Hypercharge basic-attack upgrade | Breath leaves a second inner cone after 0.25s for 18% damage. |

#### Blaze

Basic: A spinning returning wheel can strike on both passes.

Super: Sweep five piercing bolts through a lane and leave a brief burning landing area.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Storm Fallback | Retreat drops a small wheel that blocks one projectile before breaking. |
| G2 | Granite Reload | First returning wheel after ammo refill returns 15% faster. |
| G3 | Wild Sprint | Haste lets your wheel curve 10 degrees toward your live aim once. |
| G4 | Shadow Battery | Burning-field cast makes your next wheel leave a 0.5s ember arc. |
| P1 | Copper Scavenge | First wheel after a takedown heals 100 if it returns through you. |
| P2 | Silver Siphon | Hitting the same enemy on both passes grants 5% damage resistance for 1s. |
| P3 | Moss Deadeye | A long-range wheel hit shortens your next regeneration delay by 0.3s. |
| P4 | Static Conduit | Returning hits charge a separate ember counter; three counters restore 0.2 ammo. |
| H | Hypercharge basic-attack upgrade | Wheel splits at maximum reach into two smaller return arcs sharing 25% extra damage. |

#### Cinder

Basic: One pot leaves a small lingering ember patch.

Super: Lob an incendiary bomb that leaves an 8-second fire field dealing 400 damage per second.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Iron Scorch | Healed health becomes a warm aura granting 8% healing received for 2s. |
| G2 | Ivory Repulse | Knocked enemies leave a 0.8s scorch footprint after landing. |
| G3 | Crimson Tether | Enemies touched by both pull and push leave a 1s visible ember trail. |
| G4 | Echo Phase | First pot after immunity cracks into three cosmetic-warning cinders totaling 15% damage. |
| P1 | Storm Conduit | Burn damage to three distinct enemies grants 0.25 ammo once per 6s. |
| P2 | Cobalt Opener | Full-ammo pot's lingering patch lasts 0.4s longer. |
| P3 | Iron Dynamo | Repeated fire ticks on one enemy grant 5% slow resistance, capped 15%. |
| P4 | Feral Payload | Outer blast hits mark enemies to take 10% more damage from your next pot. |
| H | Hypercharge basic-attack upgrade | Pots leave a smaller second ember patch displaced 45 units toward your aim. |

#### Scoria

Basic: Two furnaces leave neighboring burning patches.

Super: Break the aimed cover with a heavy shell and leave a long-lived slowing fire pit.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Storm Scorch | Next twin furnaces share heat, dealing 12% damage across their gap once. |
| G2 | Bright Tether | Empowered next throw can pull its two landing points 20 units inward. |
| G3 | Thunder Phase | Team shield gives protected allies 10% resistance to damage-over-time for 2s. |
| G4 | Nova Fade | Leaving invisibility makes next furnace land 0.12s sooner, with full warning. |
| P1 | Copper Dynamo | A burning enemy leaving your field refunds 3 super points, once per cast. |
| P2 | Crimson Payload | Wider explosion's outermost ring reveals struck enemies for 1.5s. |
| P3 | Moss Conduit | After a distant hit, footsteps leave harmless heat decoys for 1s. |
| P4 | Silver Opener | A full-ammo double hit grants one 100 shield lasting 2s. |
| H | Hypercharge basic-attack upgrade | Twin furnace patches gain one rotating 20%-damage ember crossing their gap. |

### Wildgrowth

#### Bramble

Basic: Thorn Halo

Super: Grow a 5-second thorn field at your feet, slowing enemies and dealing 300 damage per second.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Cobalt Lunge | Dash sprouts a 45-unit thorn wake lasting 1s for 12% damage. |
| G2 | Quiet Phase | After immunity, next halo hit pushes its target 25 units farther. |
| G3 | Copper Plating | Shielded dash catches one enemy projectile and turns it into 0.15 ammo. |
| G4 | Velvet Repulse | Knockback plants a harmless root marker; next halo reaches that marker's enemy 10 units farther. |
| P1 | Silver Mend | Regenerating above half health adds a 120 thorn shield every 8s. |
| P2 | Moss Barbs | Reflected hits briefly reveal their attacker for 0.6s. |
| P3 | Static Stride | First close hit while fast extends the speed condition by 0.7s. |
| P4 | Lunar Bulwark | Surviving below 40% health leaves a 0.8s slowing ring on first hit. |
| H | Hypercharge basic-attack upgrade | Thorn halo grows an outer echo ring after 0.3s for 15% damage. |

#### Sprig

Basic: A seed heals the first wounded ally or damages an enemy.

Super: Place a healing field for 6 seconds at the aimed location.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Lunar Relief | Healed allies leave one 90-health seed for you to collect within 3s. |
| G2 | Onyx Snare | Slow field shields its weakest allied occupant for 100 once. |
| G3 | Rust Battery | Haste makes your next healing seed pierce its first healed ally. |
| G4 | Storm Barrier | Shielded allies receive a short 6% reload-speed boost for 1.5s. |
| P1 | Nova Tending | Overhealing converts up to 120 excess healing into a 2s shield. |
| P2 | Hollow Formation | First absorbed spawn hit empowers your next ally heal by 12%. |
| P3 | Solar Dynamo | Healing two allies within 2s grants 8% movement for 1s. |
| P4 | Granite Siphon | Life stolen from enemies also advances your natural regeneration by 0.4s. |
| H | Hypercharge basic-attack upgrade | Seeds bloom on first impact, healing or damaging within 45 units for 20% strength. |

#### Glade

Basic: A slow seed leaves a short slowing patch on impact.

Super: Cover a wide area in seven seconds of slowing, damaging growth.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Rust Snare IV | Slow field's edge briefly entangles exits with a 15% slow for 0.5s. |
| G2 | Static Scorch | Your healing pulse plants a 100-health sapling shield on the weakest ally. |
| G3 | Velvet Tether | Pulled targets carry pollen revealing them to you for 2s. |
| G4 | Ashen Barrier | Knockback leaves a 1s leaf screen reducing incoming projectile damage by 8%. |
| P1 | Quiet Dynamo | First attack after a super hits an extra 10 units beyond its usual collision radius. |
| P2 | Ivory Formation | Reloading while an ally stands in your growth grants both 60 healing once per 3s. |
| P3 | Frost Conduit IV | Distant hits place one fading root; next seed detonates it for 10% damage. |
| P4 | Cobalt Drag | Slowing an already-slowed enemy grants 0.1 ammo, once per 2s. |
| H | Hypercharge basic-attack upgrade | Seed patches spread once into an adjacent 40-unit patch at half duration. |

#### Alder

Basic: Throw two broad returning branches.

Super: Summon 1 ranger companion(s). When they survive, your next charged super uses Thorn Volley. Follow, attack and guard orders are available. Auto-charges in 20 seconds.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Pact Alder · Opening | Rallied ranger's next arrow heals you for 80 on a hit. |
| G2 | Pact Alder · Pivot | Companion shield ends with one 50-unit bramble shove away from ranger. |
| G3 | Pact Alder · Answer | Healing your companion gives its next volley 8% faster projectiles. |
| G4 | Pact Alder · Clutch | Aimed command makes ranger's first hit reveal that target for 1.5s. |
| P1 | Pact Alder · Discipline | Nearby ally protection also reduces ranger's next reload by 0.1s. |
| P2 | Pact Alder · Instinct | Your first hit after ranger misses twice grants it 10% accuracy correction toward target. |
| P3 | Pact Alder · Method | Your slowing hit leaves one branch the ranger can shoot through for 8% damage. |
| P4 | Pact Alder · Masterwork | After three ranger hits on different targets, restore 0.25 player ammo. |
| H | Hypercharge basic-attack upgrade | Returning branches guide one ranger thorn through their return lane for 20% damage. |

### Spore Garden

#### Fern

Basic: Drain enemies in a short cone. Each enemy hit restores some health to you; it does not heal through walls.

Super: Plant a long-lived field that heals allies and damages enemies who contest it.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Crimson Relief | Healing pulse leaves an inward spore trail healing you for 80 over 1s. |
| G2 | Echo Barrier | Team shield sheds a 0.5s pollen slow when first broken. |
| G3 | Feral Snare | Slow-field victims struck by siphon restore 10% more self-healing once. |
| G4 | Frost Patch | Self-heal briefly extends your next siphon cone by 15 units. |
| P1 | Ashen Mend | Regeneration's first tick marks nearby allies for a 60 heal on your next siphon. |
| P2 | Copper Tending | Increased healing grants 8% debuff-duration reduction to its recipient for 1s. |
| P3 | Silver Bloom | Finishing regeneration delay makes next cone reveal hidden enemies it hits for 1s. |
| P4 | Moss Entrance | While spawn shield lasts, missed siphon refunds 0.2 ammo once. |
| H | Hypercharge basic-attack upgrade | Siphon leaves a 0.6s spore echo healing allies in its cone for 15% strength. |

#### Acorn

Basic: Strike a ring around you; the center is safe.

Super: Summon 1 bruiser companion(s). When they survive, your next charged super uses Stampede. Follow, attack and guard orders are available. Auto-charges in 20 seconds.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Pact Acorn · Opening | Rally grants bruiser 12% knockback resistance for 2s. |
| G2 | Pact Acorn · Pivot | Protected bruiser's first blocked hit grants you a 120 shield. |
| G3 | Pact Acorn · Answer | Companion heal lets bruiser step 35 units toward its current target. |
| G4 | Pact Acorn · Clutch | Boosted command adds a second 12%-damage stomp at the charge endpoint. |
| P1 | Pact Acorn · Discipline | Near your bruiser, first enemy hit each 4s restores 70 companion health. |
| P2 | Pact Acorn · Instinct | Your next ring after blocking ally damage has a 10-unit smaller safe center. |
| P3 | Pact Acorn · Method | Combat charge above 90% grants bruiser 8% movement until your next super. |
| P4 | Pact Acorn · Masterwork | Enemies slowed by your ring take 8% more bruiser damage for 1s. |
| H | Hypercharge basic-attack upgrade | Ring produces four outward acorn fragments sharing 20% bonus damage. |

#### Arbutus

Basic: Lob three spores in a triangle over cover.

Super: Summon 1 stalker companion(s). When they survive, your next charged super uses Shellguard. Follow, attack and guard orders are available. Auto-charges in 20 seconds.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Pact Arbutus · Opening | Rally's stalker leaves two false approach footprints for 1.2s. |
| G2 | Pact Arbutus · Pivot | Shielded stalker crosses enemy bodies at 10% higher speed. |
| G3 | Pact Arbutus · Answer | Companion healing purges one slow from stalker. |
| G4 | Pact Arbutus · Clutch | Commanded stalker gains a 40-unit sidestep after its first hit. |
| P1 | Pact Arbutus · Discipline | Your first regenerated health after damage gives stalker a 100 shield. |
| P2 | Pact Arbutus · Instinct | A slowing spore reveals the shortest stalker approach direction for you. |
| P3 | Pact Arbutus · Method | Stalker's second hit on same target restores 0.1 player ammo. |
| P4 | Pact Arbutus · Masterwork | Standing apart makes your next spore triangle rotate 15 degrees toward stalker. |
| H | Hypercharge basic-attack upgrade | Triangle's center spawns a temporary 1s spore hazard for 15% damage. |

#### Bayberry

Basic: Launch a slow berry with a splash impact.

Super: Summon 1 mender companion(s). When they survive, your next charged super uses Overdrive. Follow, attack and guard orders are available. Auto-charges in 20 seconds.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Pact Bayberry · Opening | Rally makes mender's next heal bounce to you at 20% strength. |
| G2 | Pact Bayberry · Pivot | Companion shield protects its first healing target for an additional 100. |
| G3 | Pact Bayberry · Answer | Companion heal stores one 80-health berry for its next allied target. |
| G4 | Pact Bayberry · Clutch | Damage command grants mender a 25%-strength damaging pulse on its next heal. |
| P1 | Pact Bayberry · Discipline | Reloading to full gives your mender 8% faster next healing cycle. |
| P2 | Pact Bayberry · Instinct | Regeneration near mender extends its next heal's reach by 20 units. |
| P3 | Pact Bayberry · Method | Taking reflected damage directs mender's next heal toward you once per 6s. |
| P4 | Pact Bayberry · Masterwork | Your slowing hit marks target; mender heals you 60 if you hit again. |
| H | Hypercharge basic-attack upgrade | Splash berries leave one 100-health pickup for a living teammate, once per attack. |

### Woodland Pact

#### Beech

Basic: Rake three parallel roots after a warning.

Super: Summon 1 spirit companion(s). When they survive, your next charged super uses Spiritburst. Follow, attack and guard orders are available. Auto-charges in 20 seconds.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Pact Beech · Opening | Rally creates a short branch corridor granting spirit 15% speed for 1s. |
| G2 | Pact Beech · Pivot | Spirit shield makes its next pulse reveal struck enemies for 1s. |
| G3 | Pact Beech · Answer | Companion heal extends spirit's next attack reach by 25 units. |
| G4 | Pact Beech · Clutch | Boosted command causes spirit's next burst to displace enemies 20 units outward. |
| P1 | Pact Beech · Discipline | Your regenerated health strengthens next spirit pulse by 8%. |
| P2 | Pact Beech · Instinct | Enemy hitting your thorn reflection is outlined to your spirit for 1s. |
| P3 | Pact Beech · Method | Slowed targets struck by two roots grant spirit a 100 shield. |
| P4 | Pact Beech · Masterwork | Nearby ally reload bonus also lets spirit ignore one 0.3s slow each 6s. |
| H | Hypercharge basic-attack upgrade | Three root lanes briefly join at their tips in a 15%-damage crossbar. |

#### Bracken

Basic: Lob a square of four small beetle blasts.

Super: Summon 2 mortar companion(s). When they survive, your next charged super uses Brambletrap. Follow, attack and guard orders are available. Auto-charges in 20 seconds.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Pact Bracken · Opening | Rallied mortars synchronize their next shots 0.15s apart. |
| G2 | Pact Bracken · Pivot | Companion shield leaves a 35-unit slowing pad beneath each mortar for 1s. |
| G3 | Pact Bracken · Answer | Healing one mortar gives the other 10% of that heal. |
| G4 | Pact Bracken · Clutch | Commanded mortar blasts mark their victims for your next beetle grid's 8% bonus damage. |
| P1 | Pact Bracken · Discipline | Reflecting enemy damage grants nearest mortar 8% faster next shot. |
| P2 | Pact Bracken · Instinct | First slowed enemy per 3s receives a harmless tracking beetle visible for 1.5s. |
| P3 | Pact Bracken · Method | Reloading near both mortars restores 60 health to each once per 4s. |
| P4 | Pact Bracken · Masterwork | Your first ranged hit after regeneration begins grants each living mortar a 100 shield once per 5s. |
| H | Hypercharge basic-attack upgrade | Four beetle impacts trigger one central blast for 15% damage after 0.3s. |

#### Catkin

Basic: Steer three returning seeds launched from your moving position.

Super: Summon 1 hound companion(s). When they survive, your next charged super uses Pincer. Follow, attack and guard orders are available. Auto-charges in 20 seconds.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Pact Catkin · Opening | Rally redirects hound through your next returning seed's position. |
| G2 | Pact Catkin · Pivot | Hound shield leaves a visible paw decoy when it breaks. |
| G3 | Pact Catkin · Answer | Companion heal grants hound 20% slow resistance for 2s. |
| G4 | Pact Catkin · Clutch | Commanded hound's first bite briefly anchors a 50-unit seed-return waypoint. |
| P1 | Pact Catkin · Discipline | Your slowing hit gives hound 10% speed toward that enemy for 1s. |
| P2 | Pact Catkin · Instinct | Hound taking damage while near an ally grants you 0.1 ammo once per 3s. |
| P3 | Pact Catkin · Method | Your returning seed hit advances hound's next bite by 0.1s. |
| P4 | Pact Catkin · Masterwork | Slowing a distant enemy makes your next seed return 12% faster. |
| H | Hypercharge basic-attack upgrade | Steered seeds release one hound-shaped follow-up dart after return for 20% damage. |

#### Asterling

Basic: You and your nearest living companion each cut toward the aimed point; solo, strike only once.

Super: Summon 3 beetle companion(s). When they survive, your next charged super uses Homecoming. Follow, attack and guard orders are available. Auto-charges in 20 seconds.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Pact Asterling · Opening | Rally causes beetles to spread into a three-point defensive fan. |
| G2 | Pact Asterling · Pivot | Shielded beetles each absorb one extra 30 damage from explosions. |
| G3 | Pact Asterling · Answer | Companion heal redistributes excess equally to other living beetles, capped 120. |
| G4 | Pact Asterling · Clutch | Command lets nearest beetle repeat your next cut at 15% strength. |
| P1 | Pact Asterling · Discipline | First slowing hit while separated calls nearest beetle 40 units toward you. |
| P2 | Pact Asterling · Instinct | Beetle takedown adds 8% damage to your next solo cut. |
| P3 | Pact Asterling · Method | Natural regeneration heals one wounded beetle for 50 each second. |
| P4 | Pact Asterling · Masterwork | Reflected damage draws a harmless beetle decoy away from you for 0.8s. |
| H | Hypercharge basic-attack upgrade | Pack cut includes up to two extra companion cuts sharing 25% bonus damage. |

### Starbound

#### Nova

Basic: Plant a star charge. Attack again while it is in flight to detonate it early.

Super: Fire eight piercing rays in all directions, each dealing 828 damage.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Crimson Overdrive | Empowered star detonates into a 35-unit inner pulse for 10% damage. |
| G2 | Lunar Charge | Grenade heal leaves a 100-health star mote accessible for 2s. |
| G3 | Feral Plating | Retreat plants an inert star that copies your next manual detonation for 12% damage. |
| G4 | Rust Sprint | Haste lets your next star be detonated 0.1s earlier, preserving its warning. |
| P1 | Thunder Deadeye | Hitting one close and one far target within 4s grants 0.2 ammo. |
| P2 | Prism Conduit | Full super charge grants manual detonations 10% wider inner splash. |
| P3 | Crimson Scavenge | A takedown leaves an inert star you may detonate for 15% damage within 2s. |
| P4 | Storm Siphon | Lifesteal on a distant star hit grants a 100 shield for 1s. |
| H | Hypercharge basic-attack upgrade | Manual star detonation leaves two delayed 12%-damage orbital sparks at its edges. |

#### Vega

Basic: Wind up a narrow piercing rail shot that banks once from cover.

Super: Send three closely spaced piercing beams down a lane, each dealing 1,050 damage with 880 units of reach.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Thunder Fallback IV | Retreat braces your next rail shot, reducing windup by 0.06s. |
| G2 | Nova Overdrive IV | Empowered rail's first bank emits a 30-unit 10%-damage glass flash. |
| G3 | Copper Reload | Ammo refill gives next shot a visible 0.2s path ghost after firing. |
| G4 | Echo Snare | Slow field lets your next rail shot reveal enemies crossing its line for 1s. |
| P1 | Storm Deadeye | Distant rail hits store one 80-health pickup beside you once per 3s. |
| P2 | Granite Cycle | A takedown gives your next banked shot 8% faster travel. |
| P3 | Iron Opener | Full-ammo shot's first enemy hit grants 10% slow resistance for 1.5s. |
| P4 | Granite Conduit | Charging super while near an ally grants that ally 100 shield once per 6s. |
| H | Hypercharge basic-attack upgrade | Banked rail emits one short perpendicular shard at the wall for 20% damage. |

#### Orbit

Basic: A moon lands in a cross-shaped blast.

Super: Lob a slow, very large bomb dealing 2,500 damage and pushing opponents away from its center. Breaks walls on impact.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Prism Scorch | Burn zone's first shielded ally gains 12% push resistance for 2s. |
| G2 | Hollow Fade | Leaving cloak accelerates next moon's descent by 0.1s with full warning. |
| G3 | Iron Shockwave | Defensive nova draws a 60-unit orbit ring slowing enemies 10% for 1s. |
| G4 | Ivory Tether | Pulled enemy hit by a moon arm grants 0.2 ammo. |
| P1 | Feral Opener | Full-ammo cross's center gains 10% damage against targets below 35% health. |
| P2 | Ashen Dynamo | First kill from a cross restores 0.2 additional ammo. |
| P3 | Copper Payload | Widened moon blasts leave a harmless crater exposing enemy crossings for 1s. |
| P4 | Silver Conduit | Combat charge gained from two different cross arms grants 80 healing. |
| H | Hypercharge basic-attack upgrade | Cross-shaped impacts leave a smaller rotated cross after 0.4s for 15% damage. |

#### Lumen

Basic: Two luminous petals curl away from the central lane.

Super: Create a 4-second field that shields allies inside and heals 250 health per second.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Granite Snare | Shielded allies leaving slow field carry 10% slow resistance for 1.5s. |
| G2 | Ashen Relief | Healing grenade marks an ally; next petal can bend 8 degrees toward them. |
| G3 | Shadow Barrier | Team shield makes the next ally heal grant 0.1 ammo to you. |
| G4 | Static Fallback | Retreat immunity leaves one 80-health light petal on your departure point. |
| P1 | Velvet Entrance | Spawn shield's end grants your next ally heal 15% extra reach. |
| P2 | Echo Mend | First natural recovery tick radiates 50 healing to closest ally within 80 units. |
| P3 | Ember Tending | Increased healing leaves a 100 shield only when it restores an ally above half health. |
| P4 | Wild Bloom | Takedown heal also restores 70 health to your nearest shielded ally. |
| H | Hypercharge basic-attack upgrade | Curving petals reconnect behind their endpoint, healing or damaging once for 20% strength. |

### Resonance

#### Echo

Basic: A delayed, narrow sound beam pierces a lane.

Super: Launch a piercing wave that returns to its launch point, dealing about 1,438 damage on each pass.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Thunder Sprint | Haste lets your next beam sweep its warning 5 degrees before locking. |
| G2 | Storm Battery | Retreat emits a harmless wave revealing enemies within 80 units for 0.8s. |
| G3 | Granite Overdrive | Cloaked empowered beam grants 120 shield only after it hits. |
| G4 | Ashen Charge | Healing grenade's return sound highlights its healed allies for your next beam. |
| P1 | Quiet Conduit | Piercing two enemies shortens your next reload by 0.12s. |
| P2 | Ivory Scavenge | A takedown's ammo bonus leaves a 1s resonant mark on nearest enemy. |
| P3 | Frost Siphon | Executing an enemy with a return wave heals nearest ally for 100. |
| P4 | Shadow Deadeye | A far hit followed by a near hit grants 6 super points. |
| H | Hypercharge basic-attack upgrade | Beam leaves one parallel afterimage at 30-unit offset for 18% damage. |

#### Pulse

Basic: Pulse around yourself, damaging enemies and restoring nearby allies.

Super: Heal nearby allies for 1,600 and deal 1,150 damage to nearby enemies.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Feral Barrier | Self-heal under team shield sends a 40-unit enemy displacement. |
| G2 | Thunder Fallback | Retreat leaves one 0.6s healing pulse for 90 health. |
| G3 | Moss Relief | Pulling an enemy into your healing pulse restores 0.2 ammo. |
| G4 | Cobalt Patch | Haste expands next pulse's ally-healing reach by 20 units. |
| P1 | Static Bloom | Regeneration near an ally grants 8% knockback resistance to both. |
| P2 | Lunar Entrance | A spawn-shield takedown adds 100 healing to next pulse. |
| P3 | Bright Mend | Excess takedown healing converts to a shield capped at 130. |
| P4 | Echo Stride | First boosted heal while fast grants recipient 10% faster next reload. |
| H | Hypercharge basic-attack upgrade | Basic pulse repeats at half radius after 0.25s for 20% strength. |

#### Chorus

Basic: Three notes follow one another through the same lane.

Super: Send five returning support waves that heal allies and hurt enemies on both passes.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Prism Relief | Dashing toward an ally sends them a 100-health musical note. |
| G2 | Velvet Patch | Self-healing nova leaves a 1s healing lane toward your aim. |
| G3 | Iron Barrier | Shielded allies standing in slow field receive one 120 heal. |
| G4 | Ivory Snare | Pulling an enemy across a support wave adds a 0.3s 10% slow. |
| P1 | Feral Tending | Boosted healing's first note grants ally 12% slow resistance. |
| P2 | Ashen Bloom | Distant note hits advance your regeneration by 0.2s each, capped 0.6s. |
| P3 | Copper Entrance | First heal after spawn shield breaks pierces one additional ally. |
| P4 | Rust Mend | Healing an ally below half health shares your next recovery tick at 20%. |
| H | Hypercharge basic-attack upgrade | Every third note becomes a chord with two short side notes sharing 20% strength. |

#### Echohand

Basic: High-mastery narrow attacks. Missing loses most of your pressure; cover and enemy movement matter.

Super: A narrow 4-shot precision super. Predict and line up the opposing team.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Echohand · Opening | First gadget grants a curved 20%-damage echo after your next paired hit. |
| G2 | Echohand · Pivot | Second gadget marks your departure; next shot can pass that mark for 10% speed. |
| G3 | Echohand · Answer | Third gadget gives a 100 shield after both curves hit one enemy. |
| G4 | Echohand · Clutch | Fourth gadget lets next curve pair finish returning 0.15s sooner. |
| P1 | Echohand · Discipline | Executing with a curved hit grants 0.15 ammo once per 3s. |
| P2 | Echohand · Instinct | Full-ammo paired hit heals 70 if both curves connect. |
| P3 | Echohand · Method | Distant paired hit reveals target for 1.2s. |
| P4 | Echohand · Masterwork | Changing strafe direction between curve hits adds 8% next-shot damage. |
| H | Hypercharge basic-attack upgrade | Curve pair leaves two short 12%-damage counter-curves at maximum bend. |

### Looking Glass

#### Prism

Basic: A crystal breaks into four short shards on contact or expiry.

Super: Fire five piercing shards in a cone, each dealing 805 damage and slowing enemies.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Cobalt Charge | Grenade shatters into harmless glass markers revealing struck enemies for 1s. |
| G2 | Quiet Reload | Cloaked reload lets next crystal emit one extra shard, sharing existing damage. |
| G3 | Ivory Sprint | Haste-supercharge cast makes next crystal fragment 0.12s sooner on manual expiry. |
| G4 | Velvet Fallback | Retreat leaves one glass decoy breaking on first enemy hit. |
| P1 | Silver Finisher | A full-ammo execution leaves a 60-unit 12%-damage crystal burst. |
| P2 | Nova Stride | Fast long-range hit grants 10% projectile resistance for 0.8s. |
| P3 | Static Cycle | Reload after an execution creates one 100 shield lasting 2s. |
| P4 | Lunar Opener | Full-ammo shard hits on two targets grant 4 super points. |
| H | Hypercharge basic-attack upgrade | Crystal's fragments each ricochet once, retaining their original remaining range. |

#### Mirage

Basic: Three parallel daggers leave thin gaps between them.

Super: Leave a slowing decoy field behind your dash and briefly conceal your landing.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Frost Fade | Healing cloak leaves a stationary 150-health visual decoy for 1s. |
| G2 | Silver Lunge | Empowered dash sends one harmless knife decoy along an alternate lane. |
| G3 | Lunar Overdrive | Empowered hit from concealment reveals that enemy to you for 2s. |
| G4 | Ivory Phase | Immunity cloak leaves a short-lived mirror reflecting one projectile for 10% damage. |
| P1 | Onyx Finisher | Execution under spawn shield grants 8% speed for 1.5s. |
| P2 | Rust Feast | Takedown healing adds a 100 shield to your next concealment. |
| P3 | Nova Rush | Takedown haste leaves a false afterimage at your old location for 0.7s. |
| P4 | Crimson Brawl | Close slowing hits make your next sidestep ignore enemy collision for 0.2s. |
| H | Hypercharge basic-attack upgrade | Each outer dagger leaves one inward 12%-damage reflection at its endpoint. |

#### Facet

Basic: Lob a prism that bursts in a directional cone facing away from its launch position.

Super: Build a cover on a 40-unit grid after 0.65s; 1860 base HP, 18s lifetime. Limit three structures. Enemies can destroy them; both teams can use their routes. Invalid placements keep your charge.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Facet · Opening | Repaired cover emits a harmless refractive sweep revealing nearby enemies for 0.7s. |
| G2 | Facet · Pivot | Rotating cover redirects your next prism's cone by up to 20 degrees. |
| G3 | Facet · Answer | Opening a gate grants next prism 10% faster flight. |
| G4 | Facet · Clutch | Reinforced cover's first blocked hit grants 100 personal shield. |
| P1 | Facet · Discipline | First slowed target behind owned cover refunds 0.1 ammo. |
| P2 | Facet · Instinct | Reload near an ally repairs your nearest structure for 50. |
| P3 | Facet · Method | First hit after regeneration passes 10% of healing to nearby cover. |
| P4 | Facet · Masterwork | Reflected damage places a 1s crack marker improving your next hit by 8%. |
| H | Hypercharge basic-attack upgrade | Lobbed prism's directional burst creates a rear mini-cone sharing 20% bonus damage. |

#### Gyroscope

Basic: High-mastery narrow attacks. Later rounds spawn from your current position, not the place the burst began. Steer the remaining rounds with your live aim. Missing loses most of your pressure; cover and enemy movement matter.

Super: A narrow 6-shot precision super. Predict and line up the opposing team.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Gyroscope · Opening | First gadget lets next steered fan rotate an additional 10 degrees. |
| G2 | Gyroscope · Pivot | Second gadget leaves a gyro marker granting 8% speed when revisited within 2s. |
| G3 | Gyroscope · Answer | Third gadget's next burst refunds 0.05 ammo per distinct target, capped 0.2. |
| G4 | Gyroscope · Clutch | Fourth gadget stabilizes your next fan's outer pellets at 8% faster speed. |
| P1 | Gyroscope · Discipline | Distant hit while super gains charge grants a 70 shield once per 3s. |
| P2 | Gyroscope · Instinct | Reloading during a strafe reversal grants 0.1 ammo once per reload. |
| P3 | Gyroscope · Method | Full-ammo execution extends active movement boost by 0.5s. |
| P4 | Gyroscope · Masterwork | Two takedowns within 5s let next fan's final pellet pierce once. |
| H | Hypercharge basic-attack upgrade | Final steered round releases a short counter-rotating 20%-damage fan. |

### Harbor Watch

#### Anchor

Basic: Dock Hook

Super: Launch a wall-blocked hook up to 290 units, dealing 1,500 damage and pulling the target toward you.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Thunder Lunge | Healing dash drops a 1s anchor zone resisting your knockback by 20%. |
| G2 | Nova Sprint | Haste slow-field grants your next hook 10% faster outward travel. |
| G3 | Cobalt Shockwave | Nova-pull combo grants 100 shield per target displaced, capped 200. |
| G4 | Wild Phase | Retreat immunity leaves a 40-unit chain segment dealing 10% damage once. |
| P1 | Iron Barbs | Reflecting a close hit adds 20 units to next basic hook's pull distance. |
| P2 | Feral Stride | Takedown while fast restores 0.2 ammo and ends one slow. |
| P3 | Golden Bulwark | Low-health reflection reveals attacker to allies within 150 units for 1s. |
| P4 | Tidal Mend | Recovering health while reloading grants your next basic hit 10% lifesteal. |
| H | Hypercharge basic-attack upgrade | Basic hook drags a short wake, damaging a second nearby enemy for 20% strength. |

#### Brook

Basic: A piercing wave threads through allies and enemies.

Super: Fire a piercing wave that heals each ally for 1,800 or damages each enemy for 1,300.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Rust Patch | Self-heal immunity leaves a 1s wake healing allies for 80. |
| G2 | Moss Battery | Supercharged shield makes next wave ignore its first allied collision for full healing. |
| G3 | Granite Relief | Empowered healing hit grants ally one 100-point damage barrier. |
| G4 | Ashen Snare | Healing in slow field lets next basic wave travel 10% faster. |
| P1 | Quiet Formation | Boosted heal while near ally cleanses 0.3s of that ally's slow. |
| P2 | Ivory Dynamo | Full-ammo wave hitting both teams grants 5 super points. |
| P3 | Ashen Siphon | Leech while spawn-shielded shares 50 health with nearest ally. |
| P4 | Shadow Tending | Close boosted heal adds a 10% slowing ripple against nearby enemies for 0.5s. |
| H | Hypercharge basic-attack upgrade | Wave forks after first ally into two 12%-strength side currents. |

#### Tide

Basic: Two lobbed splashes leave a safe gap in the middle.

Super: Establish a pulling undertow and sweep three returning waves through its approach.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Tidal Snare IV | Immunity inside slow field creates a harmless undertow marker lasting 1.5s. |
| G2 | Crimson Scorch IV | Burn-field cast makes next twin splash pull 15 units inward. |
| G3 | Solar Tether | Grenade-pull hit stores one 15%-damage splash at the victim's last location. |
| G4 | Cobalt Barrier | Shielded dash leaves a 0.8s wake granting allies 8% movement. |
| P1 | Static Mend | First recovery tick enlarges next splash's inner visual ring and radius by 5 units. |
| P2 | Wild Siphon | Leech from both splash lanes grants a 100 shield. |
| P3 | Ivory Brawl | A close explosion hit grants 12% slow resistance for 1s. |
| P4 | Thunder Feast | Takedown heal leaves a 100-health puddle pickup for an ally. |
| H | Hypercharge basic-attack upgrade | Twin splashes create one short connecting surge across their gap for 18% damage. |

#### Drizzle

Basic: A hollow ring of rain leaves a safe center.

Super: Rain eight small bombs around your aim, each dealing 540 damage.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Echo Repulse | Healing knockback makes next rain ring's safe center 8 units smaller. |
| G2 | Feral Scorch | Team-healing fire field creates a 90-health mist on expiry. |
| G3 | Frost Tether | Pulled targets hit by next rain ring refund 0.15 ammo. |
| G4 | Moss Phase | Immunity haste shortens next ring's flight by 0.1s, retaining its warning. |
| P1 | Copper Deadeye | Distant hit creates a 100 shield if you have not been damaged for 3s. |
| P2 | Velvet Opener | Full-ammo hit restores 60 additional health on next regeneration tick. |
| P3 | Storm Scavenge | Takedown ammo adds one 10%-damage droplet to next ring. |
| P4 | Ember Cycle | First reload above 70% health grants 6% incoming-heal bonus for 2s. |
| H | Hypercharge basic-attack upgrade | Ring contracts once after landing, dealing 15% damage along the inner edge. |

### Skyward

#### Kestrel

Basic: Two parallel long-range feather darts.

Super: Fire three long-range piercing bolts, each dealing 1,000 damage and briefly slowing enemies.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Quiet Fallback IV | Retreat grenade plants a 1s feather marker; crossing it grants 8% speed. |
| G2 | Copper Overdrive IV | Empowered dash lets next twin darts converge 10 units toward their center. |
| G3 | Prism Reload | Ammo retreat leaves one 100-health feather pickup at departure. |
| G4 | Solar Snare | Slow-field haste lets next darts ignore one 10% movement slow for 1s. |
| P1 | Echo Deadeye | Distant slowing hit grants a 0.1-ammo refund once per attack. |
| P2 | Velvet Cycle | Reloading while moving sideways grants 6% faster next dart travel. |
| P3 | Wild Opener | Full-ammo twin hit leaves target visible to you for 1.5s. |
| P4 | Bright Conduit | First distant hit after regeneration begins grants 3 super points. |
| H | Hypercharge basic-attack upgrade | Each dart releases a short lateral feather at expiry for 12% damage. |

#### Osprey

Basic: Mark a precise distant impact. The strike lands after a warning and requires line of sight.

Super: Send three long-range slowing bolts through an escape lane.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Bright Fallback IV | Retreat ammo plants a harmless perch revealing enemies within 60 units for 1s. |
| G2 | Thunder Overdrive IV | Empowered immunity reduces next strike's delay by 0.05s, preserving warning. |
| G3 | Nova Reload IV | Supercharged reload grants next distant strike 8% wider footprint. |
| G4 | Silver Snare | Slow-field grenade lets next marked strike reveal nearby bushes for 1s. |
| P1 | Hollow Deadeye | Distant strike hit restarts one recovery tick for 60 health. |
| P2 | Solar Cycle | Leech while reloading grants 10% knockback resistance until next shot. |
| P3 | Granite Opener | Full-ammo strike leech also heals nearest ally for 50. |
| P4 | Lunar Conduit | Close enemy hit adds 8% movement away from that enemy for 1s. |
| H | Hypercharge basic-attack upgrade | Marked strike follows with a second 15%-damage strike at target's previous position. |

#### Talon

Basic: Four quick feathers sweep through a short cone.

Super: Dash forward and launch six piercing blades around your landing point, each dealing 650 damage.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Silver Fade | Cloaked grenade leaves two harmless feather decoys along your approach. |
| G2 | Prism Lunge | Dash-retreat combo grants next cone one extra feather sharing existing damage. |
| G3 | Bright Overdrive | Empowered retreat's first hit extends retreat speed by 0.4s. |
| G4 | Ashen Phase | Immunity haste leaves a 0.6s updraft reducing incoming projectile damage by 10%. |
| P1 | Golden Rush | Takedown haste grants next cone a 15-unit reach extension. |
| P2 | Tidal Brawl | First close hit above 70% health slows target 10% for 0.5s. |
| P3 | Iron Bloom | Regenerating after missing a cone restores 0.1 ammo once per 3s. |
| P4 | Nova Finisher | Low-health execution creates a 120 shield for 1s. |
| H | Hypercharge basic-attack upgrade | Feather cone sweeps back as a narrower 18%-damage return gust. |

#### Wisp

Basic: Dash a short distance through open ground and cut across your departure and arrival. Walls block the dash.

Super: Dash toward the cursor and slash around your landing point.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Ember Fade | Cloak slow-field leaves your departure cut outlined only to you for 1s. |
| G2 | Iron Lunge | Dash fire-field adds one 10%-damage ember cut at the landing edge. |
| G3 | Moss Overdrive | Empowered team heal grants 8% movement toward its weakest recipient for 1s. |
| G4 | Ember Phase | Immunity heal makes next slash hit restore 60 allied health within 60 units. |
| P1 | Velvet Finisher | Execution while fast leaves a 0.5s non-damaging escape decoy. |
| P2 | Lunar Rush | Takedown speed also grants 0.15 ammo when your departure cut hit. |
| P3 | Bright Brawl | Full-ammo close hit adds 12% projectile resistance for 0.6s. |
| P4 | Quiet Bloom | Slowing hit trims regeneration delay by 0.25s once per attack. |
| H | Hypercharge basic-attack upgrade | Departure cut repeats after 0.35s for 20% damage, without another dash. |

### Iron Ward

#### Bulwark

Basic: Shield Shove

Super: Deal 1,250 damage in a wide shockwave and shield nearby allies for 3 seconds.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Solar Lunge | Dash team-heal gives each healed ally 12% push resistance for 2s. |
| G2 | Feral Patch | Self-heal supercharge grants 100 shield if surrounded by two enemies. |
| G3 | Frost Sprint | Haste shield makes next shove 20 units wider against projectiles only. |
| G4 | Moss Shockwave | Nova slow-field creates a short 120-durability projectile barrier at your feet. |
| P1 | Shadow Drag | Spawn shield breaking slows its attacker 10% for 0.5s within 100 units. |
| P2 | Velvet Frame | Takedown haste converts 5% excess healing into shield, capped 130. |
| P3 | Echo Brawl | Close hit immediately after recovery begins heals 70. |
| P4 | Ember Formation | Protecting an ally then scoring a takedown restores them 100 health. |
| H | Hypercharge basic-attack upgrade | Shield shove sends a short 20%-damage shock plate beyond its normal impact point. |

#### Aegis

Basic: Project a short cone: shield and heal allies inside, and strike enemies inside.

Super: Heal and shield nearby teammates, then sustain a smaller protected recovery area.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Shadow Relief | Team-healing fire zone gives healed allies 10% burn resistance for 2s. |
| G2 | Static Barrier | Team-shield immunity lets next cone heal beyond its usual edge by 20 units. |
| G3 | Wild Patch | Empowered self-heal makes next allied shield absorb 80 additional damage. |
| G4 | Tidal Snare | Cloaked slow-field grants a 100 shield to first ally entering it. |
| P1 | Feral Siphon | Lifesteal triggered while shielding an ally shares 25% of that heal. |
| P2 | Thunder Tending | Boosted heal makes reflected damage reveal its attacker for 1s. |
| P3 | Prism Formation | Slowing enemies while near allies grants 0.1 ammo once per 3s. |
| P4 | Crimson Dynamo | Combat charge earned by healing emits a 50-health ally pulse every 6s. |
| H | Hypercharge basic-attack upgrade | Cone's outer rim grants a 120 shield to each ally once per attack. |

#### Bastion

Basic: Three parallel plates pierce a formation.

Super: Place a sustained slowing damage field and briefly shield yourself.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Frost Snare V | Grenade slow-field marks one approach lane for your next plate's 10% bonus damage. |
| G2 | Cobalt Scorch | Burning dash leaves one stationary 120-durability plate blocking a projectile. |
| G3 | Static Tether | Pull-retreat grants 8% damage resistance if both movements displace enemies. |
| G4 | Golden Barrier | Team-shield haste gives next parallel plates 10% faster travel. |
| P1 | Wild Dynamo | Executing inside your field restores 0.15 ammo. |
| P2 | Onyx Formation | Ally protection while above half health grants 100 shield every 8s. |
| P3 | Thunder Conduit V | Takedown ammo creates one 0.6s slowing seam beneath you. |
| P4 | Bright Drag | Spawn shield's first slowing hit extends slow by 0.15s. |
| H | Hypercharge basic-attack upgrade | Outside plates briefly connect at maximum range for one 18%-damage crossbar. |

#### Rampart

Basic: Battering Step

Super: Charge into cover, smash nearby walls, slam enemies and briefly shield yourself.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Shadow Lunge | Ammo dash adds a 10%-damage impact against enemies at its endpoint. |
| G2 | Static Plating | Shielded fire zone gives next basic step 15 units farther travel. |
| G3 | Wild Repulse | Push-then-pull combo reduces next basic attack recovery by 0.12s. |
| G4 | Tidal Tether | Retreat after pull leaves a 1s breach marker granting allies 8% speed. |
| P1 | Onyx Brawl | Executing a close target makes next step ignore enemy-body collision for 0.3s. |
| P2 | Thunder Formation | Super charge earned near an ally restores nearest owned shield for 60. |
| P3 | Prism Drag | Slowing hit above 70% health grants 12% knockback resistance for 1s. |
| P4 | Silver Frame | First close hit while at full health creates a 100 shield. |
| H | Hypercharge basic-attack upgrade | Battering step leaves a delayed 20%-damage shockwave along the traveled path. |

### Stonebreakers

#### Golem

Basic: Seismic Circle

Super: Establish a six-second slowing damage field that protects allies standing inside.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Frost Lunge | Shielded dash deposits one temporary stone blocking a single projectile. |
| G2 | Moss Plating | Shielded nova hardens your next seismic hit for 10% more center damage. |
| G3 | Ember Patch | Healing knockback leaves a 1s 10% slow at your previous position. |
| G4 | Golden Sprint | Haste dash lets your next circle's outer edge reach 12 units farther. |
| P1 | Wild Stride | First full-ammo hit while fast grants 100 shield. |
| P2 | Onyx Bulwark | Low-health full-ammo hit advances recovery by 0.5s. |
| P3 | Thunder Mend | Recovering 300 health empowers next slow by an additional 0.15s. |
| P4 | Prism Barbs | Reflecting a distant hit grants 8% movement toward attacker for 1s. |
| H | Hypercharge basic-attack upgrade | Seismic circle adds three small delayed outward cracks sharing 20% bonus damage. |

#### Atlas

Basic: Skipping Boulder

Super: Slam a wide area, then pull nearby opponents inward through a three-second gravity field.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Copper Lunge | Empowered dash rolls a short boulder trail for 12% damage. |
| G2 | Velvet Shockwave | Team-healing nova grants a 100 shield to allies hit by both effects. |
| G3 | Lunar Phase | Immunity supercharge creates a 1s marker where next boulder can bank once. |
| G4 | Onyx Plating | Healing shield makes next boulder restore 60 health on its second skip. |
| P1 | Bright Formation | Reflection near allies grants them 8% push resistance for 1s. |
| P2 | Golden Drag | Slowing a target on a later skip refunds 0.15 ammo. |
| P3 | Tidal Frame | Long-range first hit adds 10% slow resistance for 1.5s. |
| P4 | Rust Brawl | Close hit that gains super charge stores one 80-health stone pickup. |
| H | Hypercharge basic-attack upgrade | Every boulder skip emits two 10%-damage gravel chips perpendicular to travel. |

#### Tumble

Basic: Two side-by-side stones land a moment apart.

Super: Throw a line of three bombs across the aimed location, each dealing 1,150 damage.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Moss Scorch | Burning nova causes next pair to leave a 0.5s 10% slow between landings. |
| G2 | Ember Repulse | Shield knockback makes the later stone land 0.08s sooner. |
| G3 | Golden Fade | Cloaked dash leaves a harmless false landing ring for 0.6s. |
| G4 | Prism Shockwave | Haste nova makes next stones travel in a 10-unit tighter formation. |
| P1 | Tidal Cycle | Reloading after hitting both stones grants 0.1 extra ammo. |
| P2 | Rust Deadeye | Distant slowing hit highlights target's last position for 1.5s. |
| P3 | Prism Opener | Full-ammo close landing grants 8% damage resistance for 1s. |
| P4 | Golden Scavenge | Takedown ammo upgrades next outer splash to reveal enemies for 1s. |
| H | Hypercharge basic-attack upgrade | Second stone's blast skips once 35 units farther for 18% damage. |

#### Pebble

Basic: Three small stones land in a forward line.

Super: Lob a four-bomb grid that damages fighters and breaks walls around each landing.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Ember Scorch | Burning knockback gives next stone trail one 12%-damage trailing chip. |
| G2 | Quiet Fade | Cloaked retreat gives your next pebble landing a 0.5s 10% slow. |
| G3 | Copper Shockwave | Healing nova leaves a 90-health pebble pickup near its center. |
| G4 | Hollow Tether | Pulling enemies through your fire field grants 120 shield once. |
| P1 | Crimson Opener | Full-ammo widened blast turns one outer hit into a 0.1-ammo refund. |
| P2 | Moss Scavenge | Leech from a takedown leaves one 70-health pickup for nearest ally. |
| P3 | Cobalt Cycle | Close hit during reload accelerates next stone's flight by 10%. |
| P4 | Iron Deadeye | Long-range hit near an ally grants both 10% slow resistance for 1s. |
| H | Hypercharge basic-attack upgrade | Each trail's final impact rolls back 40 units for 20% damage. |

### Demolition Union

#### Flint

Basic: Five heavy fragments spread at close range.

Super: Fire three tightly grouped piercing slugs, each dealing about 978 damage. Breaks walls on impact.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Silver Sprint | Cloaked haste makes next spread's two outer fragments converge 6 degrees. |
| G2 | Solar Fallback | Retreat heal drops a 100-durability scrap plate intercepting one projectile. |
| G3 | Feral Reload | Supercharged reload gives next close hit 10% more knockback resistance for you. |
| G4 | Frost Charge | Shielded grenade marks target for your next central pellet's 12% bonus damage. |
| P1 | Ashen Opener | Full-ammo distant pellet hits restore 0.05 ammo each, capped 0.15. |
| P2 | Copper Finisher | Execution grants one 15%-damage fragment toward nearest visible enemy. |
| P3 | Silver Stride | Lifesteal above 70% health converts up to 100 healing into shield. |
| P4 | Moss Cycle | Reloading after a close takedown starts regeneration 0.5s earlier. |
| H | Hypercharge basic-attack upgrade | Central fragment splits behind its first enemy into two 12%-damage pellets. |

#### Fuse

Basic: One round shell lands in a circular blast.

Super: Launch five bombs around the aimed point, passing over walls. Breaks walls on impact.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Echo Scorch | Retreat fire-field grants next shell one 40-unit sideways bounce before detonation. |
| G2 | Bright Repulse | Knockback slow-field lets next blast reveal displaced enemies for 1.5s. |
| G3 | Thunder Shockwave | Team-shield nova leaves a 0.8s safe perch granting 10% lob resistance. |
| G4 | Prism Tether | Pull grenade makes next shell's center hit restore 0.2 ammo. |
| P1 | Prism Payload | Wide blast hitting three enemies grants 5 super points once per shell. |
| P2 | Crimson Conduit | Slowing an enemy with splash leaves a 0.6s visible fuse marker. |
| P3 | Storm Stride | Moving fast after a splash hit grants 8% damage resistance until reload finishes. |
| P4 | Hollow Dynamo | First blast after super leaves a 0.5s 10% slowing crater. |
| H | Hypercharge basic-attack upgrade | Shell explodes into four small secondary puffs sharing 20% bonus damage. |

#### Burst

Basic: Four shots follow the same lane in a timed burst.

Super: Fire a heavy breaching shell that breaks cover on impact and damages fighters in its path.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Static Battery | Supercharged slow-field steadies next burst's final round for one pierce. |
| G2 | Wild Overdrive | Empowered pull's next burst grants 100 shield if all four rounds connect. |
| G3 | Tidal Charge | Retreat grenade leaves a harmless tracer decoy for 1s. |
| G4 | Crimson Reload | Empowered reload lets next burst's first miss accelerate its remaining rounds by 8%. |
| P1 | Thunder Stride | Spawn shield stores one blocked hit as 10% bonus final-round damage. |
| P2 | Nova Cycle | First takedown during reload instantly restores an extra 0.15 ammo. |
| P3 | Hollow Opener | Full-ammo slowing hit grants next round 8% bonus damage once. |
| P4 | Solar Finisher | Distant execution marks your next reload as 0.12s shorter. |
| H | Hypercharge basic-attack upgrade | Every burst's fourth round creates a narrow 20%-damage breaching aftershot. |

#### Rivet

Basic: Three parallel bolts pierce their separate lanes.

Super: Fire seven rivets while establishing a temporary protective firing position.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Nova Reload | Ammo immunity lets next middle bolt continue through one additional enemy. |
| G2 | Cobalt Sprint | Haste fire-zone lets next three bolts alternate 8-degree outward and inward offsets. |
| G3 | Quiet Fallback | Cloaked retreat leaves three 90-durability scrap nails blocking one projectile each. |
| G4 | Copper Overdrive | Empowered team shield grants 8% faster reload to allies for 1s. |
| P1 | Ivory Siphon | Full-ammo lifesteal on three lanes heals nearest ally for 80. |
| P2 | Frost Deadeye | Distant hit that gains charge adds 10% movement for 0.6s. |
| P3 | Shadow Conduit | Takedown healing plants a 100 shield at your current firing position. |
| P4 | Velvet Scavenge | A takedown's ammo bonus makes next side rails 10 units wider apart. |
| H | Hypercharge basic-attack upgrade | Side rails connect behind their first targets for a 15%-damage magnetic snap. |

### Nightfall

#### Nyx

Basic: Two crossing blades bend inward.

Super: Cloak for 3 seconds, gain 35% movement speed for 2.5 seconds and empower your next attack by 30%.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Velvet Fade | Cloaked fire-field leaves a 1s false shadow traveling toward your aim. |
| G2 | Nova Lunge | Dash team-heal grants 8% speed away from the closest enemy for 1s. |
| G3 | Ivory Overdrive | Empowered team shield grants next crossed blades 10% faster convergence. |
| G4 | Silver Phase | Immunity team shield makes next close hit restore 0.15 ammo. |
| P1 | Frost Feast | Takedown healing also extends your current concealment by 0.3s. |
| P2 | Shadow Brawl | Close takedown ammo makes next crossing blades pierce one additional target. |
| P3 | Thunder Bloom | First hit after regeneration begins grants a 100 shadow shield. |
| P4 | Storm Finisher | Execution while reloading leaves a 0.5s 10% slow at target's location. |
| H | Hypercharge basic-attack upgrade | Crossed blades form a delayed central X for 20% damage if either first blade hit. |

#### Shade

Basic: A curving sickle returns for a second pass.

Super: Fire two piercing blades. Each deals 1,000 damage and restores up to 550 health when it hits an enemy.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Static Fade | Cloaked supercharge grants next returning sickle a 10% wider return arc. |
| G2 | Ivory Lunge | Dash grenade leaves a harmless sickle decoy along your old aim. |
| G3 | Tidal Overdrive | Empowered dash lets next return hit heal you for 80. |
| G4 | Velvet Phase | Retreat immunity lets you relocate next sickle's return endpoint by 25 units. |
| P1 | Silver Brawl | Close takedown haste grants a 100 shield until the next attack. |
| P2 | Moss Finisher | Executing while regenerating shares 100 healing with nearest ally. |
| P3 | Static Feast | Takedown reload makes next sickle return 15% faster. |
| P4 | Solar Rush | Full-ammo attack during takedown haste reveals struck enemies for 1.5s. |
| H | Hypercharge basic-attack upgrade | Sickle's returning half leaves a fading 18%-damage crescent behind it. |

#### Reaper

Basic: A broad scythe sweep hits everything in its cone.

Super: Sweep three life-draining blades and gain a brief movement burst.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Wild Fade | Team-shield cloak leaves a 1s spectral copy with 120 health. |
| G2 | Rust Lunge | Dash knockback strengthens next sweep's outer edge by 10%. |
| G3 | Solar Overdrive | Empowered pull marks up to two targets for 60 lifesteal each. |
| G4 | Onyx Phase | Immunity pull makes next cone briefly resist all knockback for 0.5s. |
| P1 | Prism Finisher | Executing an enemy starts one extra 80-health recovery tick. |
| P2 | Cobalt Feast | Takedown regeneration grants next sweep 12% slow resistance for 1s. |
| P3 | Iron Rush | Takedown ammo leaves one short 15%-damage spectral slash at the victim. |
| P4 | Feral Entrance | Spawn shield ending grants 8% movement toward lowest-health visible enemy for 1s. |
| H | Hypercharge basic-attack upgrade | Swept enemies leave spectral marks; your next basic consumes them for 15% damage. |

#### Fang

Basic: Two delayed crossing cuts strike a compact X.

Super: Dash toward your aim and sweep four close-range piercing blades from the new position.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Rust Fade | Cloaked dash leaves one 0.7s harmless crossing-blade decoy. |
| G2 | Velvet Lunge | Supercharged dash's next X applies a 10% slow for 0.6s. |
| G3 | Onyx Overdrive | Empowered grenade grants 100 shield if both crossing cuts hit afterward. |
| G4 | Crimson Phase | Immunity dash lets next X's second cut track 15 units toward first target. |
| P1 | Frost Brawl | Close hit under spawn shield refunds 0.1 ammo. |
| P2 | Shadow Finisher | Execution charge also cancels 0.1s of next attack's delay. |
| P3 | Hollow Feast | Takedown healing gives a second 60 heal when you leave close range. |
| P4 | Storm Rush | Execution during takedown haste extends haste by 0.5s, once per kill. |
| H | Hypercharge basic-attack upgrade | Second crossing cut repeats along the opposite diagonal for 20% damage. |

### Deadeye

#### Scope

Basic: A single thin, fast slug rewards careful aim.

Super: Fire a narrow piercing rail shot up to 950 units for 2,800 damage. Cover blocks it.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Velvet Fallback IV | Retreat pull braces next shot against recoil, granting 8% faster projectile travel. |
| G2 | Lunar Overdrive IV | Empowered immunity marks one target; next hit reveals them for 2s. |
| G3 | Velvet Reload | Supercharged ammo refill gives next shot a 25-unit piercing continuation after first hit. |
| G4 | Rust Snare | Slow-field grenade grants next distant hit a 120 shield. |
| P1 | Thunder Drag | Slowing a target reveals their last movement direction for 1s. |
| P2 | Onyx Deadeye | Far hit while armored shortens next reload by 0.12s. |
| P3 | Crimson Cycle | First hit after a complete reload applies an extra 0.1s slow. |
| P4 | Storm Opener | Full-ammo hit above 70% health heals you for 70. |
| H | Hypercharge basic-attack upgrade | Slug leaves a delayed 18%-damage precision echo along its final 120 units. |

#### Quill

Basic: Loose a piercing arrow, then pin a short-lived damaging patch at the selected range.

Super: Loose one piercing arrow for 2,100 damage that slows enemies for 2.6 seconds. Range: 850 units.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Rust Fallback IV | Retreat haste leaves a 0.8s feather marker slowing pursuers 10%. |
| G2 | Storm Overdrive IV | Empowered haste lets next arrow's pinned patch last 0.4s longer. |
| G3 | Tidal Reload | Shielded ammo makes next arrow's first allied crossing grant 80 shield. |
| G4 | Storm Snare | Healing slow-field makes next pinned patch heal you 60 when entered. |
| P1 | Nova Deadeye | Distant hit while fast gives 10% slow resistance for 1s. |
| P2 | Ivory Cycle | Fully reloading after gaining super charge adds 10% arrow travel speed. |
| P3 | Frost Opener | Full-ammo hit grants 0.15 ammo if target is already pinned. |
| P4 | Ember Conduit | First recovery tick while super is charging leaves a 100-health feather pickup. |
| H | Hypercharge basic-attack upgrade | Pinned patch fires one short return arrow toward you for 20% damage. |

#### Sable

Basic: Fire a heavy cannon while recoiling backward. Cover blocks the retreat.

Super: Fire a 2,600-damage piercing shot up to 900 units, then retreat 135 units away from your aim. Walls block both.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Shadow Fallback IV | Retreat supercharge makes next cannon's recoil leave a 0.5s smoke decoy. |
| G2 | Static Overdrive IV | Empowered grenade adds a 30-unit 12%-damage shock ring at impact. |
| G3 | Wild Reload IV | Ammo dash braces next recoil to stop before a nearby hazard. |
| G4 | Velvet Snare | Slow-field retreat leaves one 120-durability shield facing your old aim. |
| P1 | Feral Deadeye | Full-ammo distant hit converts recoil distance into shield, capped 100. |
| P2 | Thunder Cycle | Reloading above 70% health grants 12% knockback resistance for 1s. |
| P3 | Tidal Opener | Full-ammo hit while armored pushes struck enemy 20 units farther. |
| P4 | Ashen Conduit | Slowing a target grants 8% movement directly away for 1s. |
| H | Hypercharge basic-attack upgrade | Cannon recoil launches one short rear exhaust blast for 20% damage. |

#### Needle

Basic: A fine piercing needle carries lingering poison.

Super: Briefly brace yourself and fire two extremely narrow piercing shots.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Wild Fallback IV | Retreat cloak makes next poisoned target leave a 1s visible trail. |
| G2 | Tidal Overdrive IV | Empowered nova primes next needle to spread a 10%-strength poison splash within 35 units. |
| G3 | Crimson Reload IV | Ammo slow-field grants 100 shield if your next poison finishes all ticks. |
| G4 | Moss Snare | Burning slow-field makes next needle pierce one extra target at 20% damage. |
| P1 | Bright Deadeye | Distant poison's first tick grants 2 super points once per needle. |
| P2 | Frost Cycle | Reloading while an enemy is poisoned grants 10% projectile resistance for 0.8s. |
| P3 | Ivory Opener | Full-ammo poison's final tick marks enemy for 8% extra next-hit damage. |
| P4 | Cobalt Conduit | A poisoned enemy reflecting damage grants you 60 healing once per 3s. |
| H | Hypercharge basic-attack upgrade | Needle plants a short-lived venom splinter that bursts for 15% damage after poison ends. |

### Pit Crew

#### Aster

Basic: Aim at your parked mech to repair it with an ammo cell; otherwise fire a weak piercing rivet.

Super: Summon your Aster mech. E boards or exits; hold R outside to repair. Mech super: Repulsor Array.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Aster · Opening | Boarding drops a 100-health repair cell only you can collect outside mech. |
| G2 | Aster · Pivot | Exiting gives parked mech a directional 200 shield for 2s. |
| G3 | Aster · Answer | Boarding near allies briefly gives them 10% explosion resistance. |
| G4 | Aster · Clutch | Exiting with less than half mech health purges one slow from pilot. |
| P1 | Aster · Discipline | Low-health mech reflection lets next repair rivet heal 12% more. |
| P2 | Aster · Instinct | Slowing a target makes your next unpiloted rivet pierce once. |
| P3 | Aster · Method | First recovered pilot health repairs nearest parked mech for 60. |
| P4 | Aster · Masterwork | Mech reflecting a close hit grants pilot 0.1 ammo once per 3s. |
| H | Hypercharge basic-attack upgrade | Unpiloted repair rivet chains 15% repair to an ally mech; piloted hit emits 15%-damage scrap. The piloted scrap echo follows the current mech basic direction; it does not copy the mech super. |

#### Axle

Basic: Strike narrow wedges in front, then behind.

Super: Summon your Axle mech. E boards or exits; hold R outside to repair. Mech super: Burnout.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Axle · Opening | Boarding makes next rear wedge shove enemies 20 additional units. |
| G2 | Axle · Pivot | Exiting leaves a 1s spinning wrench marker for 12% damage. |
| G3 | Axle · Answer | Boarding after a repair grants a 120 shield. |
| G4 | Axle · Clutch | Exiting near an enemy grants pilot 8% movement sideways for 1s. |
| P1 | Axle · Discipline | Close slowing hit restores 50 parked-mech health once per 2s. |
| P2 | Axle · Instinct | Recovered health above half grants next rear wedge 15 units extra reach. |
| P3 | Axle · Method | Mech reflection near an ally gives both 60 healing once per 4s. |
| P4 | Axle · Masterwork | Low-health close hit adds 10% reload speed for one reload. |
| H | Hypercharge basic-attack upgrade | Front and rear wedge hits leave a delayed 15%-damage connecting sweep. While piloted, current mech basic leaves a short rear 20%-damage wrench sweep. |

#### Becket

Basic: Lob two compact cells in a forward line over cover.

Super: Summon your Becket mech. E boards or exits; hold R outside to repair. Mech super: Thorn Reactor.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Becket · Opening | Boarding primes next two cells to land 0.08s farther apart in time. |
| G2 | Becket · Pivot | Exiting leaves a harmless pair of decoy cell warnings for 0.6s. |
| G3 | Becket · Answer | Boarding after repairing your mech adds 150 temporary mech armor. |
| G4 | Becket · Clutch | Exiting gives next lobbed cell a 40-unit safer landing offset toward pilot. |
| P1 | Becket · Discipline | First recovery tick makes next two-cell hit restore 0.1 ammo. |
| P2 | Becket · Instinct | Ally-near reflection grants your mech 12% slow resistance for 1s. |
| P3 | Becket · Method | Close low-health hit releases a 10%-damage defensive cell. |
| P4 | Becket · Masterwork | High-health movement boost also accelerates next cell flight by 8%. |
| H | Hypercharge basic-attack upgrade | Cell pair leaves a 0.7s thorn arc between landings for 18% damage. While piloted, current mech basic leaves one 18%-damage thorn pulse at first impact. |

#### Gear

Basic: Throw a key that drags and returns.

Super: Summon your Gear mech. E boards or exits; hold R outside to repair. Mech super: Rear Guard.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Gear · Opening | Boarding stores the current key-return endpoint for a 100-shield pickup. |
| G2 | Gear · Pivot | Exiting immediately recalls an airborne key at 12% faster speed. |
| G3 | Gear · Answer | Boarding near an enemy extends next key's drag by 15 units. |
| G4 | Gear · Clutch | Exiting grants next returning key 10% healing from damage dealt. |
| P1 | Gear · Discipline | Low-health reflection grants 8% pilot movement until next attack. |
| P2 | Gear · Instinct | Close slowing key hit grants 0.1 ammo on its return. |
| P3 | Gear · Method | Recovered health while fast makes next key ignore first enemy's body on return. |
| P4 | Gear · Masterwork | Reflection near ally leaves a 1s 100-durability rear plate. |
| H | Hypercharge basic-attack upgrade | Returning key produces two short 10%-damage cog arcs when it reaches you. While piloted, current mech basic produces two short rear 10%-damage cog arcs. |

### Ignition

#### Cobalt

Basic: Fire a stronger forward cone and a weaker backward exhaust blast.

Super: Summon your Cobalt mech. E boards or exits; hold R outside to repair. Mech super: Twin Siege.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Cobalt · Opening | Boarding's next backblast creates a 100-durability exhaust shield. |
| G2 | Cobalt · Pivot | Exiting grants next front cone 8% bonus damage only beyond half reach. |
| G3 | Cobalt · Answer | Boarding after a miss lets next rear blast reach 15 units farther. |
| G4 | Cobalt · Clutch | Exiting leaves a 0.8s exhaust strip granting allies 8% movement. |
| P1 | Cobalt · Discipline | Reflection near allies empowers next rear blast by 10%. |
| P2 | Cobalt · Instinct | Close hit below 40% health restores 0.15 ammo once per 3s. |
| P3 | Cobalt · Method | Slowing hit above 70% health adds 10% incoming-heal bonus for 1s. |
| P4 | Cobalt · Masterwork | Recovered health near allies repairs your occupied mech for 60 once per 3s. |
| H | Hypercharge basic-attack upgrade | Front cone leaves one 20%-damage rearward exhaust echo after 0.25s. While piloted, current mech basic leaves one short 20%-damage rear exhaust echo. |

#### Ember

Basic: Defend every side with four outward cogs.

Super: Summon your Ember mech. E boards or exits; hold R outside to repair. Mech super: Field Hospital.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Ember · Opening | Boarding leaves four small 60-durability plates around parked pilot location. |
| G2 | Ember · Pivot | Exiting gives next outward cogs 10% faster travel. |
| G3 | Ember · Answer | Boarding near a wounded ally heals them for 100. |
| G4 | Ember · Clutch | Exiting stores a 120 shield if no enemy is within 100 units. |
| P1 | Ember · Discipline | Slowing hit above 70% health restores 60 health to nearest ally. |
| P2 | Ember · Instinct | Recovery near an ally grants both 10% burn resistance for 1.5s. |
| P3 | Ember · Method | Low-health reflected damage reduces next reload by 0.1s. |
| P4 | Ember · Masterwork | Close slow on two enemies creates a 100 shield once per attack. |
| H | Hypercharge basic-attack upgrade | Outward cogs return halfway for an additional shared 20% damage. While piloted, current mech basic leaves a 100-health ally pickup once per attack instead of extra damage. |

#### Flintlock

Basic: Wind up a short splash cannon.

Super: Summon your Flintlock mech. E boards or exits; hold R outside to repair. Mech super: Scatterrail.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Flintlock · Opening | Boarding braces next splash cannon, reducing windup by 0.05s. |
| G2 | Flintlock · Pivot | Exiting leaves a 1s flare revealing enemies within 65 units. |
| G3 | Flintlock · Answer | Boarding from a repaired mech grants 8% faster next reload. |
| G4 | Flintlock · Clutch | Exiting gives next cannon splash a 10-unit larger outer radius. |
| P1 | Flintlock · Discipline | Recovery near allies primes next hit to heal nearest ally for 80. |
| P2 | Flintlock · Instinct | Low-health reflection creates a 100 shield on your parked mech. |
| P3 | Flintlock · Method | Slowing close hits add 10% projectile resistance for 0.8s. |
| P4 | Flintlock · Masterwork | Natural regeneration makes next cannon's center reveal target for 1.5s. |
| H | Hypercharge basic-attack upgrade | Splash cannon scatters three short 8%-damage flares behind impact. While piloted, current mech basic releases three short 8%-damage flares behind its first impact. |

#### Crosswire

Basic: High-mastery narrow attacks. Later rounds spawn from your current position, not the place the burst began. Missing loses most of your pressure; cover and enemy movement matter.

Super: A narrow 6-shot precision super. Banks off every wall within its range.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Crosswire · Opening | First gadget lets next offset rails switch left-right order halfway through burst. |
| G2 | Crosswire · Pivot | Second gadget makes final rail hit create a 100 shield. |
| G3 | Crosswire · Answer | Third gadget's first distant hit refunds 0.15 ammo. |
| G4 | Crosswire · Clutch | Fourth gadget leaves a 1s harmless offset firing decoy. |
| P1 | Crosswire · Discipline | Takedown ammo gives next super-charging hit a 10%-damage side spark. |
| P2 | Crosswire · Instinct | Distant hit while fast grants 8% resistance to slows for 1.2s. |
| P3 | Crosswire · Method | Executing with final rail halves next recovery by at most 0.15s. |
| P4 | Crosswire · Masterwork | Full-ammo takedown places a 100 shield at your departure point. |
| H | Hypercharge basic-attack upgrade | Every rail pair connects once across its lane gap for 15% damage. |

### Gridkeepers

#### Relay

Basic: Fire through your nearest deployed turret: it becomes the firing origin. Without a turret, fire from yourself.

Super: Deploy a destructible turret that fires at visible enemies for fifteen seconds.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Granite Snare V | Supercharged slow-field makes next turret-origin shot reveal target for 1.5s. |
| G2 | Golden Scorch | Burning grenade repairs your nearest turret for 120 if it hits an enemy. |
| G3 | Cobalt Tether | Pull-dash gives nearest turret a 200 shield for 1s. |
| G4 | Hollow Barrier | Shielded retreat lets next player-origin shot leave a turret-return tracer for 10% damage. |
| P1 | Silver Dynamo | Turret takedown restores 0.1 additional player ammo. |
| P2 | Echo Formation | Ally-near spawn shield also shields your nearest turret for 100. |
| P3 | Ember Conduit V | Combat-charged super primes turret's first shot for 10% faster travel. |
| P4 | Solar Drag | Turret slowing hit causes your next basic on that target to heal you 60. |
| H | Hypercharge basic-attack upgrade | A turret-origin basic forks back through your position for 20% damage. |

#### Cipher

Basic: A piercing code ribbon weaves through a lane.

Super: Build a line of three overlapping damage zones across the aimed approach.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Shadow Snare V | Nova slow-field stores one encrypted 15%-damage pulse at its center. |
| G2 | Static Scorch IV | Burning slow-field's first hit reveals enemy movement direction for 1.5s. |
| G3 | Wild Cutter | Breaching nova leaves a 1s code lane granting allies 8% movement. |
| G4 | Rust Tether | Healing pull encrypts healed allies with one 100-point damage barrier. |
| P1 | Feral Dynamo | Full-ammo hit that gains charge makes next ribbon pierce an extra target. |
| P2 | Ashen Formation | Ally-near full-health ribbon hit grants a 100 shield. |
| P3 | Prism Conduit IV | Low-health charging hit reduces regeneration delay by 0.4s. |
| P4 | Crimson Drag | Slowing hit above 70% health marks target for 8% bonus next ribbon damage. |
| H | Hypercharge basic-attack upgrade | Ribbon leaves a perpendicular 18%-damage firewall segment at first enemy contact. |

#### Magnet

Basic: Two bankable hooks tug enemies slightly inward.

Super: Create a gravity well that damages and pulls enemies toward its center without moving them through walls.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Frost Snare VII | Healing slow-field adds a 15-unit inward tug on next twin-hook hit. |
| G2 | Moss Scorch IV | Team-shield burn-field creates a 1s magnetic plate blocking one projectile. |
| G3 | Thunder Tether | Shielding pull gives allies 12% knockback resistance for 2s. |
| G4 | Lunar Barrier | Team shield followed by pull stores 100 shielding on your next allied contact. |
| P1 | Lunar Bloom | Regenerated health makes next bounced hook reveal its target for 1s. |
| P2 | Feral Frame | First widened impact while full health grants 0.15 ammo. |
| P3 | Ashen Drag | Slowing both hooks on one target creates a 100 shield. |
| P4 | Tidal Payload | Widened impact near an ally grants that ally 8% movement for 1s. |
| H | Hypercharge basic-attack upgrade | Hooks connect after first bank, producing one 20%-damage inward snap. |

#### Sentry

Basic: Four sequential nodes sweep an entryway.

Super: Place a destructible long-lived watchtower that fires piercing shots down visible lanes.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Lunar Snare IV | Combined slow and burn field primes next watchtower shot to reveal target for 1s. |
| G2 | Onyx Scorch IV | Healing fire-field repairs watchtower for 100 per healed ally, capped 200. |
| G3 | Rust Cutter | Breach slow-field leaves a 1s warning beam slowing first crossing 10%. |
| G4 | Moss Tether | Shielded pull grants watchtower 10% fire-rate boost for its next shot. |
| P1 | Bright Dynamo | Ally-near charging hit shields watchtower for 100 once per 5s. |
| P2 | Golden Formation | Protecting ally while full health increases next sweep's final node by 10% damage. |
| P3 | Solar Conduit IV | Low-health charge gain makes next watchtower hit heal you 60. |
| P4 | Hollow Drag | Slowing hit while fast redirects next sweep's first node 10 degrees toward target. |
| H | Hypercharge basic-attack upgrade | Sweep's final node leaves a 0.7s 18%-damage sentry line along its path. |

### Foundations

#### Abutment

Basic: Slam a footing at your aim. Repair your own construction caught in the impact.

Super: Build a wall on a 40-unit grid after 0.65s; 1500 base HP, 18s lifetime. Limit three structures. Enemies can destroy them; both teams can use their routes. Invalid placements keep your charge.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Abutment · Opening | Repairing a wall grants its nearest ally a 100 shield. |
| G2 | Abutment · Pivot | Rotating cover leaves a 0.8s impact marker for 12% damage. |
| G3 | Abutment · Answer | Holding a gate open makes next footing hammer slow 10% for 0.6s. |
| G4 | Abutment · Clutch | Reinforcing a wall lets your next hammer repair 15% more structure health. |
| P1 | Abutment · Discipline | Slowing an enemy near your wall restores 0.1 ammo once per 3s. |
| P2 | Abutment · Instinct | Reloading near an ally repairs weakest nearby structure for 60. |
| P3 | Abutment · Method | First recovery tick after a hit gives next hammer a 10-unit wider repair area. |
| P4 | Abutment · Masterwork | Reflected hit creates a 100 shield on nearest wall once per 5s. |
| H | Hypercharge basic-attack upgrade | Footing hammer sends one short 20%-damage crack outward from nearest owned wall. |

#### Brickwork

Basic: Lay three delayed floor impacts across the aimed lane, each warning before it strikes.

Super: Build a bridge on a 40-unit grid after 0.65s; 1860 base HP, 18s lifetime. Limit three structures. Enemies can destroy them; both teams can use their routes. Invalid placements keep your charge.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Brickwork · Opening | Repaired construction grants next three floor impacts 8% faster warning completion. |
| G2 | Brickwork · Pivot | Rotating cover flips next floor course's impact order, preserving all warnings. |
| G3 | Brickwork · Answer | Open gate grants allies crossing it 8% movement for 1s. |
| G4 | Brickwork · Clutch | Reinforced bridge creates a 120 shield for first allied crossing. |
| P1 | Brickwork · Discipline | Charging super from different course impacts grants 0.15 ammo. |
| P2 | Brickwork · Instinct | First slowing course hit reveals that enemy for 1.2s. |
| P3 | Brickwork · Method | Reload near construction gives next floor course one 8%-damage final brick. |
| P4 | Brickwork · Masterwork | Regeneration above half health stores 100 repair on next bridge placement. |
| H | Hypercharge basic-attack upgrade | Three course impacts leave a fourth backward 18%-damage brick strike. |

#### Cobble

Basic: A sequence of three floor strikes travels from the target back toward you.

Super: Build a wall on a 40-unit grid after 0.65s; 2220 base HP, 18s lifetime. Limit three structures. Enemies can destroy them; both teams can use their routes. Invalid placements keep your charge.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Cobble · Opening | Repairing wall lets next inward stone trail carry 80 repair to another structure. |
| G2 | Cobble · Pivot | Rotating cover offsets next inlay's middle strike sideways by 20 units. |
| G3 | Cobble · Answer | Open gate creates a harmless cobble path showing your next attack's return order. |
| G4 | Cobble · Clutch | Reinforced wall reflects one projectile at 10% damage before reinforcement expires. |
| P1 | Cobble · Discipline | First full reload near a structure gives you 100 shield. |
| P2 | Cobble · Instinct | Recovery near an ally grants 8% slower shield decay for 2s. |
| P3 | Cobble · Method | Reflected damage primes next farthest inlay strike for 10% bonus damage. |
| P4 | Cobble · Masterwork | Combat charge from a slowing hit restores 50 structure health. |
| H | Hypercharge basic-attack upgrade | Inlay's three inward strikes continue once behind you for 20% damage. |

#### Dovetail

Basic: Alternate between a narrow forward rake and a backward rake on successive attacks.

Super: Build a bridge on a 40-unit grid after 0.65s; 1680 base HP, 18s lifetime. Limit three structures. Enemies can destroy them; both teams can use their routes. Invalid placements keep your charge.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Dovetail · Opening | Repaired construction primes both next rakes to restore 60 structure health. |
| G2 | Dovetail · Pivot | Rotated cover makes next backward rake grant 100 shield on hit. |
| G3 | Dovetail · Answer | Opening gate lets next forward rake reach 15 units farther. |
| G4 | Dovetail · Clutch | Reinforced bridge leaves a 0.8s 10% slow on first enemy crossing. |
| P1 | Dovetail · Discipline | Reflection gained from a charging hit advances next rake by 0.08s. |
| P2 | Dovetail · Instinct | Slowing hit while near an ally grants them 8% incoming-heal bonus. |
| P3 | Dovetail · Method | Ally-near reload makes next opposite-direction rake deal 8% extra damage. |
| P4 | Dovetail · Masterwork | First regenerated health after gaining super charge cancels one 0.3s slow. |
| H | Hypercharge basic-attack upgrade | Alternating rakes leave a delayed 20%-damage joinery sweep between their lanes. |

### Steelspan

#### Arcstone

Basic: Discharge a beam from your closest owned structure toward the aimed point; otherwise from yourself.

Super: Build a gate on a 40-unit grid after 0.65s; 1680 base HP, 18s lifetime. Limit three structures. Enemies can destroy them; both teams can use their routes. Invalid placements keep your charge.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Arcstone · Opening | Repairing nearest structure charges its next conduit beam by 10% damage. |
| G2 | Arcstone · Pivot | Rotating cover can shift next conduit origin to your second-nearest structure. |
| G3 | Arcstone · Answer | Opening gate releases a harmless line revealing crossings for 1s. |
| G4 | Arcstone · Clutch | Reinforcement lets next structure-origin beam heal that structure for 100. |
| P1 | Arcstone · Discipline | Nearby ally protection gives next conduit endpoint a 100 shield pickup. |
| P2 | Arcstone · Instinct | Regenerating while charging grants next conduit beam 8% faster warning resolution. |
| P3 | Arcstone · Method | A slowing conduit hit lets next beam pass one enemy at 20% damage. |
| P4 | Arcstone · Masterwork | Reloading near construction stores one 70-health repair pulse there. |
| H | Hypercharge basic-attack upgrade | Structure-origin conduit emits a second short beam from you for 20% damage. |

#### Cantilever

Basic: Strike a beam toward your aim; if a structure is nearby, a second beam crosses from that structure.

Super: Build a cover on a 40-unit grid after 0.65s; 2040 base HP, 18s lifetime. Limit three structures. Enemies can destroy them; both teams can use their routes. Invalid placements keep your charge.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Cantilever · Opening | Repair shield's first absorbed hit widens next crossing beam by 3 units. |
| G2 | Cantilever · Pivot | Rotating cover pivots next extra beam 15 degrees toward your live aim. |
| G3 | Cantilever · Answer | Gate opening lets next crossing-beam double hit restore 0.2 ammo. |
| G4 | Cantilever · Clutch | Reinforced cover stores one 120 shield for you when it breaks. |
| P1 | Cantilever · Discipline | Reflected slowing hit marks target for 8% extra crossing-beam damage. |
| P2 | Cantilever · Instinct | Below half charge, full reload primes a 0.15s longer next slow. |
| P3 | Cantilever · Method | First regeneration tick near an ally grants both 10% push resistance. |
| P4 | Cantilever · Masterwork | Low-charge reflection lets next structure-linked beam repair 80 health. |
| H | Hypercharge basic-attack upgrade | Crossing beams leave a 40-unit 18%-damage fulcrum blast where they intersect. |

#### Crossbeam

Basic: Place a cross-shaped cut at your aimed point, leaving safe diagonal gaps.

Super: Build a gate on a 40-unit grid after 0.65s; 1500 base HP, 18s lifetime. Limit three structures. Enemies can destroy them; both teams can use their routes. Invalid placements keep your charge.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Crossbeam · Opening | Repairing construction leaves a 1s 10% slow cross beneath it. |
| G2 | Crossbeam · Pivot | Rotating cover rotates next aimed cross by 45 degrees before its warning. |
| G3 | Crossbeam · Answer | Open gate creates a 100 shield for first teammate passing through. |
| G4 | Crossbeam · Clutch | Reinforced gate adds a harmless direction marker revealing enemies crossing for 1s. |
| P1 | Crossbeam · Discipline | Reloading near an ally lets next cross heal them for 70. |
| P2 | Crossbeam · Instinct | Low-charge reflection primes next cross center for 10% bonus damage. |
| P3 | Crossbeam · Method | Slowing a target below half charge grants 0.15 ammo once per attack. |
| P4 | Crossbeam · Masterwork | Protecting ally while reloading gives next cross 8% faster impact. |
| H | Hypercharge basic-attack upgrade | Cross-shaped cut repeats a smaller rotated cross after 0.35s for 18% damage. |

#### Filament

Basic: High-mastery narrow attacks. Later rounds spawn from your current position, not the place the burst began. A readable windup rewards predicting movement. Missing loses most of your pressure; cover and enemy movement matter.

Super: A narrow 5-shot precision super. Banks off every wall within its range.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Filament · Opening | First gadget primes next windup shot to ignore one incoming slow during windup. |
| G2 | Filament · Pivot | Second gadget leaves a 100-durability needle screen at retreat point. |
| G3 | Filament · Answer | Third gadget grants next piercing hit 8% damage per prior miss, capped 16%. |
| G4 | Filament · Clutch | Fourth gadget lets next shot leave a harmless 1s direction marker at impact. |
| P1 | Filament · Discipline | Full-ammo takedown grants a 100 shield after next windup completes. |
| P2 | Filament · Instinct | Distant hit that gains charge reduces next windup by 0.04s. |
| P3 | Filament · Method | Reloading during a movement reversal reveals your nearest previously-hit enemy for 0.7s. |
| P4 | Filament · Masterwork | Full-ammo execution grants 8% faster next reload and 70 healing. |
| H | Hypercharge basic-attack upgrade | Windup shot trails a delayed short filament carrying 20% damage along last 100 units. |

### Bankrollers

#### Anglesmith

Basic: High-mastery narrow attacks. Reflects from every wall, including outer boundaries, until total range is spent. Missing loses most of your pressure; cover and enemy movement matter.

Super: A narrow 3-shot precision super. Banks off every wall within its range.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Anglesmith · Opening | First gadget lets next shot's first bank release a 10%-damage wall spark. |
| G2 | Anglesmith · Pivot | Second gadget's empowered hit restores 0.1 ammo only after a bank. |
| G3 | Anglesmith · Answer | Third gadget gives a 120 shield if next shot hits after two banks. |
| G4 | Anglesmith · Clutch | Fourth gadget's slow field leaves one 0.8s bank-target marker visible only to you. |
| P1 | Anglesmith · Discipline | Distant banked hit grants 8% execution damage on next banked shot. |
| P2 | Anglesmith · Instinct | Reloading while fast shortens next banked shot's recovery by 0.1s. |
| P3 | Anglesmith · Method | Full-ammo execution releases one 12%-damage spark along its incoming angle. |
| P4 | Anglesmith · Masterwork | Takedown charge makes next shot's first bank reveal nearby enemies for 0.6s. |
| H | Hypercharge basic-attack upgrade | First wall bank produces one short secondary reflection for 18% damage; it cannot reflect again. |

#### Bankshot

Basic: High-mastery narrow attacks. Later rounds spawn from your current position, not the place the burst began. Missing loses most of your pressure; cover and enemy movement matter.

Super: A narrow 4-shot precision super. Predict and line up the opposing team.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Bankshot · Opening | First gadget's next walking burst leaves one 12%-damage shot at its departure point. |
| G2 | Bankshot · Pivot | Second gadget's defensive nova lets next burst's final round pierce one enemy. |
| G3 | Bankshot · Answer | Third gadget slows give next final-round hit a 100 shield. |
| G4 | Bankshot · Clutch | Fourth gadget's cloak dash makes next burst's first hit reveal target for 1.5s. |
| P1 | Bankshot · Discipline | Reloading while fast adds 8% projectile speed to next walking burst. |
| P2 | Bankshot · Instinct | Full-ammo execution restores 0.05 ammo per remaining unfired round, capped 0.2. |
| P3 | Bankshot · Method | Takedown charge places a 0.6s 10% slow beneath your next first-hit target. |
| P4 | Bankshot · Masterwork | Distant first hit while fast grants 8% projectile resistance until burst ends. |
| H | Hypercharge basic-attack upgrade | Final burst round retraces the movement path of prior launch points for 20% damage. |

#### Cadencer

Basic: High-mastery narrow attacks. Reflects from every wall, including outer boundaries, until total range is spent. Later rounds spawn from your current position, not the place the burst began. Missing loses most of your pressure; cover and enemy movement matter.

Super: A narrow 5-shot precision super. Predict and line up the opposing team.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Cadencer · Opening | First gadget's shield stores one blocked hit as 10% next banked-hit damage. |
| G2 | Cadencer · Pivot | Second gadget's defensive nova primes next final marble to push 20 units. |
| G3 | Cadencer · Answer | Third gadget's cloak leaves a 1s false firing point behind you. |
| G4 | Cadencer · Clutch | Fourth gadget's haste lets your next banked marble heal 60 on a hit. |
| P1 | Cadencer · Discipline | Full-ammo banked hit grants next marble 8% extra damage, once per burst. |
| P2 | Cadencer · Instinct | Takedown charge accelerates next burst's final marble by 12%. |
| P3 | Cadencer · Method | Distant hit above 70% health grants 100 shield once per 5s. |
| P4 | Cadencer · Masterwork | Executing while reloading makes next banked hit reveal enemy for 1s. |
| H | Hypercharge basic-attack upgrade | First banked marble marks target; final marble consumes mark for 20% bonus damage. |

#### Deadangle

Basic: Throw a blade. Attack again while it survives to recall it immediately along a new line toward you.

Super: A narrow 3-shot precision super. Predict and line up the opposing team.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Deadangle · Opening | First gadget's healing cloak makes next manually recalled blade restore 80 health on return. |
| G2 | Deadangle · Pivot | Second gadget's team heal grants next returning blade 12% faster travel. |
| G3 | Deadangle · Answer | Third gadget's immunity allows one 35-unit return-endpoint shift on recall. |
| G4 | Deadangle · Clutch | Fourth gadget's retreat heal gives next outbound blade 10% longer remaining return travel. |
| P1 | Deadangle · Discipline | Distant hit while fast marks target for 8% extra return damage. |
| P2 | Deadangle · Instinct | Execution reload makes next manual recall emit a 10%-damage departure shard. |
| P3 | Deadangle · Method | Full-ammo takedown grants a 120 shield when blade next returns. |
| P4 | Deadangle · Masterwork | Distant charge gain makes next recall show its complete return path to you. |
| H | Hypercharge basic-attack upgrade | Manual recall releases a second short blade following your recent movement for 20% damage. |

### Patchwork Patrol

#### Rook

Basic: Left Right

Super: Charge forward, slam nearby enemies, and gain a brief shield. Breaks walls on impact.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Crimson Lunge | Shielded dash gives next left-right combo a 12%-damage forward shock chip. |
| G2 | Solar Repulse | Knockback grenade lets next punch restore 80 health on a hit. |
| G3 | Feral Tether | Healing pull grants 15% slow resistance until next basic attack. |
| G4 | Frost Plating | Shield slow-field makes next second punch reach 15 units farther. |
| P1 | Ashen Bulwark | First low-health armored hit gives 100 shield once per 5s. |
| P2 | Copper Mend | Recovering 300 health empowers next close combo's second punch by 8%. |
| P3 | Silver Barbs | Reflected damage that charges super reduces next reload by 0.1s. |
| P4 | Moss Stride | Slowing hit above 70% health grants 10% movement toward that target for 0.8s. |
| H | Hypercharge basic-attack upgrade | Second punch releases a short 20%-damage shockwave and 20-unit enemy push. |

#### Mender

Basic: Three parallel needles heal three narrow lanes.

Super: Dash toward your aim, leave a 5-second healing field behind and heal allies near your landing for 1,000.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Wild Fallback | Supercharged retreat lets next needle heal pierce one additional ally. |
| G2 | Tidal Relief | Healing cloak grants your next healed ally 100 shield. |
| G3 | Crimson Patch | Shielded self-heal stores a 90-health needle pickup for nearest ally. |
| G4 | Solar Barrier | Shield grenade makes next three-lane attack heal 10% more on its outer lanes. |
| P1 | Storm Dynamo | Low-health super charge from healing grants 8% movement for 1s. |
| P2 | Cobalt Siphon | Boosted lifesteal healing also grants 60 health to closest wounded ally. |
| P3 | Iron Tending | Boosted healing near an ally shortens their regeneration delay by 0.3s. |
| P4 | Feral Formation | Protecting ally below half health primes next needle to remove 0.2s of slow. |
| H | Hypercharge basic-attack upgrade | Needles stitch a brief connecting line, healing or damaging once for 20% strength. |

#### Patch

Basic: Three small lobs lay a short line of slowing patches.

Super: Throw a wide fan of returning projectiles that punish opponents staying in the lane.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Frost Snare VI | Haste slow-field makes next three pots land 0.08s faster with full warnings. |
| G2 | Quiet Scorch | Shielded fire-field stores a 120 shield on next pot's center. |
| G3 | Silver Tether | Healing pull leaves a 1s patch granting allies 8% healing received. |
| G4 | Wild Barrier | Team-shield ammo lets next outer pot leave a 0.5s longer slow. |
| P1 | Echo Dynamo | Combat charge earned during reload gives next middle pot 8% bonus damage. |
| P2 | Frost Formation | Charging near an ally grants one 80-health patch at your location every 6s. |
| P3 | Thunder Conduit VI | Regenerating while gaining charge widens next pot's slow area by 5 units. |
| P4 | Static Drag | Life stolen from slowed enemies grants a 100 shield once per 4s. |
| H | Hypercharge basic-attack upgrade | Three pot patches stitch together for one 0.7s 18%-damage connecting strip. |

#### Horizon

Basic: A second shot follows the first after a short pause.

Super: Launch a long returning precision wave that can hit on both passes.

| Upgrade | Existing ability | Added effect |
|---|---|---|
| G1 | Granite Fallback IV | Empowered retreat makes next second shot leave a 12%-damage departure echo. |
| G2 | Ashen Overdrive V | Empowered dash grants 100 shield if both follow-up shots hit one target. |
| G3 | Shadow Reload IV | Ammo retreat makes next second shot travel 15% faster. |
| G4 | Crimson Snare | Haste slow-field lets next second shot push target 20 units. |
| P1 | Crimson Deadeye | Distant hit under spawn shield marks target for 8% extra echo damage. |
| P2 | Echo Cycle | Reloading near an ally reduces next follow-up delay by 0.03s. |
| P3 | Ember Opener | Full-ammo hit near ally shares 60 healing when second shot connects. |
| P4 | Iron Conduit | Reflected damage gaining charge grants next returning wave 8% faster return. |
| H | Hypercharge basic-attack upgrade | Second basic shot spawns a third delayed echo for 20% damage along its original lane. |


Machine economy clarification: 1,000 Zones per spin for one Super Power. Zones are intended to be hard to earn. Release machines from rank 22 through rank 1; keep each four-fighter pool fixed and non-overlapping.
