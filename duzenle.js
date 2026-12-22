'use strict';
const data=window.PORTFOLYO, initial=JSON.stringify(data);
let lastSaved=initial, dirty=false, directory, writing=false, reading=false;
const $=s=>document.querySelector(s),statusText=$('#status');
const notify=msg=>statusText.textContent=msg;
function changed(){
 dirty=true;notify('Kaydedilmemiş değişiklikler var.')
}
function openSection(name){
 document.querySelectorAll('form>section').forEach(s=>s.hidden=s.id!==name);
 document.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===name));
}
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>openSection(b.dataset.view));
openSection('bio');
$('#editor').onsubmit=e=>e.preventDefault();
function make(tag,text,parent){
 const node=document.createElement(tag);if(text)node.textContent=text;
 parent.append(node);return node
}
function field(parent,label,record,key,length,type='text'){
 const wrap=make('label',label,parent);
 const el=make(type==='area'?'textarea':'input','',wrap);
 if(type!=='area')el.type=type;
 el.value=record[key]||'';el.maxLength=length;el.required=true;
 el.oninput=()=>{record[key]=el.value;changed()};
 return el
}
for(let [key,title,n,type] of [
 ['title','Selamlama',33],['school','Okul',52],['status','Eğitim durumu',56],['tag','Kısa tanıtım',56],['email','İletişim e-postası',55,'email'],['work','Deneyim',600,'area'],['skills','Araçlar',450,'area'],['community','Gönüllülük',500,'area']
]){
 if(key==='email')make('h3','Özgeçmiş ve iletişim',$('#profile'));
 field($('#profile'),title,data.profile,key,n,type)
}
data.events.forEach((event,i)=>{
 make('h3',(i+1)+'. durak',$('#stops'));
 ['Üst satır','Başlık','Açıklamanın ilk satırı','Açıklamanın ikinci satırı'].forEach((label,n)=>field($('#stops'),label,event,n,[44,31,50,50][n]))
});
const category=$('#collection'),choice=$('#piece'),area=$('#editWork');
const sections=[...data.shops,['posters','Sahildeki afişler']];
for(const [id,label] of sections)category.add(new Option(label,id));
const items=()=>data.albums[category.value];
function populate(idx=0){
 choice.replaceChildren();
 items().forEach(([title],n)=>choice.add(new Option(title||'Yeni çalışma',String(n))));
 choice.selectedIndex=idx;editItem()
}
function button(label,parent,onClick){
 const el=make('button',label,parent);el.type='button';el.className='small';el.onclick=onClick;return el
}
function editItem(){
 const list=items(),index=choice.selectedIndex,item=list[index];
 area.replaceChildren();
 const title=field(area,'Eser adı',item,0,75);
 title.addEventListener('input',()=>choice.options[index].textContent=title.value||'Yeni çalışma');
 field(area,'Açıklama',item,1,900,'area');
 const thumbs=make('div','',area);thumbs.className='thumbs';
 item.forEach((src,i)=>{
  if(i<2||src.endsWith('.mp4'))return;
  const box=make('figure','',thumbs),pic=make('img','',box);pic.src=src;pic.alt=item[0];
  button('Görseli çıkar',box,()=>{item.splice(i,1);changed();editItem()})
 });
 const upload=make('input','',make('label','Görsel ekle',area));
 upload.type='file';upload.multiple=true;upload.accept='image/png,image/jpeg,image/webp';
 make('p','İlk görsel kapak olarak kullanılır. JPG, PNG veya WebP seç. Dosya başına en fazla 8 MB ekleyebilirsin.',area);
 upload.onchange=async()=>{
  const selected=Array.from(upload.files);if(!selected.length)return;
  if(selected.some(f=>!['image/png','image/jpeg','image/webp'].includes(f.type)||f.size>8388608)){notify('JPG, PNG veya WebP formatında, 8 MB’tan küçük dosyalar seç.');return}
  reading=true;notify('Görseller okunuyor…');
  try{
   const sources=await Promise.all(selected.map(f=>new Promise((resolve,reject)=>{
    const rd=new FileReader();rd.onerror=reject;rd.onload=async()=>{
     const pic=new Image();pic.src=rd.result;
     try{await pic.decode();resolve(rd.result)}catch{reject()}
    };rd.readAsDataURL(f)
   })));
   let film=item.find((s,n)=>n>=2&&s.endsWith('.mp4'));
   item.splice(film?item.indexOf(film):item.length,0,...sources);changed();
   if(items()[choice.selectedIndex]===item)editItem()
  }catch{notify('Görsel okunamadı. Farklı bir görsel seç.')}finally{reading=false}
 };
 const movie=make('input','',make('label','Video dosyasının adı (isteğe bağlı)',area));
 movie.placeholder='Örn. kisa-film.mp4';
 movie.value=item.slice(2).find(v=>v.endsWith('.mp4'))?.slice(7)||'';
 movie.oninput=()=>{
   const prev=item.findIndex((s,n)=>n>=2&&s.endsWith('.mp4'));
   if(prev>=2)item.splice(prev,1);
   if(movie.value.trim())item.push('assets/'+movie.value.trim().replace(/\.mp4$/i,'.mp4'));
   changed()
 };
 make('p','Video için MP4 dosyanı Hediye-Macera içindeki assets klasörüne kopyala ve adını uzantısıyla yaz.',area);
 const action=make('div','',area);action.className='controls';
 if(index>0)button('Vitrinde ilk sıraya al',action,()=>{
  list.splice(index,1);list.unshift(item);populate(0);changed()
 });
 if(list.length>(category.value==='posters'?3:1)){
  button('Listeden çıkar',action,()=>{
   if(!confirm('Çalışma portfolyo listesinden çıkarılsın mı? Kaynak dosyalar korunur.'))return;
   list.splice(index,1);populate();changed()
  }).classList.add('remove')
 }
 $('#add').hidden=category.value==='posters';
 if(category.value==='posters')make('p','Açılışta üç afiş sergilenir. Burada görselleri değiştirebilir, diğer afişleri Afiş vitrinine ekleyebilirsin.',area);
}
function validItem(item){
 return item[0].trim()&&item[1].trim()&&/^(assets\/.+\.(png|jpe?g|webp)|data:image\/(png|jpeg|webp);base64,)/i.test(item[2])&&item.slice(3).every(src=>/^data:image\//.test(src)||/^assets\/[^/\\:*?"<>|]+\.(mp4|png|jpe?g|webp)$/i.test(src))
}
category.onchange=()=>populate();choice.onchange=editItem;
$('#add').onclick=()=>{
 let idx=items().findIndex(item=>!validItem(item));
 if(idx<0){items().unshift(['','']);idx=0;changed()}
 populate(idx);area.querySelector('input').focus()
};
populate();
function serialize(){
 if(reading||writing){notify('Devam eden işlemin bitmesini bekle.');return}
 for(const [id] of sections){
  const idx=data.albums[id].findIndex(item=>!validItem(item));
  if(idx<0)continue;
  openSection('art');category.value=id;populate(idx);notify('Eser adı, açıklama ve en az bir görsel gerekli. Varsa video dosyasının adını da kontrol et.');return
 }
 const invalid=document.querySelector(':invalid:not(form)');
 if(invalid){openSection(invalid.closest('section').id);invalid.reportValidity();return}
 return 'window.PORTFOLYO = '+JSON.stringify(data,null,2)+';\n'
}
$('#download').onclick=()=>{
 const output=serialize();if(!output)return;
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([output],{type:'text/javascript;charset=utf-8'}));a.download='icerik.js';a.click();
 setTimeout(()=>URL.revokeObjectURL(a.href),30000);dirty=false;
 notify('İndirdiğin icerik.js dosyasını Hediye-Macera klasöründeki aynı adlı dosyanın yerine koy. Ardından oyunu yenile.')
};
$('#save').hidden=!window.showDirectoryPicker;
if($('#save').hidden)notify('Bu tarayıcıda icerik.js dosyasını indirip site klasöründekiyle değiştirerek kaydedebilirsin.');
$('#save').onclick=async()=>{
 const output=serialize();if(!output)return;
 writing=true;
 try{
  directory=directory||await window.showDirectoryPicker({mode:'readwrite'});
  const handle=await directory.getFileHandle('icerik.js');
  const current=(await (await handle.getFile()).text()).trim();
  const saved=JSON.stringify(JSON.parse(current.replace(/^window\.PORTFOLYO\s*=\s*/,'').replace(/;$/,'')));
  if(saved!==lastSaved){directory=null;notify('Klasörde farklı bir sürüm var. Üzerine yazmadım. Düzenlemeni indirip dosyaları karşılaştırabilirsin.');return}
  const assets=await directory.getDirectoryHandle('assets');
  for(const item of Object.values(data.albums).flat()){
   for(const url of item.slice(2).filter(src=>src.endsWith('.mp4'))){
    try{await assets.getFileHandle(url.slice(7))}catch{notify('Önce bu videoyu klasöre ekle: '+url);return}
   }
  }
  const stream=await handle.createWritable();await stream.write(output);await stream.close();
  lastSaved=JSON.stringify(JSON.parse(output.slice(output.indexOf('{'),output.lastIndexOf('}')+1)));
  dirty=JSON.stringify(data)!==lastSaved;
  notify(dirty?'Son değişiklikler henüz kaydedilmedi.':'Kaydedildi. Değişiklikleri görmek için oyunu yenile.')
 }catch(e){
  directory=null;notify(e.name==='AbortError'?'Kaydetme iptal edildi.':'Site klasörüne erişilemedi. Hediye-Macera klasörünü seç veya icerik.js dosyasını indir.')
 }finally{writing=false}
};
addEventListener('beforeunload',e=>{if(dirty||writing||reading){e.preventDefault();e.returnValue=''}})
