import { createRun, stepRun, changeLane, jumpTurkey, dashTurkey, LANES } from './escape.mjs';
import { titleScreen, worldScreen, endScreen, pauseScreen, buttons } from './screens.mjs';
import { FarmSounds } from './sound.mjs';

const canvas=document.querySelector('#game');
const ctx=canvas.getContext('2d');
const status=document.querySelector('#accessible-status');
const sounds=new FarmSounds();
let run=null, mode='title', last=0, clock=0, best=0, saved=false;
try { best=Number(localStorage.getItem('gobble-best')||0); } catch {}
// Read-only observability for repeatable browser play-tests, never a scene selector.
export function inspectRun() {
  return { mode, run: run ? structuredClone(run) : null };
}
export function startRun() {
  sounds.unlock();run=createRun();mode='playing';saved=false;canvas.focus();
  status.textContent='Running! Change lanes with W and S. Space to jump. Shift to dash. Escape 1000 metres.';
}
function act(action) {
  sounds.unlock();
  if(action==='start'){startRun();return;}
  if(action==='mute'){sounds.muted=!sounds.muted;return;}
  if(action==='menu'){mode='title';run=null;return;}
  if(action==='pause' && run?.mode==='playing'){
    mode=mode==='paused'?'playing':'paused';last=performance.now();
    status.textContent=mode==='paused'?'Paused. P or click Keep running to resume.':'Running.';
  }
  if(mode!=='playing')return;
  if(action==='jump')jumpTurkey(run);
  if(action==='dash')dashTurkey(run);
}
document.addEventListener('keydown',event=>{
  const key=event.key.toLowerCase();
  if([' ','arrowup','arrowdown','enter','shift','w','s','p','m','escape'].includes(key))event.preventDefault();
  if(event.repeat)return;
  if(key==='m'){act('mute');return;}
  if(key==='p'||key==='escape'){act('pause');return;}
  if(key==='enter' && mode!=='playing'){if(mode==='paused')act('pause');else startRun();return;}
  if(mode!=='playing')return;
  if(key==='arrowup'||key==='w')changeLane(run,-1);
  if(key==='arrowdown'||key==='s')changeLane(run,1);
  if(key===' ')act('jump');
  if(key==='shift')act('dash');
});
function pointer(event) {
  const rect=canvas.getBoundingClientRect();
  return {x:(event.clientX-rect.left)*1280/rect.width,y:(event.clientY-rect.top)*800/rect.height};
}
canvas.addEventListener('pointermove',event=>{
  globalThis.gobblePointer=pointer(event);
  const p=globalThis.gobblePointer;
  canvas.style.cursor=buttons.some(b=>p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h)?'pointer':'default';
});
canvas.addEventListener('pointerdown',event=>{
  const p=pointer(event);sounds.unlock();
  const target=[...buttons].reverse().find(b=>p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h);
  if(target){act(target.action);return;}
  if(mode==='playing' && p.y>350 && p.y<690)run.lane=LANES.reduce((best,y,i)=>Math.abs(y-p.y)<Math.abs(LANES[best]-p.y)?i:best,0);
});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode==='playing')act('pause');});
function render() {
  if(mode==='title')titleScreen(ctx,clock,best,sounds.muted);
  else if(mode==='caught'||mode==='escaped')endScreen(ctx,run,clock,best,sounds.muted);
  else {worldScreen(ctx,run,clock,sounds.muted,best);if(mode==='paused')pauseScreen(ctx);}
}
function frame(now) {
  const dt=Math.min(.05,(now-last)/1000||0);last=now;clock+=dt;
  if(mode==='playing'){
    stepRun(run,dt);sounds.tick(dt);
    for(const event of run.events)sounds.play(event);run.events=[];
    if(run.mode!=='playing'){
      mode=run.mode;best=Math.max(best,Math.floor(run.score));
      if(!saved){try{localStorage.setItem('gobble-best',String(best));}catch{}saved=true;}
      status.textContent=mode==='escaped'?'Escaped! Press Enter or click Run it back.':'Caught! Press Enter or click One more gobble.';
    }
  }
  render();requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
