// Only a few visible, distinct destinations are warmed. Hover and playback always take priority.
function targetCue(button){
 const d=button.dataset
 if(d.line){const [i,k]=d.line.split(',').map(Number);const r=D.rows[i]?.[k];if(r)return [i,r[0],r[1]]}
 if(d.case){const [p,k]=d.case.split(',');return D.l[p][3][k]}
 if(d.clip)return d.clip.split(',').map(Number)
 if(d.ch!==undefined)return [51,+d.ch,S[51].b]
 if(d.full){const i=+d.full,s=S[i];if(s?.audio)return [i,i===79?42.24:s.a,s.b]}
 if(d.raw)return [-Number(d.raw)]
 if(d.window)return [-Number(d.window.split(',')[0])]
}
let hoverTimer,warmTimer,visibleQueue=[],lastIntent=0
function priorityCue(e){
 const btn=e.target.closest('button')
 if(!btn||saveData()||e.relatedTarget instanceof Node&&btn.contains(e.relatedTarget))return
 clearTimeout(hoverTimer)
 const target=targetCue(btn)
 if(!target)return
 const [id,a,b]=target
 const run=()=>{
  if(id>0&&streams[id])warmWindow(id,a-S[id].a,b-S[id].a,'low')
  else if(id<0&&D.ref[-id])assetURL(D.ref[-id][1]).catch(()=>{})
 }
 if(e.type==='pointerdown')run()
 else hoverTimer=setTimeout(()=>{if(btn.matches(':hover,:focus'))run()},60)
}
for(const event of ['pointerover','pointerdown','focusin'])document.addEventListener(event,priorityCue,{passive:true})
function backgroundBusy(){
 return waitingForPicture||document.hidden||videoMode||(pending.has(V)&&!reel?.deferred)||Date.now()-lastIntent<220||Array.from(pendingReads.values()).some(x=>x.needed)
}
function queueVisible(){
 clearTimeout(warmTimer)
 if(waitingForPicture||saveData()||document.hidden||videoMode)return
 warmTimer=setTimeout(scanVisible,320)
}
function scanVisible(){
 if(waitingForPicture||saveData()||document.hidden||videoMode)return
 if(backgroundBusy()){warmTimer=setTimeout(scanVisible,400);return}
 const candidates=[],seen=new Set(),extra=[]
 const panel=$('list')
 for(const btn of panel.querySelectorAll('[data-line],[data-case],[data-clip],[data-full],[data-ch]')){
  const rect=btn.getBoundingClientRect()
  if(rect.top>innerHeight)break
  if(!rect.width||rect.bottom<100||btn.matches('.on,.selected *'))continue
  const target=targetCue(btn);if(!target)continue
  const [id,a,b]=target
  if(!streams[id])continue
  const t=a-S[id].a
  const keys=primaryBlocks(id,t,b-S[id].a)
  const arr=seen.has(id)?extra:candidates
  seen.add(id);arr.push([id,keys])
  if(candidates.length>=5||extra.length>=14)break
 }
 const budget=matchMedia('(max-width:950px)').matches?3:5
 const queue=new Map()
 for(const [id,keys] of candidates.concat(extra).slice(0,budget)){
  for(const k of keys)queue.set(blockURL(id,k),[id,k])
 }
 visibleQueue=Array.from(queue.values()).slice(0,budget)
 pumpVisible()
}
let warming=0
function pumpVisible(){
 if(!visibleQueue.length||document.hidden||saveData())return
 if(backgroundBusy()){queueVisible();return}
 while(warming<2&&visibleQueue.length){
  const [i,n]=visibleQueue.shift()
  if(quickMedia.has(blockURL(i,n)))continue
  warming++
  cachedRead(i,n,'low').catch(()=>{}).finally(()=>{warming--;pumpVisible()})
 }
}
function onSelection(id,t,end){
 lastIntent=Date.now();visibleQueue=[]
 const current=new Set(primaryBlocks(id,t,end).map(k=>blockURL(id,k)))
 for(const [path,job] of pendingReads)if(!current.has(path)&&(!job.needed||job.id!==Number(id))&&!allLoading)job.abort.abort()
 queueVisible()
}
new MutationObserver(queueVisible).observe($('list'),{childList:true,subtree:true})
window.addEventListener('scroll',queueVisible,{passive:true})
window.addEventListener('resize',queueVisible)
document.addEventListener('visibilitychange',queueVisible)
$('list').addEventListener('toggle',queueVisible,true)
V.addEventListener('loadeddata',queueVisible)
const storePanel=$('cachePanel'),cacheAction=$('cacheAll'),cacheStatus=$('cacheStatus')
let allLoading=false,stopAll=false
const inventory=Object.entries(streams).flatMap(([i,s])=>s.blocks.map((row,n)=>[+i,n,blockURL(i,n),row[2]])).filter(x=>x[2]!=='start')
async function inspectCache(){
 const cache=await browserCache
 if(!cache)throw Error('cache unavailable')
 const saved=new Set((await cache.keys()).map(r=>new URL(r.url).pathname.replace(/^\//,'')))
 const missing=inventory.filter(x=>!saved.has(x[2])&&!saved.has(originalKey(x[0],x[1])))
 const mb=Math.ceil(missing.reduce((n,r)=>n+r[3],0)/1e6)
 cacheStatus.textContent=missing.length?'已缓存 '+(inventory.length-missing.length)+' / '+inventory.length+' 段，全部缓存还需约 '+mb+' MB。':'所有站内视频选段都已缓存在这台设备上。'
 cacheAction.disabled=!missing.length
 cacheAction.textContent='缓存全部视频'
 return missing
}
function cacheError(){
 cacheStatus.textContent='浏览器未提供可用的缓存空间。仍可在线回听。'
 cacheAction.disabled=true
}
storePanel.ontoggle=()=>{if(storePanel.open&&!allLoading)inspectCache().catch(cacheError)}
cacheAction.onclick=async()=>{
 if(allLoading){stopAll=true;cacheAction.textContent='正在暂停…';return}
 allLoading=true;stopAll=false
 try{
  const todo=await inspectCache()
  if(!todo.length)return
  cacheAction.textContent='暂停缓存'
  let done=inventory.length-todo.length,failed=0
  async function next(){
   while(todo.length&&!stopAll&&failed<4){
    if(!document.hidden&&!videoMode&&backgroundBusy()){await new Promise(r=>setTimeout(r,400));continue}
    const [i,n,key]=todo.shift()
    try{
     const data=await cachedRead(i,n,'low')
     const cache=await browserCache
     if(!await cache.match(key))await cache.put(key,new Response(data,{headers:{'Content-Type':'video/mp4'}}))
     done++
    }catch{failed++}
    cacheStatus.textContent='已缓存 '+done+' / '+inventory.length+' 段，可继续浏览和试听。'
   }
  }
  await Promise.all([next(),next(),next()])
  await inspectCache()
  if(failed)cacheStatus.textContent+=' 部分请求失败，可稍后继续。'
 }catch{cacheError()}finally{allLoading=false}
}
