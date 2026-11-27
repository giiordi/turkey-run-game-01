import { C, rounded, ellipse, path, line, text, star, leaf, turkey, farmer, corn, oven, knife, hay, landscape } from './art.mjs';
import { STAGES, LANES } from './escape.mjs';

export const buttons = [];
export function button(ctx,label,x,y,w,h,action,primary=false,small=false) {
  const hover=globalThis.gobblePointer && globalThis.gobblePointer.x>=x && globalThis.gobblePointer.x<=x+w && globalThis.gobblePointer.y>=y && globalThis.gobblePointer.y<=y+h;
  rounded(ctx,x,y+5,w,h,12,C.ink);
  rounded(ctx,x,y,w,h,12,primary?(hover?'#ffd27b':C.gold):(hover?'#fff8e5':C.cream),C.ink,2.5);
  text(ctx,label,x+w/2,y+h/2+(small?6:8),small?16:22,C.ink,900,'center');
  buttons.push({x,y,w,h,action});
}
function smallCaps(ctx,label,x,y,color=C.ink,size=13) { text(ctx,label,x,y,size,color,800); }
function stamp(ctx,label,x,y,rotation=-.1) {
  ctx.save();ctx.translate(x,y);ctx.rotate(rotation);rounded(ctx,-87,-20,174,39,7,C.teal,C.cream,2);text(ctx,label,0,6,15,C.cream,900,'center');ctx.restore();
}
export function frame(ctx,muted,mode) {
  ctx.fillStyle=C.cream;ctx.fillRect(0,0,1280,180);
  smallCaps(ctx,'A SMALL BIRD. A VERY BIG PROBLEM.',38,36,C.plum,12);
  text(ctx,'GOBBLE!',38,76,35,C.ink,1000);
  text(ctx,'THE GREAT DINNER BREAK',217,70,13,C.plum,800);
  if(mode!=='title')button(ctx,mode==='playing'?'Ⅱ PAUSE':'← MENU',1050,26,105,39,mode==='playing'?'pause':'menu',false,true);
  button(ctx,muted?'♪ OFF':'♪ ON',1171,26,75,39,'mute',false,true);
  line(ctx,36,94,1244,94,C.ink,2);
}
function illustratedTicket(ctx,x,y,n,label,detail) {
  rounded(ctx,x,y,325,75,10,'#fff5dc',C.ink,2);
  ellipse(ctx,x+34,y+37,20,20,C.ink);text(ctx,n,x+34,y+44,18,C.gold,900,'center');
  text(ctx,label,x+68,y+30,17,C.ink,900);text(ctx,detail,x+68,y+54,13,C.plum,600);
}
export function titleScreen(ctx,time,best,muted) {
  buttons.length=0;frame(ctx,muted,'title');
  landscape(ctx,0,22,time*.35);
  // A cream editorial panel makes the title legible against the illustrated chase.
  path(ctx,[[0,95],[614,95],[658,690],[0,690]],C.cream);
  smallCaps(ctx,'THANKSGIVING, 5:59 PM',40,138,C.red,14);
  text(ctx,'DINNER',35,225,96,C.ink,1000);
  text(ctx,'IS CANCELLED.',36,303,68,C.ink,1000);
  rounded(ctx,42,326,323,36,6,C.orange);text(ctx,'AND YOU’RE TAKING THE CORN.',203,350,15,C.cream,900,'center');
  text(ctx,'One turkey. Three escapes. Zero side dishes.',42,397,21,C.plum,650);
  text(ctx,'Dodge the oven. Leap the carving knife.',42,429,20,C.plum,550);
  text(ctx,'Keep your feathers. Lose the farmer.',42,459,20,C.plum,550);
  button(ctx,'RUN FOR YOUR LIFE   →',42,495,386,66,'start',true);
  text(ctx,'ENTER TO START  •  A ~70 SECOND ESCAPE',43,588,13,C.plum,800);
  if(best)text(ctx,`YOUR BEST ESCAPE  ${String(best).padStart(5,'0')} PTS`,43,624,14,C.teal,900);
  ellipse(ctx,880,578,158,28,'#68424a44');
  turkey(ctx,860,562,2.5,time,'happy');
  farmer(ctx,1148,526,.98,time,true);
  oven(ctx,680,631,.9,time);knife(ctx,1127,641,1.1,time);
  corn(ctx,1062,571,1.05,time);corn(ctx,1018,604,.8,time);
  stamp(ctx,'NOT THE MAIN COURSE',881,233,.08);
  star(ctx,1076,290,19,C.cream);star(ctx,699,281,11,C.gold);
  text(ctx,'“I brought my own exit.”',881,649,17,C.cream,800,'center','serif');
  rounded(ctx,0,691,1280,109,0,C.paper);
  illustratedTicket(ctx,38,709,'1','SWITCH LANES','W / S or ↑ / ↓  •  click a lane');
  illustratedTicket(ctx,381,709,'2','LEAP THE SHARP STUFF','SPACE or click JUMP');
  illustratedTicket(ctx,724,709,'3','CORN = TURBO FUEL','SHIFT to dash  •  ovens stay solid');
  text(ctx,'100% TURKEY',1166,745,15,C.red,1000,'center');text(ctx,'0% WILLING',1166,767,13,C.plum,800,'center');
}
function stat(ctx,label,value,x,w=150) {
  smallCaps(ctx,label,x,122,C.plum,11);text(ctx,value,x,155,29,C.ink,950);
}
export function runHud(ctx,run,muted,best) {
  frame(ctx,muted,run.mode);
  stat(ctx,'DISTANCE',`${Math.floor(run.distance)} / 1000 m`,38,250);
  stat(ctx,'SCORE',String(Math.floor(run.score)).padStart(5,'0'),291);
  smallCaps(ctx,'FEATHERS LEFT',476,122,C.plum,11);
  for(let i=0;i<3;i++){
    ctx.save();ctx.translate(493+i*34,145);ctx.rotate(.35);
    ellipse(ctx,0,0,8,17,i<run.lives?C.orange:'#c5b29c',0,C.ink);line(ctx,0,-10,0,20,C.ink,2);ctx.restore();
  }
  stat(ctx,'CORN COMBO',`×${run.combo}`,616);
  smallCaps(ctx,'FARMER’S REACH',785,122,C.plum,11);
  rounded(ctx,785,136,174,16,8,'#d9c5a0');rounded(ctx,785,136,Math.max(8,(100-run.gap)/100*174),16,8,run.gap<35?C.red:C.orange);
  text(ctx,run.gap<40?'HE’S RIGHT BEHIND YOU!':'KEEP THOSE FEET MOVING',785,169,10,run.gap<40?C.red:C.plum,800);
  smallCaps(ctx,'TURBO GOBBLE',1000,122,C.plum,11);
  rounded(ctx,1000,136,243,16,8,'#d9c5a0');rounded(ctx,1000,136,Math.max(5,run.energy*2.43),16,8,run.energy>=45?C.teal:'#a7a77b');
  line(ctx,1109,133,1109,155,C.cream,2);text(ctx,run.energy>=45?'SHIFT • READY':'COLLECT CORN TO REFUEL',1000,169,10,C.teal,800);
  rounded(ctx,0,180,1280,11,0,C.ink);
  const stage=STAGES[run.stage];
  rounded(ctx,31,205,268,51,8,C.ink);
  text(ctx,stage.tag,46,224,10,C.gold,800);text(ctx,stage.name,46,246,18,C.cream,900);
  rounded(ctx,970,208,273,36,18,'#fff1ceeb',C.ink,2);
  const progress=run.distance/1000;
  line(ctx,998,226,1216,226,'#b9aa8f',3);line(ctx,998,226,998+218*progress,226,C.teal,4);
  for(let i=0;i<3;i++)ellipse(ctx,998+[0,.33,.7][i]*218,226,5,5,run.stage>=i?C.teal:C.paper);
  ellipse(ctx,998+218*progress,226,7,7,C.orange,0,C.ink);
  text(ctx,'FREEDOM →',1218,274,11,C.cream,900,'right');
  rounded(ctx,0,691,1280,109,0,C.cream);
  line(ctx,35,691,1245,691,C.ink,2);
  text(ctx,'DON’T BE',37,728,14,C.red,900);text(ctx,'THE SPECIAL.',37,753,22,C.ink,950);
  text(ctx,'↑ ↓  CHANGE LANES',254,735,15,C.plum,850);
  text(ctx,'OVEN? GO AROUND.  KNIFE? GO OVER.',254,761,11,C.plum,750);
  button(ctx,'SPACE  ↑ JUMP',609,715,194,53,'jump',true,true);
  button(ctx,'SHIFT  » DASH',818,715,194,53,'dash',run.energy>=45,true);
  text(ctx,`BEST  ${String(best).padStart(5,'0')}`,1238,735,13,C.plum,800,'right');
  text(ctx,'P PAUSE  /  M SOUND',1238,760,11,C.plum,700,'right');
}
export function worldScreen(ctx,run,time,muted,best) {
  buttons.length=0;
  landscape(ctx,run.stage,run.distance,time);
  const shake=run.shake?Math.sin(time*80)*run.shake*14:0;
  ctx.save();ctx.translate(shake,0);
  const characters=[];
  for(const object of run.objects)characters.push({...object,y:LANES[object.lane],kind:'object'});
  characters.push({kind:'farmer',x:360-105-run.gap*1.2,y:run.y+5});
  characters.push({kind:'turkey',x:360,y:run.y});
  characters.sort((a,b)=>a.y-b.y || a.x-b.x);
  for(const o of characters){
    if(o.kind==='farmer'){
      ellipse(ctx,o.x,o.y+5,43,10,'#44313e33');farmer(ctx,o.x,o.y,.84,time,true);
      rounded(ctx,o.x-50,o.y-178,105,23,5,C.red);text(ctx,'THE FARMER',o.x+2,o.y-162,11,C.cream,900,'center');
    }else if(o.kind==='turkey'){
      ellipse(ctx,o.x,o.y+9,47-run.jump*.12,11-run.jump*.035,'#44313e44');
      if(run.dash>0)for(let i=0;i<5;i++)line(ctx,o.x-100-i*25,o.y-38+i*8,o.x-63-i*25,o.y-38+i*8,C.cream,4);
      ctx.globalAlpha=run.invincible>0 && Math.sin(time*28)>0?.4:1;
      turkey(ctx,o.x,o.y-run.jump,.88,time);ctx.globalAlpha=1;
      path(ctx,[[348,o.y-145-run.jump],[372,o.y-145-run.jump],[360,o.y-134-run.jump]],C.cream);
      text(ctx,'YOU',360,o.y-154-run.jump,11,C.cream,950,'center');
    }else{
      if(o.type==='corn'){corn(ctx,o.x,o.y-41+Math.sin(time*4+o.x*.01)*4,.75,time);continue;}
      ellipse(ctx,o.x,o.y+4,o.type==='oven'?53:42,10,'#44313e33');
      if(o.type==='oven'){
        oven(ctx,o.x,o.y,.9,time);
        rounded(ctx,o.x-46,o.y-138,92,22,4,C.red);text(ctx,'GO AROUND',o.x,o.y-123,10,C.cream,900,'center');
      }
      if(o.type==='knife'){
        knife(ctx,o.x,o.y,.95,time);text(ctx,'↑ JUMP',o.x,o.y-88,11,C.cream,900,'center');
      }
      if(o.type==='hay')hay(ctx,o.x,o.y,.9);
    }
  }
  for(const p of run.particles){ctx.globalAlpha=Math.max(0,Math.min(1,p.life*2));leaf(ctx,p.x,p.y,p.size*.1,time*4,p.color);}
  ctx.globalAlpha=1;ctx.restore();
  runHud(ctx,run,muted,best);
  if(run.notices.length){
    const n=run.notices[0];const width=Math.min(650,n.text.length*14+48);
    rounded(ctx,640-width/2,285,width,44,9,C.cream,C.ink,2);
    text(ctx,n.text,640,314,19,C.ink,950,'center');
  }
}
export function endScreen(ctx,run,time,best,muted) {
  buttons.length=0;
  landscape(ctx,run.mode==='escaped'?2:1,run.distance,time*.3);
  ctx.fillStyle='#30233677';ctx.fillRect(0,180,1280,512);
  ctx.fillStyle=C.ink;ctx.fillRect(0,691,1280,109);
  frame(ctx,muted,run.mode);
  rounded(ctx,95,131,1090,590,24,C.cream,C.ink,4);
  const escaped=run.mode==='escaped';
  rounded(ctx,119,155,409,539,16,escaped?'#325a55':'#9b4e47');
  for(let i=0;i<14;i++){star(ctx,145+(i*97)%360,184+(i*61)%410,i%3===0?10:5,i%2?C.gold:'#f1cc9380',time*.1+i);}
  ellipse(ctx,322,587,126,23,'#1f293d55');turkey(ctx,302,563,2.2,time,escaped?'happy':'run');
  if(!escaped){oven(ctx,430,613,.85,time);text(ctx,'TABLE FOR… ONE?',322,211,19,C.cream,950,'center');}
  else text(ctx,'OFFICIALLY OFF THE MENU.',322,212,18,C.cream,950,'center');
  stamp(ctx,escaped?'CERTIFIED WILD BIRD':'STILL MOSTLY FEATHERS',322,653,escaped?-.08:.06);
  smallCaps(ctx,escaped?'THANKSGIVING HAS A PLOT TWIST.':'WELL. THAT WAS A CLOSE SHAVE.',574,192,C.red,14);
  text(ctx,escaped?'FREE RANGE.':'OH, GRAVY.',569,273,69,C.ink,1000);
  text(ctx,escaped?'VERY FREE.':'YOU’RE CAUGHT.',572,331,escaped?64:49,C.ink,1000);
  text(ctx,escaped?'You escaped dinner. The corn came too.':'The farmer caught up. Dinner can wait',576,377,21,C.plum,650);
  text(ctx,escaped?'Somewhere, a farmer is eating salad.':'one more run. Your feathers depend on it.',576,409,21,C.plum,650);
  line(ctx,576,438,1137,438,'#c8b28e',2);
  text(ctx,String(Math.floor(run.score)).padStart(5,'0'),575,492,40,C.teal,950);
  smallCaps(ctx,'FINAL SCORE',577,514,C.plum,11);
  text(ctx,`${Math.floor(run.distance)} m`,820,489,31,C.ink,900);smallCaps(ctx,'DISTANCE',822,514,C.plum,11);
  text(ctx,`×${run.corn}`,1024,489,31,C.ink,900);smallCaps(ctx,'CORN SAVED',1025,514,C.plum,11);
  text(ctx,`BEST COMBO ×${run.bestCombo}   •   ${run.dodged} CLEAN LEAPS   •   BEST ${best}`,576,554,12,C.plum,850);
  button(ctx,escaped?'RUN IT BACK   ↻':'ONE MORE GOBBLE   ↻',576,585,458,66,'start',true);
  text(ctx,'ENTER TO RESTART  •  EVERY RUN IS A NEW DINNER PLAN',577,679,11,C.plum,800);
  text(ctx,'GOBBLE!   THE GREAT DINNER BREAK',640,767,14,C.cream,850,'center');
}
export function pauseScreen(ctx) {
  ctx.fillStyle='#302336b8';ctx.fillRect(0,180,1280,512);
  rounded(ctx,371,294,538,248,20,C.cream,C.ink,3);
  text(ctx,'PLAYING DEAD?',640,359,38,C.ink,1000,'center');
  text(ctx,'A sound turkey strategy. Take a breath.',640,399,18,C.plum,650,'center');
  button(ctx,'KEEP RUNNING   →',426,434,428,60,'pause',true);
}
