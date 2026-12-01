(function(root,factory){const v=factory();if(typeof module==='object'&&module.exports)module.exports=v;else root.ZoneWire=v;})(typeof globalThis!=='undefined'?globalThis:this,()=>{
'use strict';
const equal=(a,b)=>a===b||JSON.stringify(a)===JSON.stringify(b);
function encode(previous,next){if(!previous||previous.id!==next.id||next.tick%60===0)return {full:next};const changes={},remove=[];for(const [k,v]of Object.entries(next)){if(k==='players')continue;if(!equal(previous[k],v))changes[k]=v;}for(const k of Object.keys(previous))if(!(k in next))remove.push(k);
 const old=new Map(previous.players.map(p=>[p.id,p])),players=next.players.map(p=>{const q=old.get(p.id);if(!q)return {id:p.id,full:p};const set={},drop=[];for(const [k,v]of Object.entries(p))if(!equal(q[k],v))set[k]=v;for(const k of Object.keys(q))if(!(k in p))drop.push(k);return {id:p.id,set,drop};});return {base:previous.tick,tick:next.tick,changes,remove,players};}
function apply(previous,packet){if(packet.full)return packet.full;if(!previous||packet.base!==previous.tick)return null;const out={...previous,...packet.changes};for(const k of packet.remove||[])delete out[k];const old=new Map(previous.players.map(p=>[p.id,p]));out.players=packet.players.map(v=>{if(v.full)return v.full;const p={...old.get(v.id),...v.set};for(const k of v.drop||[])delete p[k];return p;});return out;}
return {encode,apply};
});
