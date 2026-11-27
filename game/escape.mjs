export const LANES = [434, 530, 626];
export const FINISH = 1000;
export const STAGES = [
  { name: 'THE FARMYARD', tag: '01 / A VERY BAD INVITATION', start: 0, end: 330 },
  { name: 'THE KITCHEN', tag: '02 / OUT OF THE FRYING PAN', start: 330, end: 700 },
  { name: 'THE LAST FENCE', tag: '03 / FREEDOM HAS FEATHERS', start: 700, end: 1000 }
];
export function createRun(seed = Math.floor(Math.random()*1000000)) {
  return { seed, random: seed || 1, mode: 'playing', time: 0, distance: 0, score: 0,
    corn: 0, combo: 0, bestCombo: 0, lane: 1, y: LANES[1], jump: 0, jumpTime: 0,
    dash: 0, energy: 70, lives: 3, gap: 82, invincible: 0, stage: 0, spawn: 1,
    objects: [], particles: [], notices: [{ text: 'DINNER IS CANCELLED. RUN!', time: 3 }],
    shake: 0, row: 0, lastLane: -1, events: [], nearMisses: 0, dodged: 0 };
}
export function random(run) {
  run.random = (Math.imul(run.random,1664525)+1013904223)>>>0;
  return run.random/4294967296;
}
export function changeLane(run, direction) {
  if (run.mode !== 'playing') return;
  run.lane = Math.max(0, Math.min(2, run.lane + direction));
}
export function jumpTurkey(run) {
  if (run.mode !== 'playing' || run.jumpTime > 0) return;
  run.jumpTime = .74;
  run.events.push('jump');
}
export function dashTurkey(run) {
  if (run.mode !== 'playing' || run.energy < 45 || run.dash > 0) return;
  run.energy -= 45; run.dash = 1.15;
  run.gap = Math.min(100,run.gap + 10);
  run.events.push('dash');
  notice(run, 'TURBO GOBBLE!', 1.2);
}
export function notice(run, text, duration = 1.5) {
  run.notices = [{ text, time: duration }];
}
export function scatter(run, x, y, color, count = 12) {
  for (let i=0; i<count; i++) run.particles.push({x,y,vx:(random(run)-.5)*260,vy:-random(run)*220-30,life:.6+random(run)*.5,color,size:3+random(run)*6});
}
export function spawnObstacleRow(run) {
  const lane = Math.floor(random(run)*3);
  const types = run.stage === 1 ? ['oven','knife','knife','hay'] : ['hay','knife','oven','hay'];
  const type = types[Math.floor(random(run)*types.length)];
  run.objects.push({ type, lane, x: 1410, done:false });
  // Every pattern has an open lane. Corn marks a safe route but invites a jump bonus.
  const safe = (lane + 1 + Math.floor(random(run)*2))%3;
  for (let i=0; i<4; i++) run.objects.push({type:'corn',lane:safe,x:1410+i*52,done:false});
  if (run.stage > 0 && run.row%3===2) {
    run.objects.push({type:run.stage===1?'oven':'hay',lane:(safe+1)%3,x:1640,done:false});
  }
  if (run.row%4===1) for(let i=0;i<3;i++) run.objects.push({type:'corn',lane,x:1540+i*45,done:false});
  run.row++; run.lastLane = lane;
}
export function stumble(run, object) {
  run.lives--; run.gap -= 25; run.combo = 0; run.invincible = 1.65;
  run.shake = .42; run.dash = 0; run.events.push('hit');
  scatter(run,360,run.y-45,'#ffe6b4',20);
  notice(run, object.type==='oven'?'TOO HOT! CHANGE LANES.':'FEATHERS! THE FARMER IS CLOSER.',2);
}
export function stepRun(run, dt) {
  if (run.mode !== 'playing') return;
  dt = Math.min(dt,.05);
  run.time += dt;
  run.distance = Math.min(FINISH,run.distance+dt*(run.dash>0?24:14));
  run.score += dt * (run.dash>0?18:5);
  run.y += (LANES[run.lane]-run.y)*Math.min(1,dt*15);
  run.jumpTime = Math.max(0,run.jumpTime-dt);
  run.jump = run.jumpTime>0 ? Math.sin((1-run.jumpTime/.74)*Math.PI)*112 : 0;
  run.dash = Math.max(0,run.dash-dt);
  run.invincible = Math.max(0,run.invincible-dt);
  run.shake = Math.max(0,run.shake-dt);
  run.energy = Math.min(100,run.energy + dt*4);
  run.gap = Math.min(100,run.gap+dt*1.2);
  const stage = run.distance<330?0:run.distance<700?1:2;
  if (stage!==run.stage) { run.stage=stage; run.events.push('stage'); notice(run,STAGES[stage].name,2.6); }
  run.spawn -= dt;
  if (run.spawn<=0) { spawnObstacleRow(run); run.spawn = [2.1,1.65,1.45][run.stage]; }
  const speed = (run.dash>0?455:300)+run.stage*28;
  for (const object of run.objects) {
    object.x -= speed*dt;
    const onLane = Math.abs(run.y-LANES[object.lane])<37;
    const atTurkey = Math.abs(object.x-360)<(object.type==='oven'?51:35);
    if (!object.done && onLane && atTurkey) {
      if (object.type==='corn' && run.jump<96) {
        object.done=true;run.corn++;run.combo++;run.bestCombo=Math.max(run.bestCombo,run.combo);
        run.score+=25+Math.min(75,run.combo*3);run.energy=Math.min(100,run.energy+4);
        run.events.push('corn');scatter(run,object.x,run.y-48,'#ffc34f',6);
        if(run.combo%12===0)notice(run,`${run.combo} CORN COMBO!`,1.3);
      } else if (object.type!=='corn') {
        if (run.dash>0 && object.type!=='oven') {
          object.done=true;run.score+=60;run.dodged++;scatter(run,object.x,run.y-32,'#eda451',16);
        } else if (run.jump>65 && object.type!=='oven') {
          if(!object.leaped) {run.score+=80;run.dodged++;object.leaped=true;}
        } else if (run.invincible===0) { object.done=true;stumble(run,object); }
      }
    }
    if(!object.done && !object.passed && object.type!=='corn' && object.x<300) {
      object.passed=true;
      if(onLane && run.jump>35){run.nearMisses++;run.score+=40;}
    }
  }
  run.objects=run.objects.filter(o=>o.x>-150 && !o.done);
  for(const p of run.particles){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=420*dt;p.life-=dt;}
  run.particles=run.particles.filter(p=>p.life>0);
  for(const n of run.notices)n.time-=dt;
  run.notices=run.notices.filter(n=>n.time>0);
  if (run.lives<=0 || run.gap<=0) {run.mode='caught';run.events.push('caught');}
  else if(run.distance>=FINISH){run.mode='escaped';run.score+=run.lives*250;run.events.push('escape');}
}
