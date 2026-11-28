(function(root,factory){const value=factory();if(typeof module==='object'&&module.exports)module.exports=value;else root.ZoneIdentities=value;})(typeof globalThis!=='undefined'?globalThis:this,()=>{
'use strict';
// An explicit roster, not a product of prefixes, chassis and modifiers.
const selections={
 tank:'rook bulwark bramble kiln anchor rampart golem atlas',
 damage:'jolt nova flint echo prism blaze burst rivet',
 healer:'sprig pulse brook lumen mender fern aegis chorus',
 artillery:'fuse tumble cinder drizzle orbit pebble scoria tempest',
 assassin:'wisp nyx talon volt shade fang mirage reaper',
 marksman:'scope kestrel vega quill sable horizon osprey needle',
 controller:'relay bastion glade patch cipher magnet sentry tide',
 pilot:'pilot-aster pilot-axle pilot-becket pilot-cobalt pilot-dash pilot-ember pilot-flintlock pilot-gear',
 architect:'architect-abutment architect-arcstone architect-brickwork architect-cantilever architect-cobble architect-crossbeam architect-dovetail architect-facet',
 summoner:'summoner-pact-acorn summoner-pact-alder summoner-pact-arbutus summoner-pact-asterling summoner-pact-bayberry summoner-pact-beech summoner-pact-bracken summoner-pact-catkin',
 skilled:'skilled-anglesmith skilled-bankshot skilled-cadencer skilled-crosswire skilled-deadangle skilled-echohand skilled-filament skilled-gyroscope'
};
const pilotPatterns=[
 {count:1,r:4,speed:600,pierce:true,shape:'rivet'},
 {strike:'backfront',arc:.35,delay:.1,shape:'wrench'},
 {lob:true,count:2,layout:'line',spacing:70,r:32,duration:.5,shape:'capsule'},
 {count:2,spread:.5,curve:3,r:5,speed:420,shape:'magnet'},
 {strike:'trail',steps:4,width:20,delay:.08,shape:'spark'},
 {count:4,radial:true,r:4,speed:500,shape:'cog'},
 {count:1,windup:.25,r:7,speed:950,splash:35,shape:'flare'},
 {count:1,r:8,speed:420,returning:true,pull:25,shape:'key'}
];
const petPatterns=[
 {strike:'ring',inner:75,delay:.15,shape:'seed'},
 {count:2,spread:.8,returning:true,r:8,speed:440,shape:'branch'},
 {lob:true,count:3,layout:'triangle',spacing:85,r:40,duration:.7,shape:'spore'},
 {strike:'backfront',arc:.6,delay:.12,shape:'feather'},
 {count:1,r:11,speed:390,splash:65,pierce:false,shape:'berry'},
 {strike:'claws',width:10,delay:.2,shape:'root'},
 {lob:true,count:4,layout:'square',spacing:110,r:30,duration:.6,shape:'beetle'},
 {count:3,spread:0,volley:.2,followOwner:true,followAim:true,returning:true,r:5,speed:550,shape:'catkin'}
];
const attackNames={pilot:['Rivet Stitch','Wrench Reversal','Skipping Cells','Magnetic Pincers','Sparkline','Cogwheel Guard','Flare Driver','Recall Key'],summoner:['Root Perimeter','Returning Boughs','Spore Triad','Wing Reversal','Burstberry','Root Rake','Beetle Grid','Catkin Relay']};
const notes={pilot:['Pierce a short lane with a repair rivet.','Strike narrow wedges in front, then behind.','Lob two compact cells in a forward line over cover.','Curve a pair of magnets inward from opposite sides.','Send four timed sparks along the floor.','Defend every side with four outward cogs.','Wind up a short splash cannon.','Throw a key that drags and returns.'],summoner:['Strike a ring around you; the center is safe.','Throw two broad returning branches.','Lob three spores in a triangle over cover.','Slash forward, then behind with a wing.','Launch a slow berry with a splash impact.','Rake three parallel roots after a warning.','Lob a square of four small beetle blasts.','Steer three returning seeds launched from your moving position.']};
const specials={
 nova:['remote','Remote Star',{lob:true,count:1,r:70,duration:1.2,shape:'star'},'Plant a star charge. Attack again while it is in flight to detonate it early.'],
 wisp:['slipcut','Slipcut',{strike:'trail',steps:2,width:42,delay:.08,shape:'fang'},'Dash a short distance through open ground and cut across your departure and arrival. Walls block the dash.'],
 osprey:['perch','Perchfire',{strike:'stamp',radius:32,delay:.55,shape:'feather'},'Mark a precise distant impact. The strike lands after a warning and requires line of sight.'],
 relay:['relay','Relay Link',{count:1,pierce:true,r:8,speed:660,shape:'node'},'Fire through your nearest deployed turret: it becomes the firing origin. Without a turret, fire from yourself.'],
 fern:['leech','Spore Siphon',{strike:'cone',arc:.65,delay:.12,shape:'spore'},'Drain enemies in a short cone. Each enemy hit restores some health to you; it does not heal through walls.'],
 volt:['circuit','Circuit Cut',{strike:'claws',width:13,delay:.05,shape:'lightning'},'Lunge sideways relative to your aim, then strike three parallel lightning cuts.'],
 vega:['rail','Starlance',{count:1,bounces:1,windup:.24,pierce:true,r:3,speed:1500,shape:'star'},'Wind up a narrow piercing rail shot that banks once from cover.'],
 pulse:['heart','Heart Pulse',{strike:'circle',delay:.12,shape:'heart'},'Pulse around yourself, damaging enemies and restoring nearby allies.'],
 'skilled-deadangle':['recall','Recall Cut',{count:1,returning:true,r:5,speed:480,shape:'crescent'},'Throw a blade. Attack again while it survives to recall it immediately along a new line toward you.'],
 aegis:['shieldcast','Shieldcast',{strike:'cone',arc:.48,delay:.15,shape:'parcel'},'Project a short cone: shield and heal allies inside, and strike enemies inside.'],
 sable:['recoil','Recoil Cannon',{count:1,r:12,speed:820,shape:'slug'},'Fire a heavy cannon while recoiling backward. Cover blocks the retreat.'],
 quill:['skewer','Needle Anchor',{count:1,r:4,speed:990,pierce:true,shape:'arrow'},'Loose a piercing arrow, then pin a short-lived damaging patch at the selected range.'],
 'pilot-aster':['repairshot','Repair Rivet',{count:1,r:4,speed:600,pierce:true,shape:'rivet'},'Aim at your parked mech to repair it with an ammo cell; otherwise fire a weak piercing rivet.'],
 'pilot-cobalt':['backblast','Backblast',{strike:'backfront',arc:.4,delay:.12,shape:'magnet'},'Fire a stronger forward cone and a weaker backward exhaust blast.'],
 'architect-abutment':['footing','Footing Hammer',{strike:'stamp',radius:50,delay:.25,shape:'tile'},'Slam a footing at your aim. Repair your own construction caught in the impact.'],
 'architect-arcstone':['conduit','Conduit',{strike:'line',width:13,delay:.2,shape:'plate'},'Discharge a beam from your closest owned structure toward the aimed point; otherwise from yourself.'],
 'architect-brickwork':['masonry','Brick Course',{lob:true,count:1,r:40,duration:.65,shape:'brick'},'Lay three delayed floor impacts across the aimed lane, each warning before it strikes.'],
 'architect-cantilever':['fulcrum','Fulcrum',{strike:'line',width:18,delay:.22,shape:'beam'},'Strike a beam toward your aim; if a structure is nearby, a second beam crosses from that structure.'],
 'architect-cobble':['inlay','Inlay',{strike:'trail',steps:3,width:30,delay:.12,shape:'stone'},'A sequence of three floor strikes travels from the target back toward you.'],
 'architect-crossbeam':['crosscut','Crosscut',{strike:'cross',width:18,delay:.32,shape:'tile'},'Place a cross-shaped cut at your aimed point, leaving safe diagonal gaps.'],
 'architect-dovetail':['joinery','Joinery',{strike:'claws',width:12,delay:.18,shape:'key'},'Alternate between a narrow forward rake and a backward rake on successive attacks.'],
 'architect-facet':['prismatic','Prismatic Fan',{lob:true,count:1,r:85,blastShape:'cone',arc:.7,duration:.6,shape:'crystal'},'Lob a prism that bursts in a directional cone facing away from its launch position.'],
 'summoner-pact-asterling':['packcut','Pack Cut',{strike:'backfront',arc:.6,delay:.12,shape:'feather'},'You and your nearest living companion each cut toward the aimed point; solo, strike only once.']
};
function apply(all,classes){const active=[],legacy={},used=new Set();
 // Look up only explicitly authored identities. Missing entries fail the build.
 for(const group of classes){const ids=selections[group.id]?.split(' ');if(!ids)throw Error('Missing class roster: '+group.id);for(const [slot,id]of ids.entries()){const c=all.find(c=>c.id===id);if(!c)throw Error('Missing curated fighter '+id);if(group.id==='summoner')c.name=c.name.split(' ').at(-1);if(!/^[A-Za-z]+$/.test(c.name)||used.has(c.name.toLowerCase()))throw Error('Invalid or repeated name '+c.name);used.add(c.name.toLowerCase());
 c.identityEdition=1;c.rosterSlot=slot;c.rarity=['common','rare','rare','epic','epic','mythic','legendary','ultra'][slot];c.complexity=Math.min(5,slot+1);
 if(group.id==='pilot'||group.id==='summoner'){c.pattern={...(group.id==='pilot'?pilotPatterns:petPatterns)[slot],arsenal:true,styleId:c.id};c.attack=attackNames[group.id][slot];c.attackInfo=notes[group.id][slot];}
 if(group.id==='pilot'){c.mechSuperName=['Repulsor Array','Burnout','Thorn Reactor','Twin Siege','Towline','Field Hospital','Scatterrail','Rear Guard'][slot];c.mechSuperSpec=[{range:250,at:'self',shield:2,shots:{count:8,radial:true,damage:250,range:250,speed:500,r:9}},{range:260,dash:220,fields:[{at:'origin',r:70,life:4,damage:220}]},{range:300,fields:[{dx:-90,r:80,life:4,damage:180,slow:.6,pull:50},{dx:90,r:80,life:4,damage:180,slow:.6,pull:50}]},{range:330,bombs:[{dx:-70,damage:600,r:70},{dx:0,damage:600,r:70,delay:.15},{dx:70,damage:600,r:70,delay:.3}]},{range:300,shots:{count:1,returning:true,damage:1600,range:300,speed:550,r:16,slow:1.2}},{range:220,heal:1800,r:150,teamShield:2},{range:380,shots:{count:5,spread:.5,damage:450,range:380,speed:850,r:7,pierce:true}},{range:240,backDash:100,turrets:[{hp:1500,range:300,damage:250,rate:.8,life:8}]}][slot];c.super='Deploy Mech';c.superInfo='Summon your '+c.name+' mech. E boards or exits; hold R outside to repair. Mech super: '+c.mechSuperName+'.';}
 if(group.id==='summoner'){c.petSpec.kind=['bruiser','ranger','stalker','beetle','mender','spirit','mortar','hound'][slot];c.petSpec.ability=slot;c.petSpec.count=slot===3?3:slot===6?2:1;c.petSpec.range=slot===0||slot===2||slot===3||slot===7?100:slot===6?340:300;c.petSpec.speed=slot===3?185:slot===2||slot===7?285:235;c.petSpec.hp=slot===0?4700:slot===5?2400:3300;c.super=['Stampede','Thorn Volley','Shellguard','Homecoming','Overdrive','Spiritburst','Brambletrap','Pincer'][slot];c.superInfo='Summon '+c.petSpec.count+' '+c.petSpec.kind+' companion(s). When they survive, your next charged super uses '+c.super+'. Follow, attack and guard orders are available. Auto-charges in 20 seconds.';}
 if(specials[c.id]){const [kind,name,pattern,info]=specials[c.id];c.identityBasic=kind;c.attack=name;c.pattern={...pattern,arsenal:true,styleId:c.id};c.attackInfo=info;if(['heart','shieldcast','leech'].includes(kind))c.range=Math.min(c.range,230);}
 c.description=(c.attackInfo||c.description)+' '+c.superInfo;active.push(c);}}
 for(const c of all){const group=active.filter(f=>f.classId===c.classId);legacy[c.id]=group.find(f=>f.id===c.id)?.id||group[c.rosterSlot??hash(c.id)%group.length].id;}
 all.splice(0,all.length,...active);return {legacy,selections};
}
function hash(t){let n=2166136261;for(const ch of t)n=Math.imul(n^ch.charCodeAt(0),16777619);return n>>>0;}
return {apply};
});
