'use strict';

// The welcome screen and the portfolio use the original canvas artwork.
function paintCanvas(element,width,height,draw){
 const previous=c;
 try{
  c=element.getContext('2d');
  c.setTransform(element.width/width,0,0,element.height/height,0,0);
  c.lineJoin='round';c.lineCap='round';
  draw()
 }finally{c=previous}
}
document.querySelectorAll('.signature').forEach(el=>paintCanvas(el,700,410,()=>{
 group(0,19);logoArt();end()
}));

let foreground,sceneSize,hostX,hostHeight;
function drawWelcome(){
 const portrait=matchMedia('(max-aspect-ratio: 1/1)').matches;
 const floor=portrait?816:750;
 const size=canvas.width+'/'+canvas.height+'/'+W;
 if(sceneSize!==size){
  sceneSize=size;
  const box=$('.host').getBoundingClientRect();
  hostX=(box.left+box.width*.5)/scale;hostHeight=box.height/scale;
  foreground=layer(W,900,()=>{
   if(!portrait){
    backTree(-315,115);
    cypress(W-60,floor,1.12);cypress(W-133,floor,.78);tree(W+112,floor,.87);
   }else{
    tree(-68,floor,.38,true);tree(W+73,floor,.44)
   }
   for(let s of [1,-1]){
    group(s===1?0:W,floor,s,0,1);
    fence(-15,0,min(W*.0006,.94));
    for(let j=0;j<5;j++){
     const n=j*46;
     if(n<W*.22)bush(n,10,(1-j*.08)*(portrait?.48:1.12),j%2?0:2,j)
    }
    end()
   }
   for(let i=0;i<W;i+=720)grassTile(i,floor);
   for(let i=0;i<W;i+=43){
    if(i<W*.24||i>W*.76||rnd(i+21)>.77)plant(i+9,floor+4,.36+rnd(i+61)*.57,i)
   }
   for(let j=0;j<W*.24;j+=102){
    for(let x of [j,W-j])bush(x,990,.88+rnd(j)*.66,2,j)
   }
  },scale*zoom)
 }
 X=Y=evening=0;
 c.setTransform(scale*zoom,0,0,scale*zoom,0,0);
 c.lineJoin=c.lineCap='round';
 group(0,portrait?137:12);backdrop();end();
 foreground(0,0);
 const catSize=min(portrait?1.1:.98,hostHeight/300);
 const catX=hostX+hostHeight*.24+catSize*37;
 cat(catX,floor+1,catSize);
 oval(hostX,floor+4,hostHeight*.245,hostHeight*.032,'#18453c65');
 for(let i=0;i<15;i++){
  flower(rnd(i)*min(242,W*.17)+18*cos(t*.9+i),90+((t*23+i*56)%615),3.6,'#ff9a99','#ffd8ad',i+t)
 }
 for(let s of [-1,1]){
  star(W*.5+216*s,115+s*23,15+sin(t*2+s)*3);
  star(W*.5+251*s,85+s*23,7+sin(t*2-s)*2)
 }
}

function drawCoast(){
 const strip=$('#coast');
 const w=strip.clientWidth,h=strip.clientHeight;
 if(!w||!h)return;
 const factor=min(2,devicePixelRatio||1);
 strip.width=Math.round(w*factor);strip.height=Math.round(h*factor);
 const width=w*400/h,compact=width<1110;
 paintCanvas(strip,width,400,()=>{
  rect(0,0,width,400,grad(0,375,'#42c7fa','#93e6ff','#f2fddf'));
  dot(width*.79,93,71,'#ffe69e59');dot(width*.79,93,55,'#fff6a4');
  cloud(width*.09,93,.67);cloud(width*.85,156,.82);
  cloud(width*.31,188,.5,'#e3faff');cloud(width*.63,79,.52);
  for(let x=0;x<width+200;x+=367){
   oval(x,354,246,74,'#8dcfd5');mosque(x-21,340,.58,'#6bb7c8');
   houses(x-185,351,.73,13,336,true)
  }
  bridge(width*.46,331,.92,'#5496ac');
  rect(0,345,width,55,grad(345,400,'#62dfe3','#25b4d4'));
  kiz(width*(compact?.76:.84),355,compact?.41:.65);
  const tower=width*(compact?.09:.135);
  group(tower,349,compact?.5:.76);
  oval(0,0,357,96,'#259a92');houses(-393,-15,1.29,12,90);
  galata(0,-26,.87);houses(-342,0,1,15,119);
  cypress(76,-18,.58);end();
  if(!compact){ferry(width*.35,379,.72);tree(-26,421,.67,true);tree(width+70,416,.61)}
  basket(width*(compact?.89:width<1340?.70:.66),compact?210:198,compact?.34:.48);
  for(let i=0;i<3;i++){
   gull(width*.24+i*40,73+(i%2)*24,.54,i);
   gull(width*.89+i*42,75-(i%2)*26,.61,i+1)
  }
  for(let i=0;i<width+100;i+=90)oval(i,415+rnd(i)*14,77,46,'#fff9e9');
 })
}

let classicScroll=0;
function setMode(next){
 if(next===mode)return;
 if(mode==='classic')classicScroll=scrollY;
 resetControls();travel=null;
 mode=next;
 document.body.dataset.view=mode;
 document.body.style.height='';
 $('#game').inert=mode!=='game';
 $('#welcome').hidden=mode!=='welcome';
 $('#classic').hidden=mode!=='classic';
 if(mode==='classic'&&!$('#pieces').childElementCount)buildPortfolio();
 audio.setMode(mode);
 if(ready||mode==='classic')refreshScene();
 if(mode!=='game')scrollTo(0,mode==='classic'?classicScroll:0);
 const active=$('#'+mode);
 active.tabIndex=-1;active.focus({preventScroll:true});
 if(!reduced)active.animate([{opacity:.42},{opacity:1}],{duration:350,easing:'ease-out'})
}
document.querySelectorAll('[data-mode]').forEach(btn=>btn.onclick=()=>setMode(btn.dataset.mode));

function typeCover(el){
 paintCanvas(el,600,560,()=>{
  rect(0,0,600,560,grad(0,560,'#28dfe6','#0da1cc','#087bb1','#063765'));
  for(let i=0;i<8;i++){
   group(i*159,0);
   shape('M0 0H88L-155 560H-320Z',grad(0,600,'#c3ffff49','#b5ffff00'));end()
  }
  for(let i=0;i<32;i++){
   const x=rnd(i)*600,y=rnd(i+21)*546;
   if(abs(y-264)>64)dot(x,y,rnd(i+6)*9+3,'#8affff32','#bcffff91',2)
  }
  group(0,311,.69);reefArt();end();
  fish(119,146,1.04,1,0);fish(58,95,.65,1,1);
  fish(478,383,1.29,-1,1);fish(542,333,.66,-1,2);
  star(153,320,13);star(410,150,17);star(443,122,7);
  if(nerinaLoaded){
   txt('NERINA',300,269,124,'#075076',400,'Nerina',534);
   txt('NERINA',300,260,124,'#fff6ce',400,'Nerina',534)
  }
 })
}

// Catalog entries point to the original album and slide, including editor additions.
function catalog(){
 const albums=book.shops.slice();
 const afis=albums.findIndex(([id])=>id==='design');
 albums.splice(afis,0,['posters',albums[afis][1]]);
 const collections=albums.map(([id,category])=>book.albums[id].map(([title,,cover,...files],index)=>({
  id,category,title,cover,index,video:files.some(file=>/\.mp4$/i.test(file))
 })));
 const projects=[{...typeProject,id:'font',index:0}];
 // Mix the storefronts on the all-projects page, keep each album in its original order.
 for(let i=0;i<max(...collections.map(items=>items.length));i++){
  collections.forEach(items=>{if(items[i])projects.push(items[i])})
 }
 return projects
}
const blossom='<svg aria-hidden="true"><use href="#bloom"/></svg>';
function projectTile(project){
 const {id,category,title,cover,index,video}=project;
 const button=document.createElement('button');
 button.className='piece';
 button.dataset.album=id;
 button.onclick=()=>{
  if(id==='posters'||id==='design')show('allPosters',index+(id==='design'?book.albums.posters.length:0));
  else show(id,index)
 };
 button.innerHTML='<span class="cover">'+
  (id==='font'?'<canvas width="900" height="840" aria-hidden="true"></canvas>':'<img loading="lazy" decoding="async" alt="">')+
  (video?'<span class="play" aria-label="Video"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4L20 12L7 20Z" fill="currentColor"/></svg></span>':'')+
  '</span><span class="caption"><strong>'+esc(title)+'</strong><svg aria-hidden="true"><use href="#arrow"/></svg></span>'+
  '<span class="category">'+esc(id==='posters'?'Sergilenen afiş':category)+'</span>';
 if(cover)button.querySelector('img').src=cover;
 else fontsReady.then(()=>typeCover(button.querySelector('canvas')));
 return button
}
function buildPortfolio(){
 const projects=catalog();
 const entries=projects.map(projectTile);
 // Tümü görünümünde Nerina'dan sonra GOBİ ve English House'u göster.
 // Kategori filtreleri ve vitrinler doğrudan albüm sırasını kullanır.
 const priority=({id,cover})=>id==='font'?0:/(?:^|\/)assets\/(?:english-house|gobi)-/.test(cover)?1:2;
 const allEntries=projects.map((project,i)=>({tile:entries[i],rank:priority(project)}))
  .sort((a,b)=>a.rank-b.rank).map(item=>item.tile);
 const categories=['Tümü',...book.shops.map(([,label])=>label),typeProject.category];
 const filters=$('#filters');
 function filter(category){
  const all=category==='Tümü';
  const visible=all?allEntries:entries.filter((_,i)=>projects[i].category===category);
  if(!all)visible.sort((a,b)=>Number(b.dataset.album==='posters')-Number(a.dataset.album==='posters'));
  filters.querySelectorAll('button').forEach(btn=>btn.setAttribute('aria-pressed',btn.textContent===category));
  $('#pieces').replaceChildren(...visible);
  $('#count').textContent=visible.length+' çalışma';
  if(!reduced)$('#pieces').animate([{opacity:.3,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:260})
 }
 categories.forEach(label=>{
  const btn=document.createElement('button');
  btn.textContent=label;btn.onclick=()=>filter(label);
  filters.append(btn)
 });
 filter('Tümü');
 const b=book.profile;
 const detail=(title,info)=>'<div><h3>'+title+'</h3><p>'+esc(info)+'</p></div>';
 $('#bio').innerHTML='<div class="intro"><img src="sprites/stride.png" alt=""><div>'+
  '<h2>'+esc(b.title)+'</h2><p>'+esc(b.tag)+'</p><button class="pill" id="cv">CV’mi incele <svg aria-hidden="true"><use href="#arrow"/></svg></button></div></div>'+
  '<div class="resume">'+detail('Eğitim',b.school+' '+b.status)+detail('Yeteneklerim',
  [typeProject.category,...book.shops.map(([,label])=>label)].join(' · '))+
  detail('Deneyim',b.work)+detail('Kullandığım programlar',b.skills)+detail('Gönüllülük',b.community)+'</div>';
 $('#cv').onclick=()=>show('contact');
 const events=$('#events');
 events.innerHTML='<h2 id="events-title">Sergiler ve başarılarım</h2>';
 book.events.slice(0,2).forEach(([where,title,line1,line2],i)=>{
  const row=document.createElement('article');
  row.innerHTML='<div class="exhibits"></div><div><strong>'+esc(where)+'</strong><h3>'+esc(title)+'</h3><p>'+esc(line1+' '+line2)+'</p></div>';
  for(const n of (i===0?[0,1]:[2])){
   const [name,,src]=book.albums.posters[n];
   const poster=document.createElement('button');
   const img=new Image();img.loading='lazy';img.alt=name;img.src=src;
   poster.append(img);poster.onclick=()=>show('posters',n);
   row.firstElementChild.append(poster)
  }
  events.append(row)
 });
 $('#contact').innerHTML=blossom+'<h2>Birlikte çalışalım mı?</h2>'+emailLink()+
  '<a href="#projects" class="back">Projelere dön ↑</a>';
 bindCopy($('#contact'));
 $('#classic').querySelectorAll('a[href^="#"]').forEach(link=>link.onclick=e=>{
  e.preventDefault();
  const dest=$(link.hash);
  dest.tabIndex=-1;dest.focus({preventScroll:true});
  dest.scrollIntoView({behavior:reduced?'instant':'smooth'})
 })
}

// Draw the illustrated entrance while the game sprites and covers decode.
refreshScene();
Promise.all(loading).then(()=>{
 ready=true;lastMove=-1;
 if(mode!=='welcome')refreshScene()
});
