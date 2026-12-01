(function(root,factory){const v=factory();if(typeof module==='object'&&module.exports)module.exports=v;else root.ZoneIcons=v;})(typeof globalThis!=='undefined'?globalThis:this,()=>{
'use strict';
const FRAMES=[{id:'cyan',color:'#70f1e5'},{id:'gold',color:'#ffd36b'},{id:'violet',color:'#c995ff'},{id:'rose',color:'#ff8db0'},{id:'lime',color:'#b5ed7b'},{id:'ice',color:'#d1eaff'},{id:'orange',color:'#ffae68'},{id:'steel',color:'#9cafc7'}];
const raw=[
['vanguard','Vanguard','shield',0,'starter','#67d1e7'],['spark','Spark','bolt',0,'starter','#ffd25b'],['orbit','Orbit','planet',0,'starter','#bd9afa'],['bloom','Bloom','flower',0,'starter','#91e1b0'],
['comet','Comet','comet',40,'uncommon','#6fe9ff'],['crescent','Crescent','moon',40,'uncommon','#b5b1ff'],['feather','Feather','feather',40,'uncommon','#ebdeac'],['wave','Wave','wave',40,'uncommon','#62c8f7'],['crystal','Crystal','crystal',40,'uncommon','#a5f8eb'],['flame','Flame','flame',40,'uncommon','#ffad6c'],['gear','Gear','gear',40,'uncommon','#a9bbdb'],['leaf','Leaf','leaf',40,'uncommon','#a9e784'],
['compass','Compass','compass',75,'rare','#7ce3ee'],['starwolf','Starwolf','wolf',75,'rare','#a9bdff'],['nightowl','Nightowl','owl',75,'rare','#c3a6ed'],['reactor','Reactor','reactor',75,'rare','#8cf2af'],['hornet','Hornet','hornet',75,'rare','#ffd765'],['anchor','Anchor','anchor',75,'rare','#7ed5ed'],['masquerade','Masquerade','mask',75,'rare','#ed9cb9'],['arrowhead','Arrowhead','arrow',75,'rare','#bad5f0'],
['phoenix','Phoenix','phoenix',125,'epic','#ff9474'],['dragon','Dragon','dragon',125,'epic','#99e7bc'],['leviathan','Leviathan','serpent',125,'epic','#83c7ff'],['eclipse','Eclipse','eclipse',125,'epic','#d0a1ff'],['tempest','Tempest','storm',125,'epic','#9de9fc'],['crown','Crown','crown',125,'epic','#ffdb83'],['sentinel','Sentinel','helmet',125,'epic','#b4d6f1'],['phantom','Phantom','ghost',125,'epic','#d7cdfc'],
['sunforge','Sunforge','sun',200,'legendary','#ffbe67'],['voidwyrm','Voidwyrm','wyrm',200,'legendary','#cf99ff'],['astralstag','Astral Stag','stag',200,'legendary','#b7e9ff'],['monarch','Monarch','butterfly',200,'legendary','#e7a5fb'],['nautilus','Nautilus','shell',75,'rare','#98dbd1'],['circuitfox','Circuit Fox','fox',75,'rare','#ffbb80'],['hourglass','Hourglass','hourglass',125,'epic','#edce97'],['infinity','Infinity','infinity',125,'epic','#99f0ed']];
const items=Object.freeze(raw.map(([id,name,motif,cost,rarity,color])=>Object.freeze({id,name,motif,cost,rarity,color}))),index=new Map(items.map(v=>[v.id,v])),cache=new Map();
const get=id=>index.get(id)||items[0],frame=id=>FRAMES.find(v=>v.id===id)||FRAMES[0];
function glyph(m){switch(m){
case 'shield':return '<path d="M64 25 92 37 87 72 64 96 41 72 36 37Z"/><path class="ink" d="m66 38-15 27h13l-2 18 17-30H66Z"/>';
case 'bolt':return '<path d="m70 20-35 47h24l-6 38 41-55H70Z"/>';
case 'planet':return '<circle cx="64" cy="62" r="25"/><ellipse class="line" cx="64" cy="62" rx="45" ry="13" transform="rotate(-28 64 62)"/><circle class="shine" cx="55" cy="52" r="6"/>';
case 'flower':return '<path d="M64 42c-28-38-51-2-20 18-42 10-22 49 9 30 11 40 45 21 32-8 40 1 38-37 4-39 2-36-33-42-25-1Z"/><circle class="ink" cx="65" cy="62" r="12"/>';
case 'comet':return '<path d="M87 23 65 46 27 73l20 1-20 22 37-15 2 17 20-32Z"/><circle class="shine" cx="79" cy="49" r="15"/>';
case 'moon':return '<path d="M83 24C30 8 14 86 63 101c19 6 33-3 41-17-45 11-62-35-21-60Z"/>';
case 'feather':return '<path d="M91 25c-46-2-62 26-49 52 32 13 59-11 49-52Z"/><path class="line inkstroke" d="m29 100 54-62m-25 9 1 19 19 1M46 60l3 20 19 1"/>';
case 'wave':return '<path d="M26 72c18-2 15-32 37-40 24-9 38 6 32 25-2-22-32-13-25 6 5 15 22 17 33 8-8 25-54 39-77 1Z"/>';
case 'crystal':return '<path d="m42 25 36-3 24 31-38 53L25 54Z"/><path class="line inkstroke" d="m42 25 7 30 15 51 17-51-3-33M25 54h77M49 55h32"/>';
case 'flame':return '<path d="M65 20c6 24-22 28-15 46 9-6 18-11 16-24 35 20 45 60 3 65-39 4-56-30-30-56-2 15 2 19 5 19-4-24 15-29 21-50Z"/><path class="shine" d="M67 69c-22 14-19 29 0 29 17 0 13-19 0-29Z"/>';
case 'gear':return '<path d="m53 23 23 1 3 12 14 6 11 18-9 10 1 16-18 13-12-6-16 2-17-17 4-13-5-16 12-18 9 2Z"/><circle class="ink" cx="65" cy="63" r="15"/>';
case 'leaf':return '<path d="M102 26C37 15 17 45 36 82c34 29 63 5 66-56Z"/><path class="line inkstroke" d="m27 103 61-60m-37 8 8 21 22 5M44 66l4 16"/>';
case 'compass':return '<circle class="line" cx="64" cy="64" r="35"/><path d="m79 28-5 46-44 24 23-45Z"/><path class="ink" d="m79 28-5 46-21-21Z"/>';
case 'wolf':return '<path d="m26 27 29 17 20-1 28-18-6 37 8 21-41 24-40-23 9-24Z"/><path class="ink" d="m41 60 17 8-12 5Zm45 0-17 8 12 5ZM54 85l10 9 11-9Z"/>';
case 'owl':return '<path d="m26 26 28 15h20l28-15-3 53-35 29-35-29Z"/><circle class="ink" cx="47" cy="62" r="16"/><circle class="ink" cx="81" cy="62" r="16"/><circle class="shine" cx="49" cy="61" r="7"/><circle class="shine" cx="79" cy="61" r="7"/><path class="shine" d="m58 80 6 10 6-10Z"/>';
case 'reactor':return '<path d="m64 21 37 22v42l-37 22-37-22V43Z"/><circle class="ink" cx="64" cy="64" r="24"/><path class="shine" d="m64 35 7 21 22 8-22 8-7 21-8-21-21-8 21-8Z"/>';
case 'hornet':return '<path d="m64 31 17 23-2 33-15 19-15-19-2-33Z"/><path d="M48 54C8 20 5 70 46 76m34-22c40-34 43 16 2 22"/><path class="line inkstroke" d="M49 66h30M50 82h28m-22-41-9-17m25 17 9-17"/>';
case 'anchor':return '<path class="line" d="M64 43v57m-23-41h46M27 71c0 42 74 42 74 0m-83 4 9-8 9 8m56 0 9-8 9 8"/><circle class="line" cx="64" cy="32" r="12"/>';
case 'mask':return '<path d="m24 39 40 10 40-10-8 43-32 15-32-15Z"/><path class="ink" d="m36 54 22 8-13 12Zm56 0-22 8 13 12Z"/><path class="line inkstroke" d="m55 85 9 4 9-4"/>';
case 'arrow':return '<path d="m64 20 39 69-28-10-11 28-11-28-28 10Z"/><path class="ink" d="M64 42v43l-8-19Z"/>';
case 'phoenix':return '<path d="m64 31 12 19 31-21-10 31 13 1-31 18-15 29-15-29-31-18 13-1-10-31 31 21Z"/><path class="shine" d="m64 43 11 21-11 22-11-22Z"/>';
case 'dragon':return '<path d="m34 25 29 16 27-19-7 24 21 17-18 11 4 22-37 8-28-26 13-20-6-12 21 3Z"/><path class="ink" d="m61 62 22-5-9 13ZM46 85l24 4-13 8Z"/>';
case 'serpent':return '<path d="M90 34C49 1 21 47 61 62c35 13 10 42-15 27 20 33 71 8 48-24-16-22-39-9-43-22-3-10 16-17 28-4l-10 9 30 4-2-28Z"/>';
case 'eclipse':return '<circle cx="64" cy="64" r="36"/><circle class="ink" cx="76" cy="54" r="30"/><path class="shine" d="m31 22 4 10 10 4-10 4-4 10-4-10-10-4 10-4Z"/>';
case 'storm':return '<path d="M30 65c-20-29 13-45 29-32 18-30 51-5 41 19 21 10 9 31-11 28H38Z"/><path class="ink" d="m66 48-19 29h16l-5 30 27-39H69Z"/>';
case 'crown':return '<path d="m23 40 23 17 18-31 18 31 23-17-12 55H35Z"/><path class="line inkstroke" d="M35 83h58"/><path class="shine" d="m64 60 8 10-8 10-8-10Z"/>';
case 'helmet':return '<path d="M33 88V53c0-44 63-44 63 0v35l-21 15V67H54v36Z"/><path class="ink" d="M37 49h55v13H37Z"/><path class="shine" d="M58 20h12v24H58Z"/>';
case 'ghost':return '<path d="M29 96V54c0-44 70-44 70 0v42L84 86 70 101 55 88 42 101Z"/><ellipse class="ink" cx="51" cy="57" rx="7" ry="12"/><ellipse class="ink" cx="77" cy="57" rx="7" ry="12"/>';
case 'sun':return '<path d="m64 14 10 19 21-8 1 23 20 8-17 17 9 22-24 1-10 20-16-18-23 9-1-24-20-10 18-16-9-23 23-1Z"/><circle class="ink" cx="65" cy="65" r="25"/><path class="shine" d="m69 43-19 26h15l-5 20 22-31H68Z"/>';
case 'wyrm':return '<path d="M92 27C41 8 11 70 52 99c-13-31 2-42 21-31-30-44 19-29 14-12l21-13-9-22Z"/><path class="ink" d="m76 42 12-4-4 10Z"/><path class="line" d="m44 88 15 9 21-1"/>';
case 'stag':return '<path d="m43 53 21-7 21 7-4 30-17 22-17-22Z"/><path class="line" d="m47 54-15-21 1-17m3 24-16-9m61 23 15-21-1-17m-3 24 16-9"/><path class="ink" d="m51 65 10 5-7 6m23-11-10 5 7 6"/>';
case 'butterfly':return '<path d="M59 60C32 2 1 31 38 65 4 94 36 119 59 75m10-15c27-58 58-29 21 5 34 29 2 54-21 10"/><path class="line" d="M64 45v50m0-48L52 30m12 17 12-17"/>';
case 'shell':return '<path d="M63 105C4 81 16 24 62 24c44 0 57 53 18 66-32 10-49-23-27-37 15-10 35 6 22 20-9 7-21-5-10-10"/>';
case 'fox':return '<path d="m25 25 31 25 17-2 30-24-4 50-35 31-35-31Z"/><path class="ink" d="m32 49 23 16-10 12Zm64 0L73 65l10 12ZM55 87h18l-9 11Z"/>';
case 'hourglass':return '<path class="line" d="M35 23h58M35 105h58M42 25c0 29 7 25 22 40-15 14-22 11-22 38m44-78c0 29-7 25-22 40 15 14 22 11 22 38"/><path d="m47 40 17 16 17-16Zm17 35-17 22h34Z"/>';
case 'infinity':return '<path class="line" d="M65 64C21 7 4 85 40 85c22 0 38-50 57-44 39 12 5 76-32 23Z"/>';
 default:return '<circle cx="64" cy="64" r="25"/>';
}}
function svg(id,frameId='cyan'){const v=get(id),border=frame(frameId).color;return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="'+v.color+'" stop-opacity=".45"/><stop offset="1" stop-color="#10152e"/></linearGradient><linearGradient id="fg" x2="0" y2="1"><stop stop-color="#ffffff"/><stop offset="1" stop-color="'+v.color+'"/></linearGradient></defs><rect x="4" y="4" width="120" height="120" rx="27" fill="#111b34" stroke="'+border+'" stroke-width="5"/><rect x="10" y="10" width="108" height="108" rx="22" fill="url(#bg)"/><path d="M18 34 34 18m56 92 20-20" stroke="'+border+'" opacity=".35" stroke-width="3"/><g fill="url(#fg)" stroke="#142039" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+glyph(v.motif).replace(/class="line inkstroke"/g,'fill="none" stroke="#1b334a" stroke-width="3"').replace(/class="line"/g,'fill="none" stroke="'+v.color+'" stroke-width="5"').replace(/class="ink"/g,'fill="#182540" stroke="none"').replace(/class="shine"/g,'fill="#fff7d5" stroke="none"')+'</g></svg>';}
function url(id,frameId){const key=get(id).id+':'+frame(frameId).id;if(!cache.has(key))cache.set(key,'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg(id,frameId)));return cache.get(key);}
return {items,FRAMES,get,frame,url,svg,has:id=>index.has(id),starter:items.filter(v=>v.cost===0).map(v=>v.id),DEFAULT:'vanguard'};
});
