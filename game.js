'use strict';
const $=s=>document.querySelector(s), panel=$('#panel'),inside=$('#inside');
const pics={},spriteNames='idle stand stride leap bend jump land swim0 swim1 balloon walk0 walk1 walk2 walk3 run0 run1 run2 run3'.split(' ');
const book=window.PORTFOLYO;
const loading=[];
function loadPic(key,url){
 let p=pics[key]=new Image();
 p.src=url;
 loading.push(p.decode().catch(()=>console.warn('Görsel yüklenemedi',url.slice(0,110))))
}
spriteNames.forEach(k=>loadPic(k,'sprites/'+k+'.png'));
function cover(key,item,index){
 loadPic(key+index,item[2])
}
book.albums.posters.slice(0,3).forEach((item,i)=>cover('posters',item,i));
book.shops.forEach(([id],n)=>book.albums[id].slice(0,displayCount(n)).forEach((item,i)=>cover(id,item,i)));
const alphabet='ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZabcçdefgğhıijklmnoöprsştuüvyz';
let nerinaLoaded=false,outlineLoaded=false;
async function loadFace(family){
 const font='400 58px "'+family+'"';
 try{
  const faces=await document.fonts.load(font,alphabet);
  await document.fonts.ready;
  if(faces.length&&faces.every(face=>face.status==='loaded')&&document.fonts.check(font,alphabet))return true;
 }catch(error){console.error('Nerina yüklenemedi',family,error)}
 return false
}
loading.push(loadFace('Nerina').then(ok=>nerinaLoaded=ok),loadFace('Deniz').then(ok=>outlineLoaded=ok));
let pos=0,dir=1,last=0,speed=0,lastMove=0,steps=0,prevDepth=0,burst=0,jumpTime=-5;
let ready=false,stage=0,scrollUnit=1,holdKey=0,travel=null;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const names=['İstanbul','Nerina','Tasarım Sokağı','Gökyüzü','İletişim'];
const labels={posters:'Sergilenen afişleri incele',font:'Nerina yazı tipini dene',start:'Başa dön',next0:'İkinci sergiye yüksel',next1:'Gönüllülük çalışmalarına yüksel',next2:'İletişime git',contact:'CV ve iletişim'};
book.shops.forEach(([id,name])=>labels[id]=name+' çalışmalarını incele');
let tempo=1;
try{tempo=Number(localStorage.getItem('hediye-tempo'))||1}catch{}
const hotspots={},pts=new Set();
let nearest=null,dirty=false;
function hotspot(id,x,y,w,h){
 let left=(W*.5+x-X)*scale,top=(y-Y)*scale;
 if(left>innerWidth||left+w*scale<0||top>innerHeight||top+h*scale<0)return;
 let el=hotspots[id];
 if(!el){
  el=hotspots[id]=document.createElement('button');el.className='spot';
  el.setAttribute('aria-label',labels[id]);el.onclick=()=>show(id);$('#spots').append(el)
 }
 pts.add(id);el.hidden=false;el.style.cssText='left:'+left+'px;top:'+top+'px;width:'+w*scale+'px;height:'+h*scale+'px';
 let d=abs(X-(x+w/2));if(!nearest||d<nearest.d)nearest={id,d}
}
const beep=initAudio($('#sound'),inside);
function esc(s){
 const el=document.createElement('span');el.textContent=String(s);return el.innerHTML.replaceAll('"','&quot;')
}
const article=(title,body)=>'<h2 id="title">'+esc(title)+'</h2>'+body;
function film(file,poster=''){
 return '<video controls playsinline preload="metadata" '+(poster?'poster="'+esc(poster)+'" ':'')+'src="'+esc(file)+'"></video>'
}
let albumId=null,slide=0,zoomImage=null;
function gallery(id,index=0){
 inside.querySelector('video')?.pause();
 albumId=id;
 const items=book.albums[id];
 slide=(index+items.length)%items.length;
 const [heading,caption,...files]=items[slide];
 const category=book.shops.find(pair=>pair[0]===id)?.[1]||'Sergilenen afişler';
 const movie=files.find(file=>/\.mp4$/i.test(file));
 let indexBar='<div class="albumBar"><button aria-label="Önceki eser" class="step" id="prev">‹</button><label><span>'+esc(category)+' · '+(slide+1)+' / '+items.length+'</span><select aria-label="Eser seç">'+
 items.map(([title],n)=>'<option value="'+n+'" '+(n===slide?'selected':'')+'>'+esc(title)+'</option>').join('')+
 '</select></label><button id="next" class="step" aria-label="Sonraki eser">›</button></div>';
 let media=movie?film(movie,files[0]):'';
 files.forEach((url,n)=>{
  if(url===movie||movie&&n===0)return;
  media+='<button class="enlarge" aria-label="Görseli büyüt '+(n+1)+'"><img loading="'+(n?'lazy':'eager')+'" alt="'+esc(heading)+'" src="'+esc(url)+'"></button>'
 });
 inside.innerHTML=(items.length>1?indexBar:'')+'<h2 class="visually-hidden" id="title">'+esc(heading)+'</h2>'+
 (items.length===1?'<h3>'+esc(heading)+'</h3>':'')+media+'<p>'+esc(caption)+'</p>';
 if(items.length>1){
  $('#prev').onclick=()=>gallery(id,slide-1);$('#next').onclick=()=>gallery(id,slide+1);
  inside.querySelector('select').onchange=e=>gallery(id,Number(e.target.value))
 }
 inside.querySelectorAll('.enlarge').forEach(btn=>btn.onclick=()=>{
  const img=btn.querySelector('img');
  zoomImage=document.createElement('button');zoomImage.id='zoomImage';zoomImage.setAttribute('aria-label','Görsele geri dön');
  zoomImage.append(img.cloneNode());panel.append(zoomImage);zoomImage.focus();
  zoomImage.onclick=()=>{zoomImage.remove();zoomImage=null;btn.focus()}
 });
 panel.scrollTop=0;
}
function openMap(){
 inside.innerHTML=article('Yol haritası','<nav>'+names.map((v,i)=>'<button class="pill" data-stop="'+i+'"><span>0'+(i+1)+'</span>'+v+'</button>').join('')+'</nav>'+
 '<div class="shortcuts">'+book.shops.map(([id,name],i)=>'<button data-street="'+i+'">'+name+'</button>').join('')+'</div>'+
 '<fieldset><legend>Yolculuk hızı</legend>'+['Sakin','Normal','Hızlı'].map((name,i)=>'<button data-speed="'+[.68,1,1.52][i]+'" aria-pressed="'+(tempo===[.68,1,1.52][i])+'">'+name+'</button>').join('')+'</fieldset>'+
 '<p>Kaydır veya yön tuşlarıyla ilerle. Boşluk tuşuyla zıpla. Eserleri incelemek için vitrinlere dokun.</p>');
 inside.querySelectorAll('[data-stop]').forEach(btn=>btn.onclick=()=>{closePanel();go([0,nerina,works[0],endX+heights[0],limit][+btn.dataset.stop])});
 inside.querySelectorAll('[data-street]').forEach(btn=>btn.onclick=()=>{closePanel();go(works[+btn.dataset.street])});
 inside.querySelectorAll('[data-speed]').forEach(btn=>btn.onclick=()=>{
  tempo=Number(btn.dataset.speed);try{localStorage.setItem('hediye-tempo',String(tempo))}catch{}
  inside.querySelectorAll('[data-speed]').forEach(item=>item.setAttribute('aria-pressed',item===btn));
  dirty=true
 })
}
function show(id){
 if(!ready)return;
 if(id==='start'){go(0);return}
 if(id.startsWith('next')){go(endX+heights[1+Number(id.at(-1))]);return}
 holdKey=0;albumId=null;travel=null;
 scrollTo(0,pos/scrollUnit);
 if(id==='map')openMap();
 else if(id==='contact'){
  const b=book.profile;
  inside.innerHTML=article('Hediye Urfan','<p>'+esc(b.school+' '+b.status)+'</p><a class="mail pill" href="mailto:'+esc(b.email)+'">'+esc(b.email)+'</a><button class="copy" type="button">Adresi kopyala</button>'+
  '<section class="cv"><h3>Deneyim</h3><p>'+esc(b.work)+'</p><h3>Araçlar</h3><p>'+esc(b.skills)+'</p><h3>Sergiler</h3>'+book.events.slice(0,2).map(ev=>'<p><strong>'+esc(ev[1])+'</strong><br>'+esc(ev[2]+' '+ev[3])+'</p>').join('')+'<h3>Gönüllülük</h3><p>'+esc(b.community)+'</p></section>');
  inside.querySelector('.copy').onclick=async e=>{const btn=e.currentTarget;
    try{await navigator.clipboard.writeText(b.email);btn.textContent='Kopyalandı'}catch{btn.textContent='Adresi seçip kopyalayabilirsin.'}
  }
 }else if(id==='font'){
  inside.innerHTML=article('Nerina','<p>Deniz kabuklarını ve halat kıvrımlarını harflere taşıdım. Kendi kelimeni dene.</p><input id="try" aria-label="Yazı önizleme metni" maxlength="32" value="İstanbul"><output id="sample">İstanbul</output><div class="inline"><button id="switch" class="pill">Konturu göster</button></div>'+film('assets/nerina.mp4')+'<img src="assets/nerina-afis.webp" loading="lazy" alt="Nerina yazı karakteri afişi">');
  $('#try').oninput=e=>$('#sample').textContent=e.target.value.normalize('NFC')||'Nerina';
  if(!nerinaLoaded){
   $('#try').disabled=true;
   $('#sample').textContent='';
   $('#try').value='Nerina yüklenemedi. Sayfayı yenileyebilirsin.';
  }
  $('#switch').disabled=!nerinaLoaded||!outlineLoaded;
  $('#switch').onclick=e=>{let on=$('#sample').classList.toggle('outline');e.target.textContent=on?'Dolu harfleri göster':'Konturu göster'}
 }else gallery(id);
 panel.classList.toggle('gallery',!!albumId);
 panel.showModal();panel.scrollTop=0;document.documentElement.style.overflow='hidden';beep(660)
}
panel.oncancel=e=>{if(zoomImage){e.preventDefault();zoomImage.click()}};
panel.addEventListener('keydown',e=>{
 if(!albumId||zoomImage||e.target.matches('select,video'))return;
 if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();gallery(albumId,slide+(e.key==='ArrowLeft'?-1:1))}
});
function closePanel(){panel.close()}
panel.onclose=()=>{inside.querySelector('video')?.pause();albumId=null;if(zoomImage){zoomImage.remove();zoomImage=null}inside.replaceChildren();document.documentElement.style.overflow='';holdKey=0;if(dirty){dirty=false;resize()}};
panel.onclick=e=>{if(e.target===panel){let r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closePanel()}};
$('#close').onclick=closePanel;
$('#guide').onclick=$('#place').onclick=()=>show('map');
$('#hint').onclick=()=>go(about);
function go(dest){
 if(!ready)return;
 if(dirty){dirty=false;resize()}
 if(document.activeElement instanceof HTMLButtonElement)document.activeElement.blur();
 travel=clamp(dest,0,limit);
 scrollTo({top:travel/scrollUnit,behavior:'instant'})
}
function resize(){
 const old=route,seg=old?max(0,old.findLastIndex(k=>k<=pos)):0;
 const frac=old&&seg<old.length-1?(pos-old[seg])/(old[seg+1]-old[seg]):0;
 layout();scrollUnit=clamp(.55/scale,.32,.95)*tempo;
 document.body.style.height=(Math.ceil(limit/scrollUnit)+innerHeight)+'px';
 pos=mix(route[seg],route[seg+1]??limit,frac);
 travel=null;scrollTo(0,pos/scrollUnit)
}
history.scrollRestoration='manual';
let resizer;
addEventListener('resize',()=>{
 if(!ready)return;
 clearTimeout(resizer);
 resizer=setTimeout(()=>{if(panel.open)dirty=true;else resize()},100)
});
document.addEventListener('keydown',e=>{
 if(!ready||panel.open||e.ctrlKey||e.metaKey||e.altKey)return;
 if(e.code==='Enter'&&nearest&&document.activeElement.tagName!=='BUTTON'){show(nearest.id);return}
 if(e.code==='Space'&&(!document.activeElement.matches('button:focus-visible')||document.activeElement.matches('.spot'))){
  e.preventDefault();if(!e.repeat&&pos<endX-200&&t-jumpTime>.72&&(pos<=leftBank||pos>=rightBank)){jumpTime=t;beep(560)}
 }
 if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.code)){
  e.preventDefault();holdKey=(e.code==='ArrowDown'||e.code==='ArrowRight')?1:-1;
  if(!e.repeat)scrollBy(0,holdKey*45*tempo/scrollUnit)
 }
});
addEventListener('keyup',e=>{if(e.code.startsWith('Arrow'))holdKey=0});
addEventListener('blur',()=>{holdKey=0});
function move(dt){
 if(holdKey&&!panel.open)scrollBy(0,holdKey*dt*320*tempo/scrollUnit);
 let target=clamp(scrollY*scrollUnit,0,limit);
 if(travel!==null&&(abs(target-travel)>3||abs(target-pos)<1))travel=null;
 const auto=travel!==null,rate=auto?max(780,abs(target-pos)*3.6):min(1080,660*tempo);
 let step=clamp((target-pos)*(1-Math.exp(-dt*(auto?8:6))),-dt*rate,dt*rate);
 if(reduced&&auto)step=target-pos;
 if(abs(target-pos)<.28)step=target-pos;
 pos+=step;
 speed=mix(speed,abs(step)/dt,1-Math.exp(-dt*13));
 if(abs(step)>.16){dir=Math.sign(step);lastMove=t;steps+=min(dt*790,abs(step))}
 if(pos<2)dir=1;
 X=min(pos,endX);
 const down=smooth(leftBank+6,leftBank+680,pos),up=smooth(rightBank-10,rightBank-680,pos),depth=min(down,up);
 Y=deep*depth-max(0,pos-endX);
 evening=smooth(nerina,rightBank,pos);
 if((prevDepth<.19)!==(depth<.19)){burst=t;beep(340,.35);beep(210,.27,.04,.08)}
 prevDepth=depth;
 const chapter=X<leftBank+300?0:X<rightBank-300?1:pos<endX+100?2:pos<limit-413?3:4;
 if(stage!==chapter){stage=chapter;$('#place span').textContent=names[stage];beep([392,660,523,784,880][chapter])}
 const away=pos>90;
 if(away&&document.activeElement===$('#hint'))$('#hint').blur();$('#hint').classList.toggle('gone',away);$('#hint').tabIndex=away?-1:0;
 $('#progress i').style.transform='scaleX('+pos/limit+')'
}
function player(){
 if(pos>=endX-8)return;
 const under=pos>leftBank&&pos<rightBank;
 const edge=min(pos-leftBank,rightBank-pos),dive=smooth(0,663,edge);
 const jumpingIntoWater=edge>-77&&edge<153;
 let flying=0,automatic=false;
 for(let center of [about*.53,posters-393,works[1]+267]){
  if(abs(X-center)<153){flying=clamp(1-((X-center)/153)**2);automatic=true}
 }
 let phase=(t-jumpTime)/.72;
 if(phase<1)flying=max(flying,4*phase*(1-phase));
 if(jumpingIntoWater)flying=1-((edge-38)/115)**2;
 const onboard=smooth(endX-178,endX-8,pos);
 if(onboard>0)flying=sin(onboard*pi);
 let y=ground,motion='idle',height=205,tilt=0;
 const moving=speed>16||t-lastMove<.068;
 if(moving){
  let run=speed>480,cycle=run?269:201;
  let f=Math.floor((steps%cycle)*6/cycle);
  motion=(run?'run':'walk')+[0,1,2,3,2,1][f];
  height=run?[183,196,199,184,198,196][f]:[201,203,206,202,205,202][f]
 }else{
  motion=t-lastMove<.39?'stand':'idle';height=205+sin(t*2.65)*1.9
 }
 if(!under)oval(X,736,60-28*flying,10-4*flying,'#18453c65');
 if(flying>.005){
  y-=flying*(automatic?127:153);motion=flying>.73?'jump':'leap';height=178;
  if(flying<.17&&onboard===0&&moving){motion=dir>0?'bend':'land';height=161}
  tilt=.045*(1-flying)
 }
 if(onboard>0)y-=47*onboard;
 if(under){
  y+=dive*(963+20*sin((pos-leftBank)*.005)+sin(t*2.1)*8);
  if(edge>132){
   motion='swim'+(Math.floor(t*2.25+steps/212)%2);
   height=162;
   tilt=.1*sin(t*2.25)+dir*(pos<nerina?1:-1)*.56*(1-smooth(210,665,edge));
   for(let i=0;i<6;i++){
    let b=(t*.64+i*.17)%1;
    dot(X+dir*(63-91*b)+sin(i+t*4)*7,y-108-b*166,3+7*b,'#ffffff24','#c0ffffb0',2)
   }
  }
 }
 if(burst&&t-burst<.66){
  let l=(t-burst)/.66;
  for(let i=0;i<12;i++)dot(X+(i-5.5)*(9+l*18),sea-4*l*(1-l)*(45+rnd(i)*140),8*(1-l),white)
 }
 const pic=pics[motion];if(!pic?.naturalWidth)return;
 let w=height*pic.naturalWidth/pic.naturalHeight;
 group(X,y-height*.5,pos>endX-165?1:dir,0,1);c.rotate(tilt);c.drawImage(pic,-w/2,-height/2,w,height);end()
}
function tick(ts){
 const dt=clamp((ts-last)/1000,.001,.05);last=ts;
 if(!panel.open){
  t+=dt;move(dt);pts.clear();nearest=null;
  c.setTransform(scale*zoom,0,0,scale*zoom,0,0);
  c.lineJoin='round';c.lineCap='round';
  backdrop();
  group(W/2-X,-Y);
  if(Y>-910){
   ocean();bank(-5000,leftBank);bank(rightBank,endX+4500);
   opening();market()
  }
  departure();player();end();
  for(let id in hotspots)if(!pts.has(id))hotspots[id].style.display='none'
 }
 requestAnimationFrame(tick)
}
Promise.all(loading).then(()=>{resize();ready=true;lastMove=-1;requestAnimationFrame(tick)});
