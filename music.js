'use strict';

// Boğaz'da Akşamüstü · 32 ölçü. Tek bir ses saati, sahnelerden bağımsız.
function initAudio(buttons, container) {
 const url='assets/bogazda-aksamustu.mp3';
 const AudioEngine=window.AudioContext||window.webkitAudioContext;
 const local=location.protocol==='file:';
 let context,output,music,track,muted=true,quiet=false;
 let mode='welcome';
 const silent={welcome:true,game:false,classic:true};
 // Fetching never starts playback. Decode only after a gesture.
 const bytes=local?null:fetch(url).then(response=>{
  if(!response.ok)throw new Error('HTTP '+response.status);
  return response.arrayBuffer()
 }).catch(error=>{console.error('Müzik yüklenemedi',error);return null});

 function level(){return quiet?.044:.29}
 function indicate(){
  const on=!muted&&context?.state==='running';
  buttons.forEach(button=>{
   button.setAttribute('aria-pressed',String(on));
   button.setAttribute('aria-label',on?'Sesi kapat':'Sesi aç')
  })
 }
 async function loop(){
  try{
   const data=await bytes;
   if(!data)return;
   const decoded=await context.decodeAudioData(data);
   track=context.createBufferSource();
   track.buffer=decoded;
   track.loop=true;
   // Some decoders include the encoder's priming samples.
   const duration=61.44;
   if(decoded.duration-duration>.02){
    track.loopStart=1105/44100;
    track.loopEnd=Math.min(decoded.duration,track.loopStart+duration)
   }
   track.connect(music);
   track.start(0,track.loopStart)
  }catch(error){console.error('Müzik çalınamadı',error)}
 }

 // Local double-click preview cannot fetch the MP3 in some browsers.
 function localLevel(){
  const target=muted?0:level();
  const step=()=>{
   if(!local||!track)return;
   const d=target-track.volume;
   track.volume=Math.abs(d)<.001?target:track.volume+d*(muted?.45:quiet?.10:.052);
   if(track.volume!==target)frame=requestAnimationFrame(step)
  };
  cancelAnimationFrame(frame);step()
 }
 let frame=0;
 function start(){
  if(!AudioEngine)return;
  if(!context){
   context=new AudioEngine();
   output=context.createGain();output.connect(context.destination);
   music=context.createGain();music.gain.value=0;music.connect(output);
   music.gain.setTargetAtTime(level(),context.currentTime,.22);
   context.onstatechange=indicate;
   if(local){
    track=new Audio(url);track.volume=0;track.loop=true;
    localLevel()
   }else loop()
  }
  if(context.state!=='running')context.resume().catch(indicate);
  if(local&&track.paused)track.play().catch(indicate);
  indicate()
 }
 function firstGesture(event){
  if(muted||event.target.closest?.('.sound, [data-mode]')||event.ctrlKey||event.metaKey||event.altKey)return;
  if(context?.state==='running'&&(!local||!track.paused))return;
  start()
 }
 for(const name of ['pointerdown','pointerup','touchend','keydown','click','wheel']){
  document.addEventListener(name,firstGesture,{capture:true,passive:true})
 }

 function applySound(){
  muted=silent[mode];
  if(!muted)start();
  if(!context){indicate();return}
  output.gain.setTargetAtTime(muted?0:1,context.currentTime,.018);
  if(local)localLevel();
  indicate()
 }
 buttons.forEach(button=>button.onclick=()=>{
  silent[mode]=!muted&&context?.state==='running';
  applySound();
  if(!muted){beep(523);beep(784,.32,.06,.1)}
 });

 // Media events do not bubble. Also restore the mix when a slide is replaced.
 function syncVideo(){
  const playing=Array.from(container.querySelectorAll('video')).some(v=>!v.paused&&!v.ended&&!v.error);
  if(playing===quiet)return;
  quiet=playing;
  if(!context)return;
  music.gain.setTargetAtTime(level(),context.currentTime,quiet?.15:.32);
  if(local)localLevel()
 }
 for(const name of ['play','playing','pause','ended','error','emptied']){
  container.addEventListener(name,syncVideo,true)
 }
 new MutationObserver(syncVideo).observe(container,{childList:true,subtree:true});

 function beep(hz,len=.18,vol=.06,wait=0){
  if(muted||context?.state!=='running')return;
  const note=context.createOscillator(),env=context.createGain(),s=context.currentTime+wait;
  note.type='sine';note.frequency.value=hz;env.gain.setValueAtTime(.001,s);
  env.gain.exponentialRampToValueAtTime(vol,s+.018);env.gain.exponentialRampToValueAtTime(.0001,s+len);
  note.connect(env);env.connect(output);note.start(s);note.stop(s+len+.01)
 }
 return {beep,setMode(next){mode=next;applySound()}}
}
