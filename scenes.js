'use strict';
const ground=730,sea=807,deep=1040;
let about,posters,leftBank,rightBank,nerina,works,endX,limit,view;
let heights,route,cacheKey;
let logo,landscape,grassTile,backTree,reef,artStreet;
function layout(){
 scale=innerHeight/H;W=innerWidth/scale;small=W<920;view=clamp(W,720,2050);
 zoom=min(devicePixelRatio||1.2,2,2600/innerWidth);
 canvas.width=Math.round(innerWidth*zoom);canvas.height=Math.round(innerHeight*zoom);
 about=max(860,view*.76);posters=about+max(780,view*.60);
 leftBank=posters+max(640,view*.62);
 rightBank=leftBank+max(3100,view*2.3);
 nerina=(leftBank+rightBank)*.5;
 works=book.shops.map((_,i)=>rightBank+610+i*520);
 endX=works[works.length-1]+max(800,view*.63);
 heights=[1180,1970,2760,3600];limit=endX+heights.at(-1);
 route=[0,about,posters,leftBank,nerina,rightBank,...works,endX,...heights.map(h=>endX+h)];
 const quality=clamp(scale*zoom,1,small?1.4:1.8);
 const key=[Math.round(W/16),Math.round(quality*10),small,mode==='welcome'].join('/');
 if(cacheKey===key)return;
 cacheKey=key;
 landscape=layer(view*2.5+1100,700,panorama,min(quality,1.45));
 grassTile=layer(720,223,groundTexture,quality);
 backTree=layer(615,635,()=>tree(306,630,1,true),quality);
 if(mode==='welcome')return;
 logo=layer(700,416,()=>{group(0,21);logoArt();end()},quality);
 reef=layer(900,465,reefArt,quality);
 artStreet=works.map((_,i)=>layer(504,690,()=>shopsArt(i),min(1.5,quality)))
}
function panorama(){
 group(view+270,0);
 for(let i=-1;i<=4;i++){
   group(i*900-300,0);
   oval(0,583,530,147,'#9addd9');oval(211,568,333,88,'#77c9cf');
   houses(-495,581,.58,42,302+i,true);
   mosque(203,551,.8,'#62afc2');mosque(-12,558,.55,'#69bcc2');end()
 }
 const mid=small?.60:1;
 bridge(25,525,view/1320,'#5496ac');
 let ax=small?-W*.39:-view*.328;
 group(ax,577*(1-mid),mid);
 oval(-64,559,353,153,'#249399');
 for(let i=-6;i<=5;i++){let y=441+abs(i)*21;dot(i*42,y,54,'#2ba481');dot(i*42+15,y-25,30,'#42b679')}
 houses(-355,564,1.21,13,80);
 galata(0,515,.82);
 cypress(-80,487,.54);cypress(78,502,.45);cypress(105,513,.34);
 houses(-365,575,1.12,13,128);houses(-140,571,.74,13,74);
 for(let i=0;i<6;i++)bush(156+32*i,591,.58-i*.06,1,i);
 rect(-592,574,926,17,'#3b7982',5);rect(-505,573,821,6,'#f9cb80',3);
 end();
 kiz(small?W*.37:view*.314,583,small?.70:.92);
 for(let i=0;i<4;i++){const offset=view*.72+i*717;group(offset,0);
  rect(-147,521,491,57,'#44869b');
  for(let j=-1;j<9;j++){dot(j*49,537,55,'#329d87');if(j%3==2)cypress(j*49,522,.53)}
  houses(-138,581,.79,17,270+i);rect(-144,577,556,8,'#447582',2);end()}
 end()
}
function sky(){
 const eveningSky=grad(0,640,'#838dda','#ffb8ad','#ffe492');
 rect(-W*.5,-900,W,1800,grad(-170,590,'#22b8f3','#67d9ff','#d6f8ed'));
 if(evening>0){c.save();c.globalAlpha=evening;rect(-W*.5,-900,W,1800,eveningSky);end()}
 let phase=X*.075;
 group(view*.32-phase%view,250+evening*98-Y*.10,small?.73:1);
 dot(0,0,100,'#fff8c038');dot(0,0,82,'#fff4b560');dot(0,0,66,'#fff6a4');end();
 for(let i=-3;i<17;i++){
   let x=i*444+randRange(i+81,-78,88)-X*.119+sin(t*.19+i)*27;
   if(abs(x)>W*.5+355)continue;
   cloud(x,135+randRange(i*10,0,265)-Y*.10,randRange(i+50,.45,1.07),i%2?'#fffdf2':'#e3faff')
 }
 cloud(-view*.36-70+sin(t*.20)*28-X*.15,170-Y*.09,.84);
 cloud(view*.44-55+cos(t*.15)*30-X*.15,303-Y*.09,.97);
 if(Y>5){
  for(let i=-3;i<5;i++){cloud(i*562-X*.057+sin(t*.3+i)*30,210-(i%3)*216-Y*.12,.87)}
 }
}
function backdrop(){
 if(Y<-1100){nightSky();return}
 group(W/2,0);sky();
 group(0,-Y*.56);
 rect(-W/2,556,W,510,grad(556,840,'#61e0e4','#20bbd6','#118dcc'));
 c.save();c.beginPath();c.rect(-W/2,0,W,590);c.clip();landscape(-view-270-X*.24,0);end();
 for(let i=-24;i<85;i++){
  let x=i*39-X*.24+15*sin(i*5+t*.46),y=589+rnd(i+390)*159;
  if(abs(x)>W*.54+100)continue;
  rect(x,y,rnd(i*13)*91+11,3+rnd(i*90)*4,i%3?'#a7fcf9bb':'#fffde7',4)
 }
 for(let j=0;j<12;j++){
  let a=j*72+301-X*.24;
  star(a,587+41*rnd(j+500),4+2*sin(t*2+j*2))
 }
 ferry(-.16*view-X*.36+sin(.12*t)*42,633+2*sin(t*1.5),.65);
 ferry(view*.91-X*.34+cos(.13*t)*82,613+2*cos(t*1.5),.5);
 for(let i=-1;i<12;i++){let x=i*730+190-X*.32;if(abs(x)<W*.65+250){
  group(x,619+sin(t*1.3+i)*3,.58);shape('M-30 -5H30L18 4H-18Z','#d06348');shape('M-3 -76L-3 -10H-29Z M2 -62L2 -11H26Z',white);end()
 }}
 end()
 for(let j=-2;j<16;j++) {
  let a=view*.202-X*.19+j*627+sin(.18*t+j)*60,b=(j%2?250:136)-Y*.15;
  gull(a,b,.77,j);gull(a+52,b-39,.53,j+3);gull(a+95,b+5,.59,j+1)
 }
 end();if(Y<0)nightSky()
}
function groundTexture(){
 rect(0,0,720,224,grad(0,222,'#ffc964','#e59049','#bb6041'));
 for(let j=0;j<4;j++){
  let dy=31+j*56;
  for(let i=0;i<9;i++){
   let x=i*80+5+10*rnd(i+j*3),yy=dy+rnd(i+j*63)*17;
   rect(x,yy,31+27*rnd(i+j),17+j*3,j%2?'#ffbc643d':'#a9443030',14);
   rect(x+6,yy,18,4,'#fff19445',4);dot(x+4,yy+27,3,'#a7503444')
  }
 }
 rect(0,0,720,49,'#965836');
 for(let j=0;j<3;j++){
  let col=['#9b5b2c','#25824d','#67c739'][j];
  rect(0,0,720,45-j*8,col);
  for(let i=0;i<15;i++)oval(i*48+24,40-j*8,24,16+rnd(i)*14,col)
 }
 rect(0,0,720,20,'#9cde3e');rect(0,0,720,7,'#ccf860');
 for(let i=0;i<54;i++){
  let x=6+708*rnd(i+67),y=10+randRange(i+48,0,23);oval(x,y,6,3,i%3?'#429c39':'#c3ef53',null,0,i*.63)
 }
}
function plant(x,y,s,k){
 group(x,y,s,.07*sin(t*1.8+x));
 for(let i=-1;i<=1;i++){group(i*4,0,1,i*.79);
 shape('M0 4Q-15 -19 1 -38Q17 -17 0 4',i===0?'#6ed83c':'#4db638');line('M0 0V-21','#2a943b',2.2);end()}
 if(k%4!==0){
  line('M0 0Q-5 -20 2 -39','#278949',4);flower(2,-39,11,[white,'#ff6176','#ffbb2c',white][k%4],'#ff962b',k)
 }end()
}
function bank(a,b){
 if(X+W/2<a||X-W/2>b)return;
 let start=max(a,X-W*.5-800),stop=min(b,X+W*.5+800);
 for(let i=Math.floor(start/330);i<stop/330;i++){
  let x=i*330;
  if(x>a+150&&x<b-220&&abs(x)>view*.33){
    if(i%2===0)cypress(x,741,.72+rnd(i)*.59);
    if(i%3===2)tree(x+188,745,.51);
  }
 }
 if(a<0){
  let treeX=small?-W*.58-205:-.52*view;
  backTree(treeX-306,110);
  if(!small) {cypress(view*.473,741,1.18);cypress(view*.432,740,.82);tree(view*.583,736,.88)}
  fence(-view*.515,730,small?.61:.94);fence(view*.245,730,.98);
  if(X<view*.68){
   for(let i=0;i<15;i++)flower(-view*.49-X*.01+rnd(i)*250+18*cos(t*.9+i),90+((t*23+i*56)%615),3.6,'#ff9a99','#ffd8ad',i+t)
  }
 }
 for(let i=Math.floor(start/99);i<stop/99;i++){
  let x=i*99;
  if(x>a+35&&x<b-52&&abs(x)>view*.275)bush(x,746,.68+rnd(i)*.51,i%3?0:2,i)
 }
 if(a<0){sign(small?W*.74:view*.266,731,.87);cat(min(148,W*.265),732,.99)}
 c.save();c.beginPath();c.rect(a,730,b-a,3700);c.clip();rect(start,730,stop-start,3300,'#a85c40');
 for(let i=Math.floor(start/720);i<stop/720;i++)grassTile(720*i,730);
 end();
 for(let i=Math.floor(start/44);i<stop/44;i++){
  const x=i*44+randRange(i+71,-13,14);
  if(x>a+14&&x<b-14&&(abs(x)>view*.26||abs(x)<view*.16&&abs(x)>185)&&rnd(i+130)>.21)plant(x,735,.42+rnd(i+76)*.51,abs(i))
 }
 if(Y>1){
  const edge=a<0?b:a, flip=a<0?1:-1;
  group(edge,807,flip,0,1);
  rect(-2000,0,2000,1450,grad(0,1160,'#937051','#285568','#0c3558'));
  for(let j=0;j<16;j++){
   let yy=j*81;
   for(let k=0;k<12;k++){
    let xx=-(k*144)-(j%2)*66;
    rect(xx-137,yy,130,73,'#041a3d23',15);rect(xx-120,yy+5,68,6,'#fff1c51a',5);
   }
   oval(-11,yy+57,22+29*rnd(j),65,j<2?'#658176':'#196078');
   if(j%2) {group(32,yy+57,1);plant(0,5,.91,4);end()}
  }end()
 }
 for(let i=Math.floor(start/84);i<stop/84;i++){
  let x=i*84; if(x>a+115&&x<b-115&&(a<0?x<b-870:x>a+870)&&(abs(x)>view*.37||x>720)&&i%4!==2)bush(x,965,.64+rnd(i)*.68,2,i)
 }
}
function reefArt(){
 for(let i=0;i<18;i++){
  let x=i*53;
  group(x,441,randRange(i+2,.51,1.04));oval(0,0,79,103,'#065074');oval(0,-37,57,73,'#0c6984');
  if(i%3===2||i===0){
    let hue=i%2?'#ff687f':'#ff9258';
    line('M0 -22V-251M0 -158Q-51 -153 -51 -193V-225M0 -108Q42 -106 42 -149V-188M-50 -190Q-77 -189 -77 -209',hue,17);
    line('M-1 -224V-252M-53 -225v16M40 -170v-16','#ffb497',8)
  }else{
    for(let j=-1;j<=1;j++){
     group(0,0,1,j*.37);shape('M0 -28 Q-60 -97 -4 -171 Q-51 -229 13 -260 C8 -173 75 -98 0 -28Z',j===0?'#11a5a0':'#11948d');end()
    }
  }end()
 }
 for(let i=0;i<18;i++){let x=i*54;dot(x,451,69,'#134063');dot(x,438,49,'#0d5b73')}
}
function fish(x,y,s,dir,k){
 group(x,y,dir*s,.06*sin(t*3+k),s);
 let co=['#ff8b30','#fad13d','#ff6575','#4bdcd8'][k%4];
 group(-31,0,1+.19*sin(t*6+k),0,1);
 shape('M7 0 Q-31 -36 -22 0Q-34 32 7 0Z',co);end();
 shape('M-15 -11Q-6 -35 11 -19L17 -10M-8 7Q-12 32 13 14Z',co);
 oval(0,0,33,21,co);line('M-10 -19 Q-20 -2 -12 19M4 -18Q-1 0 3 18',chalk,6);
 dot(20,-4,6,white);dot(22,-4,3.6,INK);line('M22 6q3 4 7 0',INK,1.8);end()
}
function ocean(){
 let lo=max(leftBank,X-W/2-100),hi=min(rightBank,X+W/2+100);if(hi<lo)return;
 c.save();c.beginPath();c.rect(lo,sea-9,hi-lo,2300);c.clip();
 rect(lo,sea,hi-lo,1900,grad(sea,1980,'#2be1e6','#0cacd5','#087bb1','#063765'));
 for(let i=Math.floor(lo/220);i<hi/220+2;i++){
  let a=i*220+sin(t*.4+i)*36;
  group(a,sea);shape('M0 0H104L-230 980H-446Z',grad(0,990,'#c3ffff36','#b5ffff00'));
  shape('M147 0H177L-80 823H-137Z',grad(0,900,'#cefffc30','#b5ffff00'));end()
 }
 for(let i=Math.floor((lo-X*.64)/147);i<(hi-X*.64)/147+1;i++){
  let a=i*147+X*.64,y=1913+randRange(i,-87,68);oval(a,y,145,241,'#085988');
  line('M'+a+' '+y+'v-282m0 143q-59 -10 -59 -75v-44m59 -2q63 -8 63 -89','#086993',23)
 }
 for(let i=0;i<36;i++){
  let x=leftBank+((i*473+t*31)%(rightBank-leftBank)),y=975+randRange(i+52,0,675)+sin(t+4*i)*12;
  if(abs(x-X)<W*.5+90&&abs(x-nerina)>360)fish(x,y,.61+rnd(i)*.43,1,i)
 }
 for(let j=0;j<3;j++)fish(nerina+view*.32+j*74+cos(.74*t)*41,1517-56*j+sin(t+3*j)*15,1.24-.19*j,-1,j);
 for(let i=0;i<128;i++){
  let x=leftBank+rnd(i*7+33)*(rightBank-leftBank)+sin(t+i*7)*14,y=1933-((i*181+t*(20+31*rnd(i)))%1125),r=rnd(i+4)*11+2;
  if(abs(x-X)>W*.5+25)continue;
  dot(x,y,r,'#8affff22','#bcffff66',1.6);dot(x-r*.32,y-r*.42,r*.21,'#e8ffffbb')
 }
 for(let j=Math.floor(lo/900);j<hi/900;j++){
   reef(j*900,1529)
 }
 for(let i=Math.floor(lo/68);i<=hi/68;i++){
  let x=i*68;
  group(x,1970,.76+rnd(i)*.50,.11*sin(t*1.8+i));
  shape('M0 0 C-60 -66 40 -93 -12 -175 Q50 -135 0 0',i%3?'#17b69c':'#61d385');end()
 }
 for(let i=Math.floor(lo/89);i<hi/89;i++){
  let x=i*89,k=abs(i);
  oval(x,1944,85,43+18*rnd(i),i%2?'#114569':'#113b5e');
  oval(x+16,1948,56,35,'#195275');
  if(i%3===0){group(x,1898+11*rnd(i),1,i);let p=new Path2D();
    for(let j=0;j<10;j++){let r=j%2?9:23;p.lineTo(r*cos(tau*j/10),r*sin(tau*j/10))}
    paint(p,'#fc8762','#ffb168',4);dot(1,-2,3,'#ffd579');end()}
 }
 for(let i=Math.floor(lo/48);i<hi/48;i++){
  const x=i*48;group(x,sea);shape('M0 0Q12 -11 24 0T48 0V25H0Z','#44ebef');line('M0 0Q12 -11 24 0T48 0','#c6ffef',5);end()
 }
 if(abs(nerina-X)<W/2+500){
  // Keep the font and its button above the character during an upward stroke.
  const lift=swimLift*nearType();
  const ss=min(1,W/850)*(1-.12*lift),centerY=1291-90*lift;
  group(nerina,centerY,ss);
  for(let j=0;j<13;j++){
   let ang=j*.94;star(380*cos(ang),172*sin(ang),8+5*sin(t*2+j))
  }
  if(nerinaLoaded){
   txt('NERINA',0,19,155,'#075076',400,'Nerina',730);
   txt('NERINA',0,8,155,'#fff6ce',400,'Nerina',730);
  }
  txt('Denizden ilham alan yazı karakterim',0,111,27,'#b9fafa',700);
  end();
  let by=centerY+12+ss*127;action('font',nerina,by+42,'Yazı tipini dene',min(1,W/510));
 }
 for(let j=0;j<2;j++){
  let u=nerina+(j?1:-1)*max(745,view*.57);
  if(abs(u-X)>W*.5+400)continue;
  group(u,1378,min(1,W/670));
  const pairs=j?['Aa','Şş','Öö']:['Çç','Ğğ','Üü'];
  pairs.forEach((pair,i)=>{
   const b=(i-1)*162,d=43*sin(t*.81+i*2);
   dot(b,d,77,'#8affff21','#bdfbff77',3);
   if(nerinaLoaded)txt(pair,b,d,58,white,400,'Nerina')
  });
  end()
 }
 end()
}
function shopsArt(i){
 const colors=['#ed5c5c','#109c8c','#f99b39','#9273c6','#357bc3','#e65b8d','#33849d','#ee7143'];
 const [key,name]=book.shops[i];
  group(252,0);
  let co=colors[i],top=132+(i%2)*26;
  rect(-224,top-45,448,720,'#ed9864',12,INK,5);
  rect(-208,top-37,416,720,i%2?'#fff2bd':'#ffc785',6);
  for(let j=-1;j<=1;j++){
   group(133*j,top-4);rect(-44,-30,88,123,'#ec995a',35);rect(-35,-25,70,110,'#1d607d',28,INK,4);
   line('M0 -20V83M-34 18H35','#ffefd6',6);
   rect(-49,82,98,10,white,3,INK,3);for(let k=-2;k<=2;k++){oval(k*13,76,12,8,'#239a70');flower(k*13,71+k%2*3,6,k%2?white:'#ff775f')};end()
  }
  rect(-236,top-56,472,28,co,7,INK,5);for(let k=-4;k<=4;k++)rect(k*51-8,top-28,16,12,co,3,INK,2);rect(-226,top-39,452,8,'#19334333');
  rect(-174,261,348,80,co,23,INK,5);txt(name,0,304,39,INK,900,undefined,305);txt(name,0,300,39,white,900,undefined,305);
  rect(-181,371,362,308,'#266486',4,INK,5);
  for(let k=0;k<10;k++){
   let color=k%2?chalk:co;
   rect(-230+k*46,332,46,70,color,[0,0,20,20],INK,3);
   rect(-228+k*46,365,42,25,'#1b32431a',[0,0,20,20])
  }
  rect(-193,645,386,33,'#fff5d3',6,INK,5);
  const count=displayCount(i);
  for(let j=0;j<count;j++){
   const pic=pics[key+j],ww=336/count,x=-168+j*ww;
   rect(x+3,415,ww-6,214,'#fff4dc',4);
   imageFit(pic,x+6,418,ww-12,208,false)
  }
  end()
}
function displayCount(i){
 return min(book.albums[book.shops[i][0]].length,[2,2,1,3,2,1,1,2][i]||1)
}
function market(){
 if(X<rightBank-W/2||Y<-840)return;
 for(let i=0;i<works.length;i++){
  const x=works[i];if(abs(X-x)>W/2+312)continue;
  artStreet[i](x-252,40);
  hotspot(book.shops[i][0],x-201,300,402,410);
  plus(x+145,631+sin(t*2+i)*4);
  if(i<works.length-1){group(x+259,730);rect(-6,-334,12,334,INK,4);dot(0,-335,30,'#fff1bd',INK,5);rect(-28,-370,56,12,INK,5);dot(0,-380,8,INK);end()}
 }
}
function plus(x,y){dot(x,y,27,'#ffcf4d',INK,4);group(x,y);line('M-10 0H10M0 -10V10',INK,5);end()}
function action(id,x,y,caption,s=1){
 group(x,y,s);
 rect(-136,-27,272,61,INK,33);
 rect(-136,-33,272,61,'#ffcf50',32,INK,4);
 txt(caption,-11,0,24,INK,900,undefined,201);line('M102 -7L110 0L102 7',INK,4);end();
 hotspot(id,x-136*s,y-35*s,272*s,70*s)
}
function opening(){
 if(X<W/2+520){
  let s=min(1.1,W/820);
  let top=small?min(206,126+(1-s)*136):96;
  group(0,top,s);
  logo(-350,-21);
  for(let j=0;j<4;j++)star([-288,284,251,-241][j],[125,83,195,224][j],(j%2?13:17)+3*sin(t*2+j));
  end()
 }
 for(let center of [about*.53,posters-393]){
   if(abs(center-X)>W*.5+73)continue;
   group(center,733,.91);
   rect(-39,-48,78,50,'#cb6b35',8,INK,4);
   line('M-15 -50V-60H15V-50',INK,6);
   rect(-39,-50,78,18,'#ffb24e',5,INK,4);rect(-8,-37,16,15,'#ffda65',3,INK,3);
   line('M-25 -27v18M25 -27v18','#ffa053',4);end()
 }
 if(abs(X-about)<W/2+390){
  let s=min(1,W/687);
  group(about,small?390:348,s);
  shape('M-251 -165 H248 Q305 -165 305 -108V64Q305 119 253 119H23L-29 163L-25 119H-246Q-305 119 -305 64V-106Q-305 -165 -251 -165Z',chalk,INK,6);
  flower(-254,-132,40,'#ff6065','#ffca3c',.35);
  txt(book.profile.title,10,-99,42,INK,900,undefined,473);
  txt(book.profile.school,0,-32,26,INK,700,undefined,554);
  txt(book.profile.status,0,5,25,INK,700,undefined,554);
  txt(book.profile.tag,0,59,23,'#c24b44',700,undefined,546);
  end()
 }
 if(abs(X-posters)<W/2+590){
  let s=min(1,W/733);
  group(posters,335,s);
  line('M-410 -150Q0 -77 410 -150',INK,5);
  for(let i=-1;i<=1;i++){
   let x=i*217;group(x,-122-i*i*7,1,.044*sin(t*1.5+i*2)+i*.063);
   rect(-103,0,206,283,INK,10);rect(-103,-5,206,282,chalk,9,INK,4);
   imageFit(pics['posters'+(i+1)],-96,4,192,262);
   rect(-9,-23,18,45,'#ffb848',4,INK,3);end()
  }end()
  hotspot('posters',posters-337*s,335-152*s,674*s,312*s);plus(posters+301*s,335+124*s)
 }
}
function basket(x,y,s){
 group(x,y,s);
 let skin=['#ba3358','#f6545a','#ffcc53','#fff7d5','#ed5059'];
 const curve='M0 -363C-97 -363 -175 -285 -175 -183C-175 -85 -90 -41 -54 25H54C90 -41 175 -85 175 -183C175 -285 97 -363 0 -363Z';
 shape(curve,skin[0],INK,6);c.save();c.clip(path(curve));
 for(let i=1;i<5;i++){
  let r=176-35*(i-1);
  shape('M0 -363 C'+(-r*1.23)+' -361 '+(-r*1.40)+' -169 '+(-r*.32)+' 22H'+(r*.32)+' C'+(r*1.40)+' -169 '+(r*1.23)+' -361 0 -363',skin[i])
 }
 line('M-197 -158Q0 -66 197 -158','#fff7d2',18);line('M-197 -144Q0 -52 197 -144',INK,4);
 flower(0,-174,48,'#ffda61','#f45b58',t*.16);
 end();shape(curve,null,INK,6);
 rect(-63,15,126,23,'#c45d3a',6,INK,4);
 line('M-52 37L-45 102M52 37L47 102','#704122',5);
 imageFit(pics.balloon,-76,91,152,210);end()
}
