// Keys change with the actual encoding. The browser may reclaim stored blocks at any time.
for(const [id,s] of Object.entries(streams)){
 if(!s.patch)continue
 let n=0
 leadTracks[id][2].forEach((times,j)=>{
  let offset=s.init
  times.forEach((ms,k)=>{
   const [video,length]=s.blocks[n]
   s.blocks[n++]=[video,ms/1000,length,j+'-'+k,offset]
   offset+=length-s.init
  })
 })
}
const browserCache=(async()=>{
 try{
  if(!window.caches)return null
  const cache=await caches.open(cacheName)
  return cache
 }catch{return null}
})()
const quickMedia=new Map(),pendingReads=new Map()
const saveData=()=>navigator.connection?.saveData||/2g/.test(navigator.connection?.effectiveType||'')
const headers=__STREAM_HEADERS__
function streamHeader(spec){
 if(!spec.patch)return null
 if(!spec.head){
  const head=Uint8Array.from(atob(headers[spec.init]),c=>c.charCodeAt(0))
  for(let j=0;j<spec.patch.length;j+=2)head[spec.patch[j]]=spec.patch[j+1]
  spec.head=head
 }
 return spec.head
}
function originalKey(id,n){
 const e=streams[id].blocks[n]
 return streams[id].patch?'stream/'+id+'/'+e[3].split('-')[0]+'.mp4':''
}
let introReady
const introBytes=new Promise(resolve=>{introReady=resolve})
const blockURL=(id,n)=>{
 const e=streams[id].blocks[n]
 if(streams[id].patch)return 'quick/'+id+'/'+e[3]+'.mp4'
 return e[3]==='start'?(homeEntry?'start':'opening.mp4'):e[3]==='follow'?'follow.mp4':'stream/'+id+'/'+(e[3]??n)+'.mp4'
}
function blockAt(id,t){
 const cuts=streams[id].blocks
 let n=cuts.length-1
 while(n&&Math.max(cuts[n][0],cuts[n][1])>t-.065)n--
 return n
}
function cachedRead(id,n,priority='high'){
 const key=blockURL(id,n),spec=streams[id],entry=spec.blocks[n]
 if(key==='start')return introBytes.then(unpack=>unpack())
 if(quickMedia.has(key)){
  const b=quickMedia.get(key);quickMedia.delete(key);quickMedia.set(key,b)
  return Promise.resolve(b)
 }
 const active=pendingReads.get(key)
 if(active&&!active.abort.signal.aborted){
  if(priority==='high')active.needed=true
  return active.promise
 }
 const lead=firstReads.get(key)
 if(lead)firstReads.delete(key)
 const job={id:Number(id),needed:priority==='high',abort:lead?.abort||new AbortController()}
 async function load(){
  const cache=await browserCache
  if(cache){
   try{
    const hit=await cache.match(key)
    if(!hit&&spec.patch){
     const old=await cache.match(originalKey(id,n))
     if(old){
      const start=entry[4],end=start+entry[2]-spec.init,data=await old.arrayBuffer()
      if(end<=data.byteLength)return new Blob([data.slice(0,spec.init),data.slice(start,end)]).arrayBuffer()
     }
    }
    if(hit){const bytes=await hit.arrayBuffer();if(bytes.byteLength===entry[2])return bytes}
   }catch{}
  }
  const timer=setTimeout(()=>job.abort.abort(),job.needed?9500:7500)
  try{
   const res=await lead?.request||await fetch(key,{priority:job.needed?'high':'low',signal:job.abort.signal})
   if(!res.ok)throw Error('response '+res.status)
   let data=Array.isArray(entry[4])?await res.arrayBuffer():await readBlocks(res,job,entry[2],spec.init,streamHeader(spec))
   if(Array.isArray(entry[4])){
    const [start,end]=entry[4]
    data=start?await new Blob([data.slice(0,spec.init),data.slice(start,end)]).arrayBuffer():data.slice(0,end)
   }
   if(data.byteLength!==entry[2])throw Error('incomplete segment')
   if(cache)cache.put(key,new Response(data,{headers:{'Content-Type':'video/mp4'}})).catch(()=>{})
   return data
  }finally{clearTimeout(timer)}
 }
 job.promise=load().then(b=>{
  quickMedia.set(key,b)
  if(quickMedia.size>48)quickMedia.delete(quickMedia.keys().next().value)
  return b
 }).finally(()=>{if(pendingReads.get(key)===job)pendingReads.delete(key)})
 pendingReads.set(key,job)
 return job.promise
}
// Forward whole moof/mdat pairs. An incomplete fragment must never reach a decoder.
async function readBlocks(response,job,length,init,header){
 const body=response.body
 if(!body?.getReader){const raw=await response.arrayBuffer();return header?new Blob([header,raw]).arrayBuffer():raw}
 const bytes=new Uint8Array(length),view=new DataView(bytes.buffer),reader=body.getReader()
 if(header)bytes.set(header)
 let size=header?init:0,offset=init
 try{
  while(true){
   const {value,done}=await reader.read()
   if(done)break
   if(size+value.length>length)throw Error('wrong block length')
   bytes.set(value,size);size+=value.length
   if(size===length)continue
   let through=0
   while(offset+8<=size){
    const count=view.getUint32(offset)
    if(count<8||offset+count>size)break
    if(view.getUint32(offset+4)===0x6d646174)through=offset+count
    offset+=count
   }
   if(through){
    job.prefix=[bytes.buffer,through]
    job.part?.(...job.prefix)
   }
  }
 }finally{reader.releaseLock()}
 if(size!==length)throw Error('incomplete segment')
 return bytes.buffer
}

const blockBytes=(i,n)=>cachedRead(i,n)
function primaryBlocks(id,t,end){
 const n=blockAt(id,t),rows=streams[id].blocks,ids=[n]
 for(let j=n+1;rows[j]?.[0]<Math.min(t+1.9,end+.15);j++)ids.push(j)
 return ids
}
function warmWindow(id,t,end,priority){
 for(const n of primaryBlocks(id,t,end))cachedRead(id,n,priority).catch(()=>{})
}
