// Keep each cue in original player seconds. Every network block begins with a keyframe.
let reel=null
function stopReel(){
 const prior=reel
 reel=null
 if(!prior)return
 V.pause()
 V.removeAttribute('src');V.load()
 if(prior.url)URL.revokeObjectURL(prior.url)
}
function quality(id){
 const spec=streams[id]
 $('quality').textContent=spec?Math.min(spec.w,spec.h)+'P · '+Math.round(spec.fps)+' 帧':''
}
function beginCue(r){
 if(r!==reel)return
 const job=pending.get(V)
 if(!job)return
 pending.delete(V)
 V.currentTime=job.pos
 setSpeed(V)
 if(job.play)playNow(V)
 else if(waitingForPicture&&!homeEntry&&document.visibilityState==='visible'&&!V.muted&&active===V&&A.paused&&!pending.get(A)?.play){
  // Respect the browser's sound policy. Leave the selected frame ready if a tap is required.
  V.play().catch(()=>{})
 }
 updateMini()
}
async function wholeMovie(r){
 if(r!==reel||r.fallback)return
 if(!pending.get(V)?.play&&V.paused&&!r.init){
  r.deferred=true;releasePicture();$('loading').hidden=false;$('loading').textContent='点击播放载入视频';return
 }
 r.deferred=false;r.fallback=true
 const spec=streams[r.id]
 try{
  if(!pending.has(V))pending.set(V,{pos:Math.max(bounds.get(V)[0],V.currentTime),play:!V.paused})
  V.pause()
  const pieces=[]
  for(let i=0;i<spec.blocks.length;i+=4){
   if(r!==reel)return
   const batch=await Promise.all(spec.blocks.slice(i,i+4).map((_,j)=>blockBytes(r.id,i+j)))
   for(const data of batch)pieces.push(new Uint8Array(data,pieces.length?spec.init:0))
  }
  if(r!==reel)return
  if(r.url)URL.revokeObjectURL(r.url)
  r.url=URL.createObjectURL(new Blob(pieces,{type:'video/mp4'}))
  r.blob=true;V.src=r.url;beginCue(r)
 }catch(e){if(r===reel)retryHint()}
}
function retryHint(){
 releasePicture()
 pending.delete(V);$('loading').hidden=false;$('loading').textContent='载入失败，点重听重试';updateMini()
 if(reel)reel.failed=true
}
function appendBlock(r,buf){
 return new Promise((resolve,reject)=>{
  const sb=r.sb
  const finish=()=>{
   sb.removeEventListener('updateend',finish);sb.removeEventListener('error',bad)
   resolve()
  }
  const bad=()=>{reject(Error('decode'));finish()}
  sb.addEventListener('updateend',finish);sb.addEventListener('error',bad)
  try{sb.appendBuffer(buf)}catch(e){bad()}
 })
}
function appendAt(r,n){
 if(r.fallback||r!==reel||n>=r.spec.blocks.length||r.added.has(n))return
 if(r.loading.has(n))return r.loading.get(n)
 let consumed=r.spec.init
 const queue=(piece,through,final=false)=>{
  const from=consumed
  if(through<=from)return r.pipe
  consumed=through
  const write=async()=>{
   if(r!==reel||r.fallback)return
   if(!r.init){
    await appendBlock(r,new Uint8Array(piece,0,r.spec.init))
    if(r!==reel||r.fallback)return
    r.ms.duration=r.duration;r.init=true
   }
   await appendBlock(r,new Uint8Array(piece,from,through-from))
   if(r!==reel||r.fallback)return
   if(!final){
    const job=pending.get(V)
    if(job){
     const goal=Math.min(job.pos+(job.play?1.1*Number($('rate').value):.15),bounds.get(V)[1]+.1)
     for(let j=0;j<V.buffered.length;j++){
      if(V.buffered.start(j)<=job.pos&&V.buffered.end(j)>=goal){beginCue(r);break}
     }
    }
    return
   }
   r.added.add(n)
   if(r.added.has(r.spec.blocks.length-1)&&r.ms.readyState==='open')r.ms.endOfStream()
  }
  r.pipe=r.pipe.then(write)
  r.pipe.catch(()=>{if(r===reel&&!r.fallback)wholeMovie(r)})
  return r.pipe
 }
 const fetchAndAppend=async()=>{
  let piece
  for(let attempt=0;attempt<2;attempt++){
   try{
    const promise=blockBytes(r.id,n)
    const read=pendingReads.get(blockURL(r.id,n))
    if(read){
     read.part=(buf,end)=>{if(r===reel&&r.sb&&!r.fallback)queue(buf,end)}
     r.open.then(()=>{if(read.prefix)read.part(...read.prefix)})
    }
    piece=await promise
    break
   }catch{
    if(r!==reel||r.fallback)return
    if(attempt&&primaryBlocks(r.id,pending.get(V)?.pos??V.currentTime,bounds.get(V)[1]).includes(n)){
     retryHint();V.pause()
    }
   }
  }
  if(!piece||r!==reel||r.fallback)return
  await r.open
  if(r===reel&&!r.fallback)await queue(piece,piece.byteLength,true)
 }
 const load=fetchAndAppend().catch(()=>{if(r===reel&&!r.fallback)wholeMovie(r)}).finally(()=>r.loading.delete(n))
 r.loading.set(n,load);return load
}

function fillReel(t,seek=false){
 const r=reel
 if(!r||r.fallback||videoMode||!bounds.has(V)||!Number.isFinite(t))return
 const n=blockAt(r.id,t),end=bounds.get(V)[1],next=r.spec.blocks[n+1]
 if(seek&&r.added.has(n)&&!r.sb?.updating){
  const ranges=V.buffered
  let ok=false
  for(let j=0;j<ranges.length;j++)if(t>=ranges.start(j)-.04&&t<=ranges.end(j)+.04)ok=true
  if(!ok)r.added.delete(n)
 }
 appendAt(r,n)
 if(next&&next[0]<Math.min(t+6*V.playbackRate+.5,end+.20)&&(!V.paused||next[0]-t<2.6))appendAt(r,n+1)
}
function initReel(i,spec){
 stopReel()
 let r=reel={id:i,spec,duration:S[i].b-S[i].a,loading:new Map(),added:new Set(),pipe:Promise.resolve()}
 const MSC=window.MediaSource||window.ManagedMediaSource
 const mime='video/mp4; codecs="'+spec.code+', mp4a.40.2"'
 if(!MSC?.isTypeSupported(mime)){wholeMovie(r);return r}
 try{
  const ms=r.ms=new MSC()
  if(!window.MediaSource)V.disableRemotePlayback=true
  r.open=new Promise(resolve=>ms.addEventListener('sourceopen',()=>{
   if(r!==reel||r.fallback){resolve();return}
   try{r.sb=ms.addSourceBuffer(mime)}catch(e){wholeMovie(r)}
   resolve()
  },{once:true}))
  V.src=r.url=URL.createObjectURL(ms)
 }catch(e){wholeMovie(r)}
 return r
}
function cue(i,a,b,play,pos=a){
 stopAudio(A);active=V;V.pause()
 bounds.set(V,[a,b]);painted='';V.dataset.path=S[i].audio;quality(i)
 if(waitingForPicture&&sharedClip&&(i!==sharedClip[0]||Math.abs(pos+S[i].a-sharedClip[1])>.1))releasePicture()
 const job={play,pos}
 pending.set(V,job)
 const r=(!reel||reel.id!==i||reel.failed||V.error)?initReel(i,streams[i]):reel
 if(r.blob){beginCue(r);return}
 if(r.deferred){if(play)wholeMovie(r);return}
 if(r.fallback)return
 onSelection(i,pos,b)
 const n=blockAt(i,pos)
 if(!r.added.has(n)){
  $('loading').hidden=false;$('loading').textContent='正在载入选段…'
 }
 const needed=[appendAt(r,n)]
 const next=r.spec.blocks[n+1]
 if(next&&next[0]<Math.min(b+.16,pos+2.6)){
  const step=appendAt(r,n+1)
  if(next[0]-pos<.4)needed.push(step)
 }
 const ready=()=>{
  if(reel!==r||pending.get(V)!==job||r.fallback||r.deferred||r.failed)return
  beginCue(r)
 }
 if(needed.every(v=>!v))ready()
 else Promise.all(needed).then(ready)
 updateMini()
}
V.addEventListener('seeking',()=>{if(!pending.has(V))fillReel(V.currentTime,true)})
V.addEventListener('seeked',()=>{if(V.videoWidth&&!pending.has(V))$('loading').hidden=true})
V.addEventListener('waiting',()=>{if(!pending.has(V))fillReel(V.currentTime,true)})
V.addEventListener('timeupdate',()=>{if(!V.paused&&!pending.has(V))fillReel(V.currentTime)})
V.addEventListener('error',()=>{if(reel&&V.hasAttribute('src')){if(reel.blob)retryHint();else wholeMovie(reel)}})
