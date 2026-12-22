'use strict';
// World units are screen-height relative. All the landscape is vector artwork.
const canvas=document.querySelector('#world'), ctx=canvas.getContext('2d',{alpha:false});
let c=ctx,W,H=900,scale,zoom=1,t=0,X=0,Y=0,evening=0,small=false;
const pi=Math.PI, tau=pi*2, sin=Math.sin,cos=Math.cos, abs=Math.abs,min=Math.min,max=Math.max;
const clamp=(v,l=0,h=1)=>min(h,max(l,v)),mix=(a,b,p)=>a+(b-a)*p;
function smooth(a,b,n){let f=clamp((n-a)/(b-a));return f*f*(3-2*f)}
const rnd=k=>{let v=sin(k*389.15+45)*9383.65;return v-Math.floor(v)};
const INK='#15344d',chalk='#fff9df',coral='#fa5755';
const pathCache=new Map();
function path(d){if(typeof d!=='string')return d;let p=pathCache.get(d);if(!p){p=new Path2D(d);if(pathCache.size<650)pathCache.set(d,p)}return p}
function paint(p,f,s,w){if(f){c.fillStyle=f;c.fill(p)}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke(p)}}
function shape(d,f,s,w=2){paint(path(d),f,s,w)}
function line(d,s,w=2){shape(d,null,s,w)}
function rect(x,y,w,h,f,r=0,s=null,b=2){if(!r&&!s){c.fillStyle=f;c.fillRect(x,y,w,h);return}let p=new Path2D();p.roundRect(x,y,w,h,r);paint(p,f,s,b)}
function oval(x,y,a,b,f,s,w=2,rot=0){let p=new Path2D();p.ellipse(x,y,a,b,rot,0,tau);paint(p,f,s,w)}
function dot(x,y,r,f,s,w){oval(x,y,r,r,f,s,w)}
function group(x,y,s=1,angle=0,sy=s){c.save();c.translate(x,y);c.rotate(angle);c.scale(s,sy)}
function end(){c.restore()}
function grad(y1,y2,...colors){const g=c.createLinearGradient(0,y1,0,y2);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
function txt(text,x,y,size,color=INK,weight=900,font='"Trebuchet MS",Arial,sans-serif',maxW=2900){
 c.font=weight+' '+size+'px '+font;c.textAlign='center';c.textBaseline='middle';c.fillStyle=color;c.fillText(text,x,y,maxW)
}
function star(x,y,r,color='#fffde4'){group(x,y,r/10);shape('M0 -12 Q1 -1 9 0 Q1 1 0 12 Q-1 1 -9 0 Q-1 -1 0 -12',color);end()}
function flower(x,y,r,color,mid='#ffd243',a=0){
 group(x,y,r/10,a);for(let j=0;j<5;j++){c.rotate(tau/5);oval(0,-6,4.4,5.4,color)}dot(0,0,4.1,mid);end()
}
function layer(w,h,fn,quality=1){
 const texture=document.createElement('canvas');texture.width=Math.ceil(w*quality);texture.height=Math.ceil(h*quality);
 const prev=c;c=texture.getContext('2d');c.scale(quality,quality);c.lineCap='round';c.lineJoin='round';fn();c=prev;
 return (x,y)=>c.drawImage(texture,x,y,w,h)
}
function imageFit(pic,x,y,w,h,cover=false){if(!pic?.naturalWidth)return;let k=(cover?max:min)(w/pic.naturalWidth,h/pic.naturalHeight);
 let a=k*pic.naturalWidth,b=k*pic.naturalHeight;c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.drawImage(pic,x+(w-a)/2,y+(h-b)/2,a,b);end()}
// Individually lettered title, painted in passes for one joined outline.
const glyph={
 H:'M0 0V70 M47 0V70 M0 34H47',
 E:'M42 0H0V70H43 M1 34H34',
 D:'M0 0V70 C65 73 66 -4 0 0Z',
 I:'M0 0V70',
 Y:'M-3 0L23 36 48 0 M23 36V70',
 U:'M0 0V43 C0 80 50 80 50 43 V0',
 R:'M0 70V0 H20 C58 0 59 39 19 39 H4 M22 39L49 70',
 F:'M0 70V0H43 M1 36H32',
 A:'M-2 70L23 0H29L55 70 M8 49H44',
 N:'M0 70V0L50 70V0'
};
function logoArt(){
 group(351,54,1.04);
 const l1=[['H',-224,21,-.128],['E',-140,7,-.086],['D',-61,0,-.04],['I',22,-1,.02],['Y',76,2,.067],['E',165,12,.12]];
 const l2=[['U',-199,121,-.078],['R',-110,112,-.044],['F',-23,106,.018],['A',48,108,.048],['N',139,113,.079]];
 for(let a of [l1,l2]){
  for(let [offset,width,col] of [[11,46,INK],[4,45,INK],[2,41,INK],[6,32,a===l1?'#f09b63':'#dc6536'],[0,31,a===l1?'#fff9df':'#ffcb3b'],[-3,24,a===l1?'#fffbea':'#ffd54f']]){
   for(let [k,x,y,r] of a){group(x,y+offset,1,r);line(glyph[k],col,width);end()}
  }
 }
 group(23,-37,1.04,.16);for(let j=0;j<5;j++){c.rotate(tau/5);dot(0,-13,14,INK)}flower(0,0,19,'#ff6c73','#ffdf5a');end();end();
 group(350,320);
 for(let s of [-1,1]){
  group(0,0,s,0,1);shape('M198 -9L283 -4L261 21L277 53L191 42L180 15Z','#ed4b50',INK,6);
  shape('M188 15L223 29L191 42Z','#b83f52',INK,5);end()
 }
 shape('M-222 -30Q0 -52 222 -30V30Q0 9 -222 30Z','#fc6357',INK,6);
 line('M-213 -22Q0 -42 213 -22','#ff9b78',3);
 const label='Görsel İletişim Tasarımı';c.font='900 30px "Trebuchet MS",Arial,sans-serif';
 let widths=[...label].map(ch=>c.measureText(ch).width+.7),x=-widths.reduce((a,b)=>a+b,0)/2;
 [...label].forEach((ch,i)=>{let m=x+widths[i]/2;group(m,-8+m*m*.00021,1,m*.00042);txt(ch,0,0,30,'#fff9de');end();x+=widths[i]})
 end()
}
function cloud(x,y,s,col='#fffff3'){
 group(x,y,s);shape('M-122 10Q-126 -8 -97 -10Q-94 -42 -52 -33C-31 -104 58 -88 62 -34Q107 -41 111 -10Q150 -7 140 10Z',col);
 rect(-165,5,330,10,col,5);rect(-191,5,16,10,col,5);rect(54,23,78,6,col,4);end()
}
function gull(x,y,s,p){
 group(x,y,s);let h=-10-8*sin(t*3+p);
 line('M-22 '+h+'Q-5 -8 0 0Q6 -9 22 '+(h-3),'#275576',4);
 line('M-22 '+(h-2)+'Q-5 -10 0 -2Q6 -11 22 '+(h-5),'#fffbea',2.8);end()
}
function flag(x,y,s=1){
 group(x,y,s);line('M0 3V-50','#344962',2.5);dot(0,-50,3,'#ffcb40');
 shape('M0 -48Q15 -55 41 -46L42 -22Q22 -30 0 -23Z','#ee4a47');dot(14,-37,7,white);dot(16,-37,5.5,'#ee4a47');star(24,-37,3,white);end()
}
const white='#fffdf4';
function houses(x,y,s,n,seed=0,distant=false){
 group(x,y,s);
 for(let i=0;i<n;i++){
  let k=i+seed,b=27+35*rnd(k*3),h=32+60*rnd(k+4),co=distant?'#85c6cf':['#ffc276','#ff8d64','#f7c690','#fff1c2','#ffab78','#f8dfb5'][Math.floor(rnd(k)*6)];
  group(40*i,-h);rect(0,0,b,h+3,co);rect(b*.7,0,b*.3,h+3,'#594a7c28');
  rect(0,1,b,5,'#b25e5a52');
  if(!distant){
   rect(7,-14,6,12,'#d0674f');
   for(let j=10;j<h-5;j+=17)for(let l=6;l<b-6;l+=12){
    rect(l,j,6,10,'#357389',1);rect(l,j,6,3,'#275775');rect(l-1,j+10,8,2,'#ffefc6')
   }
  }
  shape('M-4 0L7 -11H'+(b-8)+'L'+(b+4)+' 0Z',distant?'#72b4c7':'#d6624d');end()
 }end()
}
function mosque(x,y,s,co){
 group(x,y,s);rect(-74,-36,148,39,co);
 for(let a of [-50,0,50]){dot(a,-37,28,co);line('M'+a+' -66v-11',co,3)}
 rect(-45,-69,90,46,co);dot(0,-65,43,co);line('M0 -100V-125',co,3);dot(0,-121,4,co);
 for(let a of [-99,-81,83,101]){
  group(a,0,abs(a)>90?.83:1);rect(-4,-128,8,135,co);shape('M-5 -125L0 -172L5 -125Z',co);
  for(let y of [-113,-96,-79])rect(-7,y,14,5,co,1);end()
 }end()
}
function bridge(x,y,s,col){
 group(x,y,s);
 line('M-492 -4 Q-342 -17 -256 -135 Q0 96 256 -135 Q364 -13 491 -4',col,4);
 for(let i=-239;i<=243;i+=13){let h=-19.5-i*i*.00176;rect(i,h,1.9,-h,col)}
 for(let a of [-256,256]){rect(a-7,-152,14,207,col);rect(a-3,-149,3,186,'#fffad951');rect(a-11,-126,22,5,col)}
 rect(-491,-3,982,9,col);end()
}
function galata(x,y,s){
 group(x,y,s);
 rect(-53,-226,106,233,'#ffd58d');rect(13,-226,40,233,'#ee9c66');rect(35,-226,18,233,'#ce7755');rect(-50,-221,9,221,'#ffedb8');
 for(let i=0;i<49;i++){let a=rnd(i+21)*94-49,b=12*rnd(i+230);rect(a,-10-195*rnd(i+92),min(b,52-a),5,i%2?'#9e524838':'#fff2a959',1)}
 for(let i=0;i<3;i++)for(let a of [-41,-17,11,34]){
  group(a,-181+i*53);rect(-5,-5,12,25,'#b15f4b',6);rect(-4,-2,10,24,'#2e546a',5);rect(-7,19,16,4,'#ffe5a4',2);end()
 }
 shape('M-64 -224H64L51 -193H-51Z','#bc6050');
 for(let i=-54;i<=54;i+=12)rect(i-3,-226,7,25,'#faac67',3);
 rect(-68,-229,136,10,'#254861',3);rect(-70,-231,140,5,'#ffcf8d',3);
 rect(-56,-283,112,51,'#ffce85');rect(17,-283,39,49,'#ed965d');
 for(let i=-47;i<=48;i+=16){rect(i-6,-270,12,33,'#294660',6);rect(i-4,-266,3,21,'#5991a0')}
 for(let i=-64;i<=64;i+=8)rect(i,-242,2,13,'#19394e');
 rect(-67,-244,134,4,'#32435a',2);
 shape('M-74 -278Q-39 -300 0 -399Q40 -299 74 -278Z','#204568');
 shape('M-66 -280Q-25 -318 0 -399L-26 -279Z','#3c899b');shape('M-17 -279L0 -395L15 -279Z','#39748e');
 shape('M21 -278L1 -394Q27 -302 65 -279Z','#273858');
 rect(-70,-282,140,8,'#172f4d',3);rect(-60,-274,120,5,'#ce7151');
 line('M0 -386V-420','#303b55',3);dot(0,-401,6,'#ffa237');dot(0,-410,4,'#ffcc47');end()
}
function kiz(x,y,s){
 group(x,y,s);rect(-110,-8,222,16,'#48677b',6);rect(-94,-18,188,10,'#d0754c');
 rect(-86,-56,158,39,'#fff1c8');rect(30,-56,43,39,'#ffbc84');
 shape('M-94 -55L-70 -78L50 -78L83 -55Z','#e75a47');rect(-92,-57,175,6,'#a85248');
 for(let j=-75;j<72;j+=17)rect(j,-46,8,16,'#2b5977',4);
 group(9,-16);
 rect(-32,-113,64,110,'#ffdfa0');rect(8,-113,24,110,'#f4a465');
 for(let j=-20;j<=22;j+=19)rect(j,-89,7,19,'#294664',4);
 rect(-39,-125,78,14,INK,3);rect(-40,-124,80,5,'#ffac5c');
 rect(-26,-153,52,30,'#fffbd9');for(let j=-20;j<=22;j+=14)rect(j,-151,8,23,'#547286');
 shape('M-35 -153C-34 -175 -4 -177 0 -200C3 -178 34 -177 35 -153Z','#294865');
 rect(-37,-156,74,6,'#16374e',2);flag(0,-191,1.12);end();end()
}
function ferry(x,y,s){
 group(x,y,s);
 for(let i=0;i<3;i++){let f=(i/3+t*.13)%1;dot(-25-55*f,-85-36*f,6+8*f,'rgba(255,255,248,'+(1-f)*.7+')')}
 line('M41 -26V-99M-58 -30V-78',INK,2);
 rect(-29,-82,19,41,'#fec352');rect(-30,-87,21,8,INK);rect(-29,-74,19,6,'#fc7250');
 rect(10,-64,32,31,'#fff5dd');rect(7,-66,38,4,'#be5546');rect(16,-59,21,8,INK);
 for(let j=0;j<2;j++){
  const w=80-j*15;rect(-w,-30-j*18,w*2,18,white);
  for(let i=-w+6;i<w-5;i+=12)rect(i,-26-j*18,8,10,'#2b5f74',2);
  rect(-w-6,-32-j*18,w*2+12,5,'#d76848',2)
 }
 shape('M-100 -20Q0 -11 110 -24L88 0H-85Z','#264f66');rect(-87,-5,178,6,'#ff7751',3);rect(-156,0,267,5,'#defff5',3);
 end()
}
function bush(x,y,s,hue=0,k=0){
 const shades=[['#13806e','#19a672','#49c457','#82db4c'],['#247582','#239a7e','#43c06a','#77d35c'],['#075c5e','#107868','#23a35f','#65ba45'],['#a53f68','#e64871','#ff7390','#ffaca8']][hue];
 group(x,y,s);
 for(let i=0;i<7;i++){
  let a=i*19-54,b=-19-32*sin(i*pi/6)-rnd(i+k)*18,r=24+rnd(9*i+k)*13;
  dot(a,b,r,shades[0]);rect(a-r,b,2*r,-b+12,shades[0])
 }
 for(let i=0;i<10;i++){
  let a=i*12-56,b=-33-39*sin(i*pi/9)-rnd(i+k)*8,r=17+rnd(9*i+k)*10;
  dot(a,b,r,shades[1]);dot(a-6,b-9,r*.72,shades[2]);
  if(i%2===0)oval(a-10,b-17,7,4,shades[3],null,0,-.45);
  oval(a+5,b+18,8,4,shades[2],null,0,.6)
 }
 end()
}
function tree(x,y,s,pink=false){
 group(x,y,s);shape('M-45 6Q-9 -88 -23 -199L-89 -314L-14 -234L-18 -389L20 -272L105 -365L25 -234Q16 -165 81 -203Q4 -145 36 6Z','#834344');
 shape('M-20 0Q5 -87 -9 -167L-4 -227L-64 -289L0 -240L8 -305Q11 -200 19 -194L54 -202Q0 -161 11 -3Z','#c37241');
 let a=pink?['#b74268','#e55074','#ff7992','#ffadb1']:['#11645b','#149668','#4abe55','#98e056'];
 for(let k=0;k<3;k++)for(let i=0;i<19;i++){
  let u=i*2.4,R=Math.sqrt(i/19);
  let xx=174*cos(u)*R-k*14,yy=-349+130*sin(u)*R-k*49;
  dot(xx,yy,48+rnd(i+k)*53,a[k]);if(k===2){dot(xx-24,yy-41,17,a[3]);dot(xx+2,yy-57,9,a[3])}
 }
 for(let j=0;j<44;j++){
  let xx=randRange(j,-183,197),yy=randRange(j+58,-542,-338);
  if(j%3===0&&pink)flower(xx,yy,10+rnd(j)*6,'#ffd0bb','#ff7177',j);else oval(xx,yy,10,5,a[3],null,0,j)
 }end()
}
function randRange(k,a,b){return mix(a,b,rnd(k))}
function cypress(x,y,s){
 group(x,y,s);rect(-6,-100,12,102,'#743e35');shape('M0 -22C-78 -22 -12 -264 0 -271C19 -260 67 -22 0 -22Z','#117672');
 shape('M-30 -57Q-54 -113 0 -267Q14 -177 -30 -57','#39b169');end()
}
function fence(x,y,s){
 group(x,y,s);
 for(let h of [-80,-42]){
  rect(0,h,425,16,'#a34e35',3);rect(0,h,425,11,'#e68a43',3);rect(0,h,425,4,'#ffcd72',2)
 }
 for(let i=0;i<5;i++){
  group(i*105,0,1,(i%3-1)*.033);rect(-12,-116,26,123,'#904037',6);rect(-11,-116,19,119,'#cf7439',5);rect(-11,-115,24,9,'#ffcb65',5);
  dot(0,-74,3.5,'#7c3934');dot(0,-37,3.5,'#7c3934');end()
 }
 end()
}
function cat(x,y,s){
 group(x,y,s);
 oval(0,0,42,6,'#133e4666');
 group(14,-9,1,sin(t*2.5)*.16);shape('M-4 -6Q21 5 28 -21Q29 -42 40 -38Q51 -35 44 -17Q34 9 0 0Z','#ff9635','#793d32',3);line('M33 -27L43 -23M28 -17L39 -13','#dd5c2e',4);end();
 oval(0,-23,20,26,'#fa9135','#783c30',3);oval(-8,-19,12,19,'#fff1c5');
 for(let a of [-13,7])oval(a,-4,8,5,'#fff0c8','#783c30',2);
 group(-5,-53,1,.04*sin(t*2));
 shape('M-25 -9L-28 -34Q-27 -39 -9 -25Q1 -27 10 -23L27 -35L26 -8C38 23 -31 33 -25 -9Z','#ff9c37','#773936',3);
 shape('M-23 -27L-15 -20L-22 -16ZM22 -27L14 -20L21 -16Z','#ff6559');
 line('M0 -22V-15M-9 -21L-7 -16M10 -20L8 -16','#dd6428',3.5);
 oval(-2,5,16,11,'#fff4d2');
 if(t%4>.2){dot(-15,-4,3.5,INK);dot(9,-4,3.5,INK)}else line('M-19 -4h6M6 -4h6',INK,2.5);
 line('M-10 5q3 5 7 -1q4 5 7 0',INK,1.7);dot(-3,2,2.8,'#8c413d');
 line('M-19 3l-13 -2M-19 7l-12 2M18 4l14 -2M18 8l13 2','#714033',1.7);end();end()
}
function sign(x,y,s=1){
 group(x,y,s,-.03);
 rect(-10,-145,22,150,'#874138',5,INK,4);rect(-7,-142,9,134,'#e5934d',4);
 shape('M-63 -131H38V-148L91 -104L40 -58V-73H-63Z','#ad5436',INK,5);
 shape('M-62 -132H36V-144L84 -106L40 -70V-82H-62Z','#ed9143');
 line('M-56 -127H37L40 -136L77 -106','#ffc461',4);
 line('M-30 -106H46M27 -123L47 -106L27 -90','#fff4ca',10);
 dot(-47,-106,4,'#954938');end()
}
