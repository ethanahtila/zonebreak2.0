(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.ZoneTouch=api;})(typeof globalThis!=='undefined'?globalThis:this,()=>{
'use strict';
function vector(x,y,r=58){const n=Math.hypot(x,y),k=n>r?r/n:1;return {x:x*k/r,y:y*k/r,magnitude:Math.min(1,n/r)};}
function mount(document,handlers){const state={active:false,aiming:false,x:0,y:0},pointers=new Map(),el=id=>document.getElementById(id);
 const enable=()=>{state.active=true;document.body.classList.add('touch-controls');};
 function stick(id,kind){const pad=el(id);pad.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'||!handlers.allowed()||[...pointers.values()].some(v=>v.pad===pad))return;e.preventDefault();enable();pad.setPointerCapture?.(e.pointerId);const b=pad.getBoundingClientRect();pointers.set(e.pointerId,{kind,pad,cx:b.left+b.width/2,cy:b.top+b.height/2});if(kind==='super')handlers.superStart();if(kind==='attack')state.aiming=true;move(e);});
 function move(e){const v=pointers.get(e.pointerId);if(!v||v.pad!==pad)return;e.preventDefault();const a=vector(e.clientX-v.cx,e.clientY-v.cy);pad.style.setProperty('--stick-x',a.x*48+'px');pad.style.setProperty('--stick-y',a.y*48+'px');if(kind==='move'){state.x=Math.abs(a.x)<.12?0:a.x;state.y=Math.abs(a.y)<.12?0:a.y;}else handlers.aim(a,kind);}
 pad.addEventListener('pointermove',move);for(const event of ['pointerup','pointercancel','lostpointercapture'])pad.addEventListener(event,e=>{const v=pointers.get(e.pointerId);if(!v||v.pad!==pad)return;if(event==='pointerup'&&kind!=='move')move(e);pointers.delete(e.pointerId);pad.style.setProperty('--stick-x','0px');pad.style.setProperty('--stick-y','0px');if(kind==='move'){state.x=0;state.y=0;}else if(kind==='super')handlers.superEnd(event==='pointerup');else{state.aiming=false;handlers.fire(event==='pointerup'&&handlers.allowed());}});}
 stick('touchMove','move');stick('touchAim','attack');stick('touchSuper','super');
 for(const [id,key]of [['touchRepair','repair'],['touchBreak','breaking'],['touchPreview','preview']]){const button=el(id);button.addEventListener('pointerdown',e=>{if(!handlers.allowed())return;e.preventDefault();enable();button.setPointerCapture?.(e.pointerId);pointers.set(e.pointerId,{key});state[key]=true;});for(const event of ['pointerup','pointercancel','lostpointercapture'])button.addEventListener(event,e=>{const v=pointers.get(e.pointerId);if(v?.key!==key)return;pointers.delete(e.pointerId);state[key]=false;});}
 for(const [id,action]of [['touchGadget','gadget'],['touchHyper','hyper']])el(id).addEventListener('pointerdown',e=>{if(!handlers.allowed())return;e.preventDefault();enable();handlers.action(action);});
 state.reset=()=>{pointers.clear();state.aiming=false;state.x=state.y=0;state.repair=state.breaking=state.preview=false;for(const id of ['touchMove','touchAim','touchSuper']){el(id).style.setProperty('--stick-x','0px');el(id).style.setProperty('--stick-y','0px');}};
 state.enable=enable;return state;
}
return {vector,mount};
});
