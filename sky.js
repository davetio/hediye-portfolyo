'use strict';
// The skyline drops away in world space. Higher clouds drift at different depths.
function nightSky(){
 const h=-Y,p=smooth(135,980,h),night=smooth(830,3400,h);
 group(W/2,0);c.globalAlpha=p;
 rect(-W/2,0,W,900,grad(0,900,'#6957b3','#de86b4','#ffbc8b'));
 c.globalAlpha=p*night;
 rect(-W/2,0,W,900,grad(0,900,'#132e63','#444894','#b276b1'));
 c.globalAlpha=p;
 for(let i=0;i<84;i++){
  let a=(rnd(i+51)-.5)*W,b=(rnd(i+119)*990+h*.108)%990-35;
  if(i%4)dot(a,b,1.1+1.2*rnd(i+1),'#fffbdbb8');
  else star(a,b,(5+3*sin(t*1.5+i))*(.58+.48*night))
 }
 const moonX=W*.345,moonY=169+sin(t*.31)*5+(1-night)*(small?132:40);
 group(moonX,moonY,small?.55:.93,-.35);
 dot(0,0,100,'#fff6ce12');dot(0,0,81,'#fff6ce13');
 shape('M13 -65A67 67 0 1 0 60 30A58 58 0 0 1 13 -65','#ffefa9');
 star(35,-22,15,'#fffbd3');end();
 for(let i=0;i<23;i++){
  const sz=.34+.8*rnd(i+16),x=(.13+.39*rnd(i+39))*W*(i%2?1:-1);
  const y=(i*291+h*(.18+sz*.36))%1210-150;
  c.globalAlpha=p*(.23+.17*sz);
  cloud(x+sin(i+t*.21)*36,y,sz,i%2?'#ffe8cf':'#f2edff')
 }
 c.globalAlpha=p;
 for(let j=0;j<5;j++){
  let x=(j%2?-1:1)*(.29+.19*rnd(672+j))*W;
  let y=(151*j+h*.52+j*271)%1320-145;
  group(x+sin(t*.34+j)*30,y,.36+rnd(j+31)*.42);
  shape('M-18 29C-18 19 -45 2 -45 -24A45 45 0 0 1 45 -24C45 3 18 19 18 29Z',j%2?'#fe8d91':'#80d6d4');
  shape('M0 -69Q-41 -40 -7 29H7Q41 -40 0 -69','#ffe2ad');
  line('M-15 29l4 22m26 -22l-4 22','#775576',4);rect(-13,46,26,19,'#c6805d',4);
  end()
 }
 let base=1110-297*smooth(2830,3560,h);
 for(let i=-10;i<=10;i++){
  let x=i*142+sin(t*.26)*16;
  oval(x,base+17*sin(i*5),110,66,'#dabce5');
  oval(x+60,base+54+21*cos(i*7),104,73,'#fff4ea')
 }
 end()
}
function badge(y,ending){
 // Ribbon and a small enamel medal or envelope.
 group(0,y);
 line('M-17 23L-30 65L-7 54L0 66L11 50L32 63L17 21',INK,6);
 shape('M-17 23L-30 65L-7 54L0 66L11 50L32 63L17 21Z','#ff6374');
 dot(0,0,49,'#ffc641',INK,5);dot(0,0,38,'#ffe67f','#e69235',4);
 if(ending){
  rect(-27,-18,54,38,'#fff9e3',5,INK,4);
  line('M-25 -14L0 4L25 -14',INK,4);flower(0,4,8,'#ed5657')
 }else{
  let q=new Path2D();
  for(let j=0;j<10;j++){let r=j%2?15:30;q.lineTo(r*sin(j*pi/5),-r*cos(j*pi/5))}
  q.closePath();paint(q,'#ff8a39','#c26234',3)
 }
 end()
}
function skyStop(i,h){
 const finish=i===3,dist=h-heights[i];
 if(abs(dist)>738)return;
 const s=small?min(.77,W/625):min(1.10,W/1280);
 // In portrait the panels cross underneath the basket, never over the character.
 const drift=Math.sign(dist)*max(0,abs(dist)-132);
 const x=endX+(small?-drift*W/245:min(W*.17,360));
 if(abs(x-endX)>W*.5+300*s)return;
 const center=small?646:463;
 const y=Y+center+(small?0:drift*1.45)+sin(t*1.15+i)*4;
 group(x,y,s);
 rect(-294,-161,588,346,INK,47);
 rect(-294,-173,588,346,chalk,47,INK,6);
 rect(-280,-159,560,318,null,35,'#f3ba6f',3);
 badge(-166,finish);
 for(let k of [-1,1]){
  star(k*230,-87,14,'#ed935a');star(k*250,-65,7,'#ed935a');
  flower(k*263,131,13,coral)
 }
 if(finish){
  txt('Hediye Urfan',0,-62,51,INK);
  txt('Birlikte çalışalım mı?',0,-8,28,'#a6444c',700);
  txt(book.profile.email,0,32,24,INK,700,undefined,475)
 }else{
  let ev=book.events[i];
  txt(ev[0],0,-74,23,'#a8414b',700,undefined,424);
  txt(ev[1],0,-23,40,INK,900,undefined,523);
  txt(ev[2],0,31,24,INK,700,undefined,522);
  txt(ev[3],0,65,24,INK,700,undefined,516)
 }
 end()
 if(finish){
  action('contact',x,y+103*s,'CV ve iletişim',s);
  action('start',x,y+239*s,'Başa dön',s*.94)
 }else{
  action('next'+i,x,y+129*s,i===2?'İletişime git':'Yüksel',s*.88)
 }
}
function departure(){
 if(X<endX-W/2-360)return;
 const dx=clamp((pos-endX+178)/170),h=max(0,-Y),fly=smooth(50,870,h);
 const sy=small?min(.52,W/650):min(1,W/1200);
 const scaleBall=mix(1,sy,fly),y=Y+mix(431,small?295:460,fly)+sin(t*1.8)*5;
 const x=endX+fly*((small?0:-min(.248*W,517))+sin(t*.49)*13);
 if(dx<1){
  group(endX,y);line('M-44 28L-67 238M44 28L67 238','#734631',6);
  shape('M-68 230H68L53 295H-53Z','#ee9848',INK,5);
  rect(-74,218,148,19,'#ffbd62',7,INK,4);
  for(let k=-2;k<3;k++)rect(k*23,239,4,52,'#bc6233');end()
  c.save();c.beginPath();c.rect(endX-188,y-368,376,414);c.clip();basket(endX,y,1);end()
 }else basket(x,y,scaleBall);
 if(h>380)heights.forEach((_,i)=>skyStop(i,h))
}
