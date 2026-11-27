// Original Canvas illustration primitives. No downloaded art, fonts, or textures.
export const C = { ink:'#302336', cream:'#fff2d4', paper:'#f8e5bc', gold:'#ffbd4a', orange:'#eb703f', red:'#bb443e', plum:'#65405a', teal:'#3e7770', mint:'#b9d89e', dark:'#213d43' };
export function rounded(ctx,x,y,w,h,r,fill,stroke=null,width=2) {
  ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fillStyle=fill;ctx.fill();
  if(stroke){ctx.lineWidth=width;ctx.strokeStyle=stroke;ctx.stroke();}
}
export function ellipse(ctx,x,y,rx,ry,fill,rotation=0,stroke=null) {
  ctx.beginPath();ctx.ellipse(x,y,rx,ry,rotation,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill();
  if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=3;ctx.stroke();}
}
export function path(ctx,points,fill,stroke=null,width=3) {
  ctx.beginPath();ctx.moveTo(points[0][0],points[0][1]);for(const p of points.slice(1))ctx.lineTo(p[0],p[1]);
  ctx.closePath();ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.lineJoin='round';ctx.stroke();}
}
export function line(ctx,x,y,x2,y2,color,width=3) {
  ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x2,y2);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineCap='round';ctx.stroke();
}
export function text(ctx,label,x,y,size=20,color=C.ink,weight=700,align='left',font='sans-serif') {
  ctx.font=`${weight} ${size}px ${font}`;ctx.textAlign=align;ctx.textBaseline='alphabetic';ctx.fillStyle=color;ctx.fillText(label,x,y);
}
export function star(ctx,x,y,r,color,rotation=0) {
  const p=[];for(let i=0;i<10;i++){const a=rotation+i*Math.PI/5-Math.PI/2;const s=i%2?r*.45:r;p.push([x+Math.cos(a)*s,y+Math.sin(a)*s]);}path(ctx,p,color);
}
export function leaf(ctx,x,y,s,rotation=0,color=C.orange) {
  ctx.save();ctx.translate(x,y);ctx.rotate(rotation);path(ctx,[[0,12*s],[-10*s,0],[-4*s,-2*s],[-5*s,-13*s],[2*s,-7*s],[7*s,-13*s],[9*s,-2*s],[16*s,0],[5*s,10*s]],color);line(ctx,0,15*s,4*s,-4*s,C.red,1.2);ctx.restore();
}
export function turkey(ctx,x,y,s=1,time=0,pose='run') {
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  const flap=Math.sin(time*14)*.08;
  // Each feather has its own cream tip and quill, like a little paper fan.
  for(let i=0;i<7;i++){
    const a=-1.45+i*.25+flap;
    ctx.save();ctx.translate(-22,-39);ctx.rotate(a);
    rounded(ctx,-15,-79,30,92,15,[C.red,C.orange,'#a85445',C.gold,'#aa4e43',C.orange,C.red][i],C.ink,3);
    rounded(ctx,-11,-75,22,18,9,C.paper);
    line(ctx,0,-48,0,6,'#77394a',2);ctx.restore();
  }
  const stride=pose==='run'?Math.sin(time*17)*15:5;
  line(ctx,-17,-10,-23+stride,14,C.ink,9);line(ctx,15,-10,22-stride,13,C.ink,9);
  line(ctx,-23+stride,14,-11+stride,14,C.gold,6);line(ctx,22-stride,13,35-stride,13,C.gold,6);
  ellipse(ctx,0,-42,46,38,'#8f493f',-.12,C.ink);
  ellipse(ctx,8,-35,29,23,'#b96745',-.25);
  ctx.save();ctx.translate(-7,-45);ctx.rotate(-.25+flap*2);
  path(ctx,[[-22,-5],[23,0],[7,17],[-18,13]],C.orange,C.ink,3);
  line(ctx,-8,3,8,7,'#f5a85e',3);ctx.restore();
  // Upright neck, inquisitive eyes, a red wattle and a streaming dinner napkin.
  rounded(ctx,23,-105,27,70,13,'#d48e59',C.ink,3);
  ellipse(ctx,42,-106,26,27,'#eab879',0,C.ink);
  path(ctx,[[61,-111],[84,-100],[61,-94]],C.gold,C.ink,3);
  ellipse(ctx,60,-85,7,16,C.red,-.15,C.ink);
  ellipse(ctx,46,-113,10,12,C.cream);ellipse(ctx,50,-113,4,6,C.ink);
  line(ctx,39,-130,52,-130,C.ink,3);
  path(ctx,[[24,-80],[48,-74],[49,-65],[22,-70]],C.teal,C.ink,2);
  path(ctx,[[27,-74],[-5,-85],[1,-67],[-17,-64],[25,-66]],C.teal,C.ink,2);
  ellipse(ctx,25,-71,6,6,C.mint);
  if(pose==='happy'){
    line(ctx,75,-138,82,-151,C.gold,4);line(ctx,87,-127,103,-130,C.gold,4);
    star(ctx,90,-158,7,C.gold);
  }
  ctx.restore();
}
export function farmer(ctx,x,y,s=1,time=0,angry=false) {
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  const stride=Math.sin(time*13)*18;
  line(ctx,-13,-34,-25+stride,0,C.ink,15);line(ctx,18,-33,24-stride,0,C.ink,15);
  rounded(ctx,-42+stride,-5,29,13,5,'#533b40');rounded(ctx,12-stride,-5,31,13,5,'#533b40');
  rounded(ctx,-31,-110,62,74,16,C.orange,C.ink,3);
  path(ctx,[[-23,-91],[24,-91],[29,-34],[-24,-34]],C.teal,C.ink,3);
  line(ctx,-22,-107,-13,-76,C.dark,8);line(ctx,23,-107,15,-76,C.dark,8);
  rounded(ctx,-9,-71,24,18,3,'#6e9c85');ellipse(ctx,-13,-84,3,3,C.gold);ellipse(ctx,17,-84,3,3,C.gold);
  line(ctx,25,-94,47,-78,C.orange,16);line(ctx,47,-78,62,-99,'#e8aa77',11);
  line(ctx,-25,-94,-47,-70,C.orange,16);line(ctx,-47,-70,-32,-52,'#e8aa77',11);
  rounded(ctx,-19,-148,42,43,16,'#efb982',C.ink,3);
  ellipse(ctx,26,-129,10,7,'#efb982',0,C.ink);
  ellipse(ctx,13,-135,3,4,C.ink);
  path(ctx,[[3,-123],[25,-123],[20,-115],[10,-116]],'#764438');
  line(ctx,5,-143,20,-140,C.ink,3);
  rounded(ctx,-24,-171,52,28,9,'#e8ae59',C.ink,3);rounded(ctx,-39,-151,82,12,6,C.gold,C.ink,3);
  rounded(ctx,-24,-154,52,7,2,C.red);
  // A clearly visible carving knife, never a borrowed sprite.
  ctx.save();ctx.translate(64,-102);ctx.rotate(.25+Math.sin(time*8)*.12);
  rounded(ctx,-5,-13,12,30,4,C.red,C.ink,3);path(ctx,[[-4,-13],[-8,-79],[10,-79],[21,-26],[9,-13]],'#e1e8d4',C.ink,3);
  line(ctx,1,-67,7,-31,'#fff8e8',3);ctx.restore();
  if(angry){text(ctx,'!',-12,-190,36,C.red,900);}
  ctx.restore();
}
export function corn(ctx,x,y,s=1,spin=0) {
  ctx.save();ctx.translate(x,y);ctx.rotate(-.3+Math.sin(spin)*.1);ctx.scale(s,s);
  ellipse(ctx,0,0,12,23,C.gold,0,C.ink);
  for(let row=-2;row<=2;row++)for(let col=-1;col<=1;col++)ellipse(ctx,col*6,row*7,2,2,'#fff0a0');
  path(ctx,[[-12,19],[-21,0],[-7,6],[0,23]],C.teal,C.ink,2);
  path(ctx,[[0,23],[14,-3],[19,9],[10,26]],'#89aa68',C.ink,2);ctx.restore();
}
export function oven(ctx,x,y,s=1,time=0) {
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  rounded(ctx,-49,-105,98,100,9,'#596a67',C.ink,4);
  rounded(ctx,-51,-111,102,24,5,C.paper,C.ink,3);
  for(let i=0;i<4;i++)ellipse(ctx,-33+i*22,-99,4,4,C.ink);
  rounded(ctx,-39,-78,78,60,6,'#332735',C.ink,3);
  rounded(ctx,-31,-66,62,40,4,'#d25234');
  for(let i=0;i<4;i++)path(ctx,[[-26+i*15,-29],[-27+i*15,-49-Math.sin(time*8+i)*8],[-18+i*15,-39],[-10+i*15,-58-Math.sin(time*6+i)*8],[-6+i*15,-29]],C.gold);
  line(ctx,-29,-72,29,-72,C.paper,5);
  rounded(ctx,-45,-6,16,9,2,C.ink);rounded(ctx,29,-6,16,9,2,C.ink);
  for(let i=0;i<3;i++){
    const dx=-25+i*25;
    ctx.beginPath();ctx.moveTo(dx,-125);ctx.bezierCurveTo(dx-17,-140,dx+12,-146,dx,-162-Math.sin(time*3+i)*5);
    ctx.strokeStyle='#fbe1bc99';ctx.lineWidth=5;ctx.stroke();
  }
  ctx.restore();
}
export function knife(ctx,x,y,s=1,time=0) {
  ctx.save();ctx.translate(x,y-48);ctx.rotate(-.14+Math.sin(time*5)*.1);ctx.scale(s,s);
  ellipse(ctx,0,54,62,8,'#49333833');
  rounded(ctx,-63,-13,48,25,7,C.red,C.ink,3);
  ellipse(ctx,-48,0,3,3,C.paper);ellipse(ctx,-29,0,3,3,C.paper);
  path(ctx,[[-14,-15],[70,-15],[54,12],[-14,14]],'#e8ead9',C.ink,3);
  line(ctx,-6,-8,51,-8,'#fffdf0',3);ctx.restore();
}
export function hay(ctx,x,y,s=1) {
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  rounded(ctx,-45,-63,90,61,9,'#eab35d',C.ink,3);
  for(let i=0;i<9;i++)line(ctx,-35+i*9,-52,-40+i*9,-14,'#c78845',2);
  line(ctx,-25,-62,-25,-3,C.red,5);line(ctx,25,-62,25,-3,C.red,5);
  line(ctx,-43,-35,43,-35,'#f6d587',2);ctx.restore();
}
export function pumpkin(ctx,x,y,s=1) {
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);line(ctx,0,-18,4,-30,C.teal,6);
  ellipse(ctx,-12,0,18,21,C.orange,0,C.ink);ellipse(ctx,12,0,18,21,C.orange,0,C.ink);ellipse(ctx,0,0,13,23,'#ef9750',0,C.ink);ctx.restore();
}
export function tree(ctx,x,y,s=1,color=C.red) {
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  path(ctx,[[-10,0],[-5,-120],[8,-120],[14,0]],'#62404a');
  ellipse(ctx,-35,-131,50,55,color);ellipse(ctx,18,-155,60,70,color);ellipse(ctx,53,-119,47,52,color);ellipse(ctx,-9,-102,52,46,color);
  line(ctx,2,-18,0,-110,'#6f4044',5);line(ctx,0,-62,-29,-91,'#6f4044',4);line(ctx,1,-76,31,-113,'#6f4044',4);ctx.restore();
}
export function barn(ctx,x,y,s=1) {
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  path(ctx,[[-115,0],[-115,-141],[-70,-202],[70,-202],[115,-141],[115,0]],'#ad5148',C.ink,4);
  for(let i=-100;i<110;i+=20)line(ctx,i,-137,i,-2,'#c36850',3);
  path(ctx,[[-130,-139],[-74,-217],[74,-217],[130,-139],[113,-132],[64,-197],[-64,-197],[-113,-132]],C.ink);
  rounded(ctx,-51,-108,102,108,2,'#744047',C.paper,6);
  line(ctx,0,-103,0,-1,C.paper,4);line(ctx,-46,-100,46,-4,C.paper,5);line(ctx,46,-100,-46,-4,C.paper,5);
  rounded(ctx,-28,-175,56,42,4,C.paper,C.ink,3);line(ctx,0,-172,0,-135,C.ink,3);line(ctx,-25,-154,25,-154,C.ink,3);
  text(ctx,'HARVEST FARM',0,-120,11,C.paper,900,'center');ctx.restore();
}
export function fence(ctx,x,y,s=1) {
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  for(let i=0;i<5;i++)path(ctx,[[i*50,0],[i*50,-62],[i*50+8,-75],[i*50+16,-62],[i*50+16,0]],'#f0c68a',C.ink,2);
  rounded(ctx,-5,-53,225,11,2,'#e1ad73',C.ink,2);rounded(ctx,-5,-25,225,11,2,'#e1ad73',C.ink,2);ctx.restore();
}
export function landscape(ctx,stage,distance,time) {
  const kitchen=stage===1, night=stage===2;
  const sky=ctx.createLinearGradient(0,180,0,540);
  sky.addColorStop(0,kitchen?'#3b4145':night?'#3d4057':'#ec986f');sky.addColorStop(1,kitchen?'#9e765f':night?'#889480':'#f7d396');
  ctx.fillStyle=sky;ctx.fillRect(0,180,1280,510);
  if(kitchen){
    for(let x=0;x<1280;x+=80)for(let y=195;y<420;y+=55){rounded(ctx,x+2,y,76,51,1,(x/80+y/55)%2?'#dbc79b':'#cfb58c');}
    for(let i=0;i<4;i++){
      const x=i*370-(distance*1.8)%370;
      rounded(ctx,x,213,260,125,5,'#774c46',C.ink,4);
      rounded(ctx,x+12,224,111,101,4,'#a77257',C.paper,2);rounded(ctx,x+135,224,111,101,4,'#a77257',C.paper,2);
      ellipse(ctx,x+108,276,4,4,C.gold);ellipse(ctx,x+151,276,4,4,C.gold);
    }
    rounded(ctx,0,358,1280,27,2,'#e8d6af',C.ink,4);
    for(let x=30;x<1280;x+=230){line(ctx,x,385,x,420,'#65494a',13);}
    text(ctx,'THANKSGIVING SPECIAL: DEFINITELY NOT YOU',640,348,15,C.cream,800,'center');
  }else{
    ellipse(ctx,1017,267,54,54,night?'#f6e8bd':'#ffe0a0');
    if(night){for(let i=0;i<22;i++)star(ctx,(i*157+73)%1280,200+(i*61)%155,i%3?2:4,'#fbe6b8');}
    for(let i=0;i<5;i++)ellipse(ctx,i*370-120-(distance*.15)%370,397,260,99,night?'#486264':'#b89169');
    for(let i=0;i<5;i++)ellipse(ctx,i*430+80-(distance*.4)%430,427,255,80,night?'#365958':'#829375');
    for(let i=0;i<5;i++){const x=i*380-100-(distance*1.05)%380;tree(ctx,x,408,.8,night?'#557163':i%2?'#bb694d':'#c78251');}
    barn(ctx,860-(distance*.6)%1500,422,.8);
    for(let i=0;i<7;i++)fence(ctx,i*240-(distance*2)%240,438,.8);
    if(night){rounded(ctx,1120,292,142,62,5,C.teal,C.cream,3);text(ctx,'WILD WOODS',1191,317,15,C.cream,900,'center');text(ctx,'NO DINNER HERE →',1191,340,11,C.gold,800,'center');}
  }
  ctx.fillStyle=kitchen?'#a7785d':night?'#86745f':'#c79765';ctx.fillRect(0,415,1280,275);
  for(let lane=0;lane<3;lane++){
    const y=434+lane*96;
    ctx.fillStyle=kitchen?(lane%2?'#b58d6e':'#aa8264'):(lane%2?'#d4a470':'#c99a68');ctx.fillRect(0,y-16,1280,88);
    ctx.setLineDash([12,19]);line(ctx,0,y+75,1280,y+75,kitchen?'#efd6ab44':'#f6d99e66',2);ctx.setLineDash([]);
    for(let i=0;i<20;i++){
      const x=(i*111+lane*53-distance*18)%1400;
      if(kitchen)line(ctx,x,y+27,x+45,y+27,'#7b5b4f22',2);
      else {ellipse(ctx,x,y+31,3,1,'#976e50');if(i%6===0)leaf(ctx,x,y+42,.6,i,C.orange);}
    }
  }
  if(!kitchen)for(let i=0;i<8;i++){
    const x=(i*207-distance*7)%1450;
    leaf(ctx,x,227+(i*67+time*25)%180,.7,time*.5+i,i%2?C.gold:C.red);
  }
  // Foreground frames the track, without obscuring collision silhouettes.
  ctx.fillStyle=night?'#3c534c':'#a57c50';ctx.fillRect(0,677,1280,14);
  for(let i=0;i<10;i++){const x=i*170-(distance*5)%170;if(i%3===0)pumpkin(ctx,x,689,.7);else leaf(ctx,x,684,1.4,i,C.red);}
}
